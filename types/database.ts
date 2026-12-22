export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          created_at: string;
          updated_at: string;
          name: string | null;
          avatar_url: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string;
          avatar_url?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      gmail_connections: {
        Row: {
          id: string;
          user_id: string;
          access_token: string;
          refresh_token: string;
          expires_at: string;
          scope: string;
          created_at: string;
          updated_at: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          user_id: string;
          access_token: string;
          refresh_token: string;
          expires_at: string;
          scope: string;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          user_id?: string;
          access_token?: string;
          refresh_token?: string;
          expires_at?: string;
          scope?: string;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
        };
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          gmail_message_id: string;
          amount: number;
          currency: string;
          description: string;
          merchant: string | null;
          transaction_date: string;
          category: string | null;
          category_confidence: number | null;
          raw_email_content: string;
          processed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          gmail_message_id: string;
          amount: number;
          currency: string;
          description: string;
          merchant?: string | null;
          transaction_date: string;
          category?: string | null;
          category_confidence?: number | null;
          raw_email_content: string;
          processed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          gmail_message_id?: string;
          amount?: number;
          currency?: string;
          description?: string;
          merchant?: string | null;
          transaction_date?: string;
          category?: string | null;
          category_confidence?: number | null;
          raw_email_content?: string;
          processed_at?: string | null;
          created_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          plan_type: 'free' | 'pro' | 'premium';
          status: 'active' | 'cancelled' | 'expired';
          started_at: string;
          ended_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan_type?: 'free' | 'pro' | 'premium';
          status?: 'active' | 'cancelled' | 'expired';
          started_at?: string;
          ended_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          plan_type?: 'free' | 'pro' | 'premium';
          status?: 'active' | 'cancelled' | 'expired';
          started_at?: string;
          ended_at?: string | null;
          created_at?: string;
        };
      };
      email_sync_settings: {
        Row: {
          id: string;
          user_id: string;
          email_address: string;
          label_ids: string[];
          last_synced_at: string | null;
          sync_frequency_minutes: number;
          enabled: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          email_address: string;
          label_ids?: string[];
          last_synced_at?: string | null;
          sync_frequency_minutes?: number;
          enabled?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          email_address?: string;
          label_ids?: string[];
          last_synced_at?: string | null;
          sync_frequency_minutes?: number;
          enabled?: boolean;
          created_at?: string;
        };
      };
    };
    Views: {};
        Functions: {};
        Enums: {};
  };
};