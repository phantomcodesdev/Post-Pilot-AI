export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          full_name: string | null;
          username: string | null;
          email: string | null;
          avatar_url: string | null;
          provider: string;
          email_verified: boolean;
          last_login_at: string | null;
          plan: 'starter' | 'pro' | 'enterprise';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          full_name?: string | null;
          username?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          provider?: string;
          email_verified?: boolean;
          last_login_at?: string | null;
          plan?: 'starter' | 'pro' | 'enterprise';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string | null;
          full_name?: string | null;
          username?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          provider?: string;
          email_verified?: boolean;
          last_login_at?: string | null;
          plan?: 'starter' | 'pro' | 'enterprise';
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      generated_posts: {
        Row: {
          id: string;
          user_id: string;
          platform: 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
          tone: string;
          topic: string;
          content: string;
          word_count: number;
          is_favorite: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform: 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
          tone: string;
          topic: string;
          content: string;
          word_count?: number;
          is_favorite?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform?: 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
          tone?: string;
          topic?: string;
          content?: string;
          word_count?: number;
          is_favorite?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      usage_history: {
        Row: {
          id: string;
          user_id: string;
          action: string;
          tokens_used: number;
          platform: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          action: string;
          tokens_used?: number;
          platform?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          action?: string;
          tokens_used?: number;
          platform?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never
    };
    Functions: {
      [_ in never]: never
    };
    Enums: {
      plan_type: 'starter' | 'pro' | 'enterprise';
      platform_type: 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
    };
    CompositeTypes: {
      [_ in never]: never
    };
  };
}

// Convenience type aliases
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type GeneratedPost = Database['public']['Tables']['generated_posts']['Row'];
export type UsageHistory = Database['public']['Tables']['usage_history']['Row'];
export type InsertPost = Database['public']['Tables']['generated_posts']['Insert'];
export type UpdatePost = Database['public']['Tables']['generated_posts']['Update'];
export type InsertUsage = Database['public']['Tables']['usage_history']['Insert'];
