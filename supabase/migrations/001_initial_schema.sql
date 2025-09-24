-- Types
create type debt_type as enum ('loan','cc','other');
create type reminder_status as enum ('pending','done');
create type reminder_channel as enum ('email','sms','push');

-- Profiles
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  email text unique,
  full_name text,
  created_at timestamptz default now()
);

-- Institutions & Accounts
create table institutions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  plaid_item_id text not null,
  name text,
  created_at timestamptz default now()
);
create index on institutions(user_id);

create table accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  institution_id uuid references institutions(id) on delete cascade,
  plaid_account_id text,
  name text,
  type text,
  subtype text,
  mask text,
  current_balance numeric,
  available_balance numeric,
  currency text default 'USD',
  updated_at timestamptz default now()
);
create index on accounts(user_id);
create index on accounts(institution_id);

-- Categories & Rules
create table categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  color text,
  parent_id uuid,
  is_system boolean default false
);
create index on categories(user_id);

create table rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  pattern text not null,
  category_id uuid not null references categories(id),
  priority int default 100,
  enabled boolean default true
);
create index on rules(user_id, priority);

-- Transactions
create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  account_id uuid references accounts(id) on delete cascade,
  plaid_txn_id text,
  amount numeric not null,
  iso_currency text default 'USD',
  date date not null,
  name text,
  merchant text,
  category_id uuid references categories(id),
  pending boolean default false,
  raw jsonb,
  created_at timestamptz default now()
);
create index on transactions(user_id, date);
create index on transactions(category_id);

-- Budgets
create table budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  category_id uuid not null references categories(id),
  period_month int not null,
  period_year int not null,
  limit_amount numeric not null,
  created_at timestamptz default now()
);
create index on budgets(user_id, period_year, period_month);

-- Debts & Reminders
create table debts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  type debt_type not null,
  apr numeric,
  balance numeric,
  min_payment numeric,
  due_day int
);
create index on debts(user_id);

create table reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  due_date date not null,
  related_debt_id uuid references debts(id),
  status reminder_status default 'pending',
  channel reminder_channel default 'email'
);
create index on reminders(user_id, due_date);

-- Notifications & Webhooks
create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  type text,
  title text,
  body text,
  read boolean default false,
  created_at timestamptz default now()
);
create index on notifications(user_id, read);

create table webhooks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  source text,
  event text,
  payload jsonb,
  created_at timestamptz default now()
);

-- RLS enable
alter table profiles enable row level security;
alter table institutions enable row level security;
alter table accounts enable row level security;
alter table categories enable row level security;
alter table rules enable row level security;
alter table transactions enable row level security;
alter table budgets enable row level security;
alter table debts enable row level security;
alter table reminders enable row level security;
alter table notifications enable row level security;
alter table webhooks enable row level security;

-- RLS Policies
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can view own institutions"
  on institutions for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own accounts"
  on accounts for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can view system and own categories"
  on categories for select
  using (is_system = true or user_id = auth.uid());

create policy "Users can manage own categories"
  on categories for insert
  with check (user_id = auth.uid());

create policy "Users can update own categories"
  on categories for update
  using (user_id = auth.uid());

create policy "Users can delete own categories"
  on categories for delete
  using (user_id = auth.uid());

create policy "Users can manage own rules"
  on rules for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own transactions"
  on transactions for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own budgets"
  on budgets for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own debts"
  on debts for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own reminders"
  on reminders for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own notifications"
  on notifications for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Users can manage own webhooks"
  on webhooks for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Function to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
