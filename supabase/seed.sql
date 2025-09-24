-- Seed system categories
INSERT INTO categories (name, color, is_system) VALUES
  ('Food & Dining', '#FF6B6B', true),
  ('Transportation', '#4ECDC4', true),
  ('Shopping', '#45B7D1', true),
  ('Entertainment', '#96CEB4', true),
  ('Bills & Utilities', '#FECA57', true),
  ('Healthcare', '#48DBFB', true),
  ('Education', '#0ABDE3', true),
  ('Travel', '#EE5A24', true),
  ('Personal Care', '#F368E0', true),
  ('Gifts & Donations', '#00D2D3', true),
  ('Investments', '#54A0FF', true),
  ('Income', '#10AC84', true),
  ('Transfer', '#576574', true),
  ('Other', '#8395A7', true),
  ('Uncategorized', '#C8D6E5', true);

-- Note: Additional seed data for demo user will be created via API after authentication
