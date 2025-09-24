export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          created_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          created_at?: string
        }
      }
      institutions: {
        Row: {
          id: string
          user_id: string
          plaid_item_id: string
          name: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plaid_item_id: string
          name?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plaid_item_id?: string
          name?: string | null
          created_at?: string
        }
      }
      accounts: {
        Row: {
          id: string
          user_id: string
          institution_id: string | null
          plaid_account_id: string | null
          name: string | null
          type: string | null
          subtype: string | null
          mask: string | null
          current_balance: number | null
          available_balance: number | null
          currency: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          institution_id?: string | null
          plaid_account_id?: string | null
          name?: string | null
          type?: string | null
          subtype?: string | null
          mask?: string | null
          current_balance?: number | null
          available_balance?: number | null
          currency?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          institution_id?: string | null
          plaid_account_id?: string | null
          name?: string | null
          type?: string | null
          subtype?: string | null
          mask?: string | null
          current_balance?: number | null
          available_balance?: number | null
          currency?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string | null
          name: string
          color: string | null
          parent_id: string | null
          is_system: boolean
        }
        Insert: {
          id?: string
          user_id?: string | null
          name: string
          color?: string | null
          parent_id?: string | null
          is_system?: boolean
        }
        Update: {
          id?: string
          user_id?: string | null
          name?: string
          color?: string | null
          parent_id?: string | null
          is_system?: boolean
        }
      }
      rules: {
        Row: {
          id: string
          user_id: string
          pattern: string
          category_id: string
          priority: number
          enabled: boolean
        }
        Insert: {
          id?: string
          user_id: string
          pattern: string
          category_id: string
          priority?: number
          enabled?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          pattern?: string
          category_id?: string
          priority?: number
          enabled?: boolean
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          account_id: string | null
          plaid_txn_id: string | null
          amount: number
          iso_currency: string
          date: string
          name: string | null
          merchant: string | null
          category_id: string | null
          pending: boolean
          raw: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          account_id?: string | null
          plaid_txn_id?: string | null
          amount: number
          iso_currency?: string
          date: string
          name?: string | null
          merchant?: string | null
          category_id?: string | null
          pending?: boolean
          raw?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          account_id?: string | null
          plaid_txn_id?: string | null
          amount?: number
          iso_currency?: string
          date?: string
          name?: string | null
          merchant?: string | null
          category_id?: string | null
          pending?: boolean
          raw?: Json | null
          created_at?: string
        }
      }
      budgets: {
        Row: {
          id: string
          user_id: string
          category_id: string
          period_month: number
          period_year: number
          limit_amount: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category_id: string
          period_month: number
          period_year: number
          limit_amount: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          category_id?: string
          period_month?: number
          period_year?: number
          limit_amount?: number
          created_at?: string
        }
      }
      debts: {
        Row: {
          id: string
          user_id: string
          name: string
          type: 'loan' | 'cc' | 'other'
          apr: number | null
          balance: number | null
          min_payment: number | null
          due_day: number | null
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: 'loan' | 'cc' | 'other'
          apr?: number | null
          balance?: number | null
          min_payment?: number | null
          due_day?: number | null
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: 'loan' | 'cc' | 'other'
          apr?: number | null
          balance?: number | null
          min_payment?: number | null
          due_day?: number | null
        }
      }
      reminders: {
        Row: {
          id: string
          user_id: string
          title: string
          due_date: string
          related_debt_id: string | null
          status: 'pending' | 'done'
          channel: 'email' | 'sms' | 'push'
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          due_date: string
          related_debt_id?: string | null
          status?: 'pending' | 'done'
          channel?: 'email' | 'sms' | 'push'
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          due_date?: string
          related_debt_id?: string | null
          status?: 'pending' | 'done'
          channel?: 'email' | 'sms' | 'push'
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string | null
          title: string | null
          body: string | null
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type?: string | null
          title?: string | null
          body?: string | null
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string | null
          title?: string | null
          body?: string | null
          read?: boolean
          created_at?: string
        }
      }
      webhooks: {
        Row: {
          id: string
          user_id: string
          source: string | null
          event: string | null
          payload: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          source?: string | null
          event?: string | null
          payload?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          source?: string | null
          event?: string | null
          payload?: Json | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      debt_type: 'loan' | 'cc' | 'other'
      reminder_status: 'pending' | 'done'
      reminder_channel: 'email' | 'sms' | 'push'
    }
  }
}
