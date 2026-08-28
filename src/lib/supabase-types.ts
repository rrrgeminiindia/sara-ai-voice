// ============================================
// Supabase Database Type Definitions
// ============================================
// These types map 1:1 to the Supabase table schema.
// Run the SQL migration in supabase-schema.sql to create tables.
// ============================================

export interface Database {
  public: {
    Tables: {
      calls: {
        Row: {
          id: string;
          caller_id: string | null;
          caller_name: string;
          caller_phone: string;
          client_status: 'new' | 'existing';
          date_time: string;
          duration: number;
          language: string;
          priority: 'normal' | 'urgent';
          matter_type: string;
          matter_property: string | null;
          matter_issue: string;
          matter_other_party: string | null;
          callback_requested: boolean;
          callback_preferred_time: string | null;
          callback_status: 'pending' | 'completed' | 'none';
          ai_summary: string | null;
          dograh_call_id: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['calls']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['calls']['Insert']>;
      };
      clients: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          client_type: string;
          status: 'active' | 'inactive';
          latest_matter: string | null;
          latest_matter_detail: string | null;
          latest_contact: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['clients']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['clients']['Insert']>;
      };
      callbacks: {
        Row: {
          id: string;
          call_id: string;
          client_id: string;
          client_name: string;
          client_phone: string;
          matter_category: string;
          priority: 'urgent' | 'normal';
          status: 'pending' | 'completed';
          requested_at: string;
          preferred_time: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['callbacks']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['callbacks']['Insert']>;
      };
      urgent_matters: {
        Row: {
          id: string;
          call_id: string;
          severity: 'critical' | 'high' | 'standard';
          category: string;
          property: string;
          issue: string;
          description: string;
          caller_phone: string;
          callback_status: string;
          time_since_call: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['urgent_matters']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['urgent_matters']['Insert']>;
      };
      knowledge_entries: {
        Row: {
          id: string;
          content: string;
          type: 'permanent' | 'temporary';
          category: string;
          status: 'active' | 'expired' | 'deactivated';
          effective_date: string;
          expiry_date: string | null;
          added_date: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['knowledge_entries']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['knowledge_entries']['Insert']>;
      };
      transcripts: {
        Row: {
          id: string;
          call_id: string;
          speaker: 'sara' | 'caller';
          timestamp: string;
          text: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['transcripts']['Row'], 'created_at'> & {
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['transcripts']['Insert']>;
      };
    };
  };
}
