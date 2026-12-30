export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ab_events: {
        Row: {
          created_at: string
          event: string
          experiment: string
          id: string
          meta: Json | null
          variant: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          experiment: string
          id?: string
          meta?: Json | null
          variant: string
          visitor_id: string
        }
        Update: {
          created_at?: string
          event?: string
          experiment?: string
          id?: string
          meta?: Json | null
          variant?: string
          visitor_id?: string
        }
        Relationships: []
      }
      ab_experiments: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          end_at: string | null
          id: string
          key: string
          name: string
          primary_event: string | null
          start_at: string | null
          updated_at: string
          variants: string[]
          weights: number[]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          end_at?: string | null
          id?: string
          key: string
          name: string
          primary_event?: string | null
          start_at?: string | null
          updated_at?: string
          variants?: string[]
          weights?: number[]
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          end_at?: string | null
          id?: string
          key?: string
          name?: string
          primary_event?: string | null
          start_at?: string | null
          updated_at?: string
          variants?: string[]
          weights?: number[]
        }
        Relationships: []
      }
      admin_filename_template_history: {
        Row: {
          created_at: string
          id: string
          name: string
          template: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          template: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          template?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_filename_templates: {
        Row: {
          created_at: string
          id: string
          name: string
          template: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          template: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          template?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      buddy_requests: {
        Row: {
          age_range: string | null
          country: string | null
          created_at: string
          email: string | null
          gender: string | null
          id: string
          lang: string
          name: string
          notes: string | null
          reference_number: string
          status: string
          status_note: string | null
          timezone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          id?: string
          lang?: string
          name: string
          notes?: string | null
          reference_number: string
          status?: string
          status_note?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          age_range?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          gender?: string | null
          id?: string
          lang?: string
          name?: string
          notes?: string | null
          reference_number?: string
          status?: string
          status_note?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cms_entries: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          locale: string
          slug: string
          sort_order: number
          status: string
          summary: string | null
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          kind: string
          locale: string
          slug: string
          sort_order?: number
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          locale?: string
          slug?: string
          sort_order?: number
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string | null
          id: string
          lang: string
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          message: string
          name: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      content_reports: {
        Row: {
          created_at: string
          email: string | null
          id: string
          kind: string
          lang: string
          message: string
          page_title: string | null
          path: string
          reference_number: string
          status: string
          status_note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          kind?: string
          lang?: string
          message: string
          page_title?: string | null
          path: string
          reference_number?: string
          status?: string
          status_note?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          kind?: string
          lang?: string
          message?: string
          page_title?: string | null
          path?: string
          reference_number?: string
          status?: string
          status_note?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      content_review_audit: {
        Row: {
          action: string
          actor: string
          created_at: string
          id: string
          meta: Json | null
          note: string | null
          path: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string
          created_at?: string
          id?: string
          meta?: Json | null
          note?: string | null
          path: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          id?: string
          meta?: Json | null
          note?: string | null
          path?: string
        }
        Relationships: []
      }
      donation_notification_logs: {
        Row: {
          channel: string
          created_at: string
          error: string | null
          id: string
          provider_sid: string | null
          provider_status: number | null
          receipt_number: string
          skipped: string | null
          status: string
          success: boolean
          to_masked: string | null
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          error?: string | null
          id?: string
          provider_sid?: string | null
          provider_status?: number | null
          receipt_number: string
          skipped?: string | null
          status: string
          success?: boolean
          to_masked?: string | null
        }
        Update: {
          channel?: string
          created_at?: string
          error?: string | null
          id?: string
          provider_sid?: string | null
          provider_status?: number | null
          receipt_number?: string
          skipped?: string | null
          status?: string
          success?: boolean
          to_masked?: string | null
        }
        Relationships: []
      }
      donation_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          donation_id: string
          failure_reason: string | null
          id: string
          installment_no: number | null
          occurred_at: string
          provider: string
          provider_event_id: string
          receipt_number: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          donation_id: string
          failure_reason?: string | null
          id?: string
          installment_no?: number | null
          occurred_at?: string
          provider: string
          provider_event_id: string
          receipt_number: string
          status: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          donation_id?: string
          failure_reason?: string | null
          id?: string
          installment_no?: number | null
          occurred_at?: string
          provider?: string
          provider_event_id?: string
          receipt_number?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "donation_payments_donation_id_fkey"
            columns: ["donation_id"]
            isOneToOne: false
            referencedRelation: "donations"
            referencedColumns: ["id"]
          },
        ]
      }
      donations: {
        Row: {
          amount: number
          created_at: string
          currency: string
          donation_type: string
          donor_email: string | null
          donor_name: string
          donor_phone: string | null
          failure_reason: string | null
          id: string
          lang: string
          last_notified_status: string | null
          notify_channel: string
          notify_email_enabled: boolean
          notify_sms_enabled: boolean
          notify_stages: string[]
          notify_whatsapp_enabled: boolean
          paid_at: string | null
          payment_provider: string | null
          payment_reference: string | null
          plan_cadence: string
          plan_installments: number | null
          plan_total_amount: number | null
          purpose: string | null
          receipt_number: string
          receipt_sent_at: string | null
          status: string
          whatsapp_opt_in_at: string | null
          whatsapp_opt_in_source: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          donation_type: string
          donor_email?: string | null
          donor_name: string
          donor_phone?: string | null
          failure_reason?: string | null
          id?: string
          lang?: string
          last_notified_status?: string | null
          notify_channel?: string
          notify_email_enabled?: boolean
          notify_sms_enabled?: boolean
          notify_stages?: string[]
          notify_whatsapp_enabled?: boolean
          paid_at?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          plan_cadence?: string
          plan_installments?: number | null
          plan_total_amount?: number | null
          purpose?: string | null
          receipt_number: string
          receipt_sent_at?: string | null
          status?: string
          whatsapp_opt_in_at?: string | null
          whatsapp_opt_in_source?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          donation_type?: string
          donor_email?: string | null
          donor_name?: string
          donor_phone?: string | null
          failure_reason?: string | null
          id?: string
          lang?: string
          last_notified_status?: string | null
          notify_channel?: string
          notify_email_enabled?: boolean
          notify_sms_enabled?: boolean
          notify_stages?: string[]
          notify_whatsapp_enabled?: boolean
          paid_at?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          plan_cadence?: string
          plan_installments?: number | null
          plan_total_amount?: number | null
          purpose?: string | null
          receipt_number?: string
          receipt_sent_at?: string | null
          status?: string
          whatsapp_opt_in_at?: string | null
          whatsapp_opt_in_source?: string | null
        }
        Relationships: []
      }
      follow_up_subscribers: {
        Row: {
          created_at: string
          current_day: number
          email: string
          id: string
          lang: string
          last_sent_at: string | null
          last_sent_day: number | null
          name: string | null
          started_at: string
          status: string
          status_note: string | null
          unsubscribe_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_day?: number
          email: string
          id?: string
          lang?: string
          last_sent_at?: string | null
          last_sent_day?: number | null
          name?: string | null
          started_at?: string
          status?: string
          status_note?: string | null
          unsubscribe_token?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_day?: number
          email?: string
          id?: string
          lang?: string
          last_sent_at?: string | null
          last_sent_day?: number | null
          name?: string | null
          started_at?: string
          status?: string
          status_note?: string | null
          unsubscribe_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      gift_invites: {
        Row: {
          created_at: string
          id: string
          journey_path: string
          lang: string
          last_visited_at: string | null
          manage_token: string
          message: string
          opened_at: string | null
          recipient_email: string | null
          recipient_name: string | null
          sender_email: string | null
          sender_name: string
          token: string
          visit_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          journey_path?: string
          lang?: string
          last_visited_at?: string | null
          manage_token?: string
          message: string
          opened_at?: string | null
          recipient_email?: string | null
          recipient_name?: string | null
          sender_email?: string | null
          sender_name: string
          token: string
          visit_count?: number
        }
        Update: {
          created_at?: string
          id?: string
          journey_path?: string
          lang?: string
          last_visited_at?: string | null
          manage_token?: string
          message?: string
          opened_at?: string | null
          recipient_email?: string | null
          recipient_name?: string | null
          sender_email?: string | null
          sender_name?: string
          token?: string
          visit_count?: number
        }
        Relationships: []
      }
      gift_requests: {
        Row: {
          address: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          lang: string
          language: string | null
          name: string
          note: string | null
          phone: string | null
          reference_number: string
          request_type: string
          size: string | null
          status: string
          status_note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          language?: string | null
          name: string
          note?: string | null
          phone?: string | null
          reference_number: string
          request_type: string
          size?: string | null
          status?: string
          status_note?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          language?: string | null
          name?: string
          note?: string | null
          phone?: string | null
          reference_number?: string
          request_type?: string
          size?: string | null
          status?: string
          status_note?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      impact_documents: {
        Row: {
          created_at: string
          destination: string
          id: string
          note: string | null
          period_key: string
          period_type: string
          published_at: string
          source: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination: string
          id?: string
          note?: string | null
          period_key: string
          period_type: string
          published_at?: string
          source?: string | null
          title: string
          url?: string | null
        }
        Update: {
          created_at?: string
          destination?: string
          id?: string
          note?: string | null
          period_key?: string
          period_type?: string
          published_at?: string
          source?: string | null
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      journey_progress: {
        Row: {
          completed_at: string
          id: string
          step_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          step_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          step_id?: string
          user_id?: string
        }
        Relationships: []
      }
      notify_templates: {
        Row: {
          body: string
          channel: string
          created_at: string
          id: string
          lang: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          channel: string
          created_at?: string
          id?: string
          lang: string
          status: string
          updated_at?: string
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          lang?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_webhook_events: {
        Row: {
          created_at: string
          error: string | null
          event_id: string | null
          event_type: string
          id: string
          payload: Json | null
          processed: boolean
          provider: string
          receipt_number: string | null
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          event_id?: string | null
          event_type: string
          id?: string
          payload?: Json | null
          processed?: boolean
          provider: string
          receipt_number?: string | null
          signature_valid?: boolean
        }
        Update: {
          created_at?: string
          error?: string | null
          event_id?: string | null
          event_type?: string
          id?: string
          payload?: Json | null
          processed?: boolean
          provider?: string
          receipt_number?: string | null
          signature_valid?: boolean
        }
        Relationships: []
      }
      translation_reviews: {
        Row: {
          created_at: string
          id: string
          issues: NonNullable<Json>
          lang: string
          path: string
          reviewed_at: string | null
          reviewer: string | null
          reviewer_note: string | null
          score: number | null
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          issues?: NonNullable<Json>
          lang: string
          path: string
          reviewed_at?: string | null
          reviewer?: string | null
          reviewer_note?: string | null
          score?: number | null
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          issues?: NonNullable<Json>
          lang?: string
          path?: string
          reviewed_at?: string | null
          reviewer?: string | null
          reviewer_note?: string | null
          score?: number | null
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "translator"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "translator"],
    },
  },
} as const
