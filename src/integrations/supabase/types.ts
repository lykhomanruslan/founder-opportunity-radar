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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      api_rate_events: {
        Row: {
          created_at: string
          id: number
          provider: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          provider: string
        }
        Update: {
          created_at?: string
          id?: number
          provider?: string
        }
        Relationships: []
      }
      brand_name_lookups: {
        Row: {
          domain: string | null
          error: string | null
          industry: string | null
          lookup_key: string
          name: string
          retrieved_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          domain?: string | null
          error?: string | null
          industry?: string | null
          lookup_key: string
          name: string
          retrieved_at?: string
          status: string
        }
        Update: {
          domain?: string | null
          error?: string | null
          industry?: string | null
          lookup_key?: string
          name?: string
          retrieved_at?: string
          status?: string
        }
        Relationships: []
      }
      brand_profiles: {
        Row: {
          colors: NonNullable<Json>
          description: string | null
          domain: string
          employees: string | null
          error: string | null
          hq_country: string | null
          icon_url: string | null
          industries: string[]
          logo_url: string | null
          retrieved_at: string
          slogan: string | null
          status: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          colors?: NonNullable<Json>
          description?: string | null
          domain: string
          employees?: string | null
          error?: string | null
          hq_country?: string | null
          icon_url?: string | null
          industries?: string[]
          logo_url?: string | null
          retrieved_at?: string
          slogan?: string | null
          status?: string
          title?: string | null
        }
        Update: {
          colors?: NonNullable<Json>
          description?: string | null
          domain?: string
          employees?: string | null
          error?: string | null
          hq_country?: string | null
          icon_url?: string | null
          industries?: string[]
          logo_url?: string | null
          retrieved_at?: string
          slogan?: string | null
          status?: string
          title?: string | null
        }
        Relationships: []
      }
      clusters: {
        Row: {
          affected_users: string | null
          category: string | null
          competitor_query: string | null
          competitor_source_ids: string[]
          created_at: string
          evidence_strength: string
          generation_error: string | null
          generation_started_at: string | null
          generation_status: string
          geography: string | null
          id: string
          industry: string | null
          keywords: string[]
          rank: number
          run_id: string
          signals: NonNullable<Json>
          source_ids: string[]
          startup_id: string | null
          strength_reason: string | null
          summary: string
          title: string
          why_now: string | null
        }
        ComputedFields: never
        Insert: {
          affected_users?: string | null
          category?: string | null
          competitor_query?: string | null
          competitor_source_ids?: string[]
          created_at?: string
          evidence_strength?: string
          generation_error?: string | null
          generation_started_at?: string | null
          generation_status?: string
          geography?: string | null
          id?: string
          industry?: string | null
          keywords?: string[]
          rank?: number
          run_id: string
          signals?: NonNullable<Json>
          source_ids?: string[]
          startup_id?: string | null
          strength_reason?: string | null
          summary: string
          title: string
          why_now?: string | null
        }
        Update: {
          affected_users?: string | null
          category?: string | null
          competitor_query?: string | null
          competitor_source_ids?: string[]
          created_at?: string
          evidence_strength?: string
          generation_error?: string | null
          generation_started_at?: string | null
          generation_status?: string
          geography?: string | null
          id?: string
          industry?: string | null
          keywords?: string[]
          rank?: number
          run_id?: string
          signals?: NonNullable<Json>
          source_ids?: string[]
          startup_id?: string | null
          strength_reason?: string | null
          summary?: string
          title?: string
          why_now?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clusters_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "discovery_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clusters_startup_fk"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_admin_bootstrap: {
        Row: {
          email: string
        }
        ComputedFields: never
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      credit_packages: {
        Row: {
          active: boolean
          amount: number
          credits: number
          currency: string
          id: string
          name: string
          price_key: string
          product_key: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount: number
          credits: number
          currency?: string
          id: string
          name: string
          price_key: string
          product_key: string
        }
        Update: {
          active?: boolean
          amount?: number
          credits?: number
          currency?: string
          id?: string
          name?: string
          price_key?: string
          product_key?: string
        }
        Relationships: []
      }
      credit_payments: {
        Row: {
          amount: number
          created_at: string
          credits: number
          currency: string
          environment: string
          id: string
          package_id: string
          payment_intent_id: string | null
          refunded_amount: number
          refunded_credits: number
          session_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          credits: number
          currency: string
          environment: string
          id?: string
          package_id: string
          payment_intent_id?: string | null
          refunded_amount?: number
          refunded_credits?: number
          session_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          credits?: number
          currency?: string
          environment?: string
          id?: string
          package_id?: string
          payment_intent_id?: string | null
          refunded_amount?: number
          refunded_credits?: number
          session_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      credit_reservations: {
        Row: {
          cost: number
          created_at: string
          environment: string
          id: string
          run_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost: number
          created_at?: string
          environment: string
          id: string
          run_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          environment?: string
          id?: string
          run_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_reservations_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "discovery_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_settings: {
        Row: {
          key: string
          value: number
        }
        ComputedFields: never
        Insert: {
          key: string
          value: number
        }
        Update: {
          key?: string
          value?: number
        }
        Relationships: []
      }
      credit_transactions: {
        Row: {
          balance_after: number
          created_at: string
          delta: number
          description: string
          environment: string
          id: string
          idempotency_key: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance_after: number
          created_at?: string
          delta: number
          description: string
          environment: string
          id?: string
          idempotency_key: string
          kind: string
          user_id: string
        }
        Update: {
          balance_after?: number
          created_at?: string
          delta?: number
          description?: string
          environment?: string
          id?: string
          idempotency_key?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      credit_wallets: {
        Row: {
          balance: number
          environment: string
          reserved: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          environment: string
          reserved?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          environment?: string
          reserved?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      credit_webhook_events: {
        Row: {
          created_at: string
          environment: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          environment: string
          id: string
        }
        Update: {
          created_at?: string
          environment?: string
          id?: string
        }
        Relationships: []
      }
      demand_evidence: {
        Row: {
          attempt_after: string
          created_at: string
          credits_used: number
          data: Json | null
          error: string | null
          retrieved_at: string | null
          section: string
          started_at: string | null
          startup_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_after?: string
          created_at?: string
          credits_used?: number
          data?: Json | null
          error?: string | null
          retrieved_at?: string | null
          section: string
          started_at?: string | null
          startup_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempt_after?: string
          created_at?: string
          credits_used?: number
          data?: Json | null
          error?: string | null
          retrieved_at?: string | null
          section?: string
          started_at?: string | null
          startup_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "demand_evidence_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_runs: {
        Row: {
          completed_at: string | null
          created_at: string
          error: string | null
          geography: string | null
          id: string
          industry: string | null
          plan: NonNullable<Json>
          query: string
          query_key: string
          stage_started_at: string | null
          stats: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          geography?: string | null
          id?: string
          industry?: string | null
          plan?: NonNullable<Json>
          query: string
          query_key: string
          stage_started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          geography?: string | null
          id?: string
          industry?: string | null
          plan?: NonNullable<Json>
          query?: string
          query_key?: string
          stage_started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      market_scans: {
        Row: {
          assessment_after: Json | null
          assessment_before: Json | null
          candidates_count: number
          changes: NonNullable<Json>
          completed_at: string | null
          created_at: string
          error: string | null
          headline: string | null
          id: string
          new_source_ids: string[]
          queries: string[]
          stage_started_at: string | null
          startup_id: string
          status: string
          summary: string | null
          verdict: string | null
          window_days: number
        }
        ComputedFields: never
        Insert: {
          assessment_after?: Json | null
          assessment_before?: Json | null
          candidates_count?: number
          changes?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          error?: string | null
          headline?: string | null
          id?: string
          new_source_ids?: string[]
          queries?: string[]
          stage_started_at?: string | null
          startup_id: string
          status?: string
          summary?: string | null
          verdict?: string | null
          window_days?: number
        }
        Update: {
          assessment_after?: Json | null
          assessment_before?: Json | null
          candidates_count?: number
          changes?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          error?: string | null
          headline?: string | null
          id?: string
          new_source_ids?: string[]
          queries?: string[]
          stage_started_at?: string | null
          startup_id?: string
          status?: string
          summary?: string | null
          verdict?: string | null
          window_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "market_scans_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      project_invites: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string
          id: string
          project_id: string
          revoked_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          expires_at?: string
          id?: string
          project_id: string
          revoked_at?: string | null
          token?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          project_id?: string
          revoked_at?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_invites_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_members: {
        Row: {
          display_name: string
          joined_at: string
          project_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          display_name?: string
          joined_at?: string
          project_id: string
          role?: string
          user_id: string
        }
        Update: {
          display_name?: string
          joined_at?: string
          project_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          assumptions: NonNullable<Json>
          brand: NonNullable<Json>
          checklist: NonNullable<Json>
          concept: string | null
          created_at: string
          id: string
          name: string
          owner_name: string | null
          pitch: NonNullable<Json>
          research: NonNullable<Json>
          roadmap: NonNullable<Json>
          startup_id: string | null
          tagline: string | null
          updated_at: string
          updates: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assumptions?: NonNullable<Json>
          brand?: NonNullable<Json>
          checklist?: NonNullable<Json>
          concept?: string | null
          created_at?: string
          id?: string
          name: string
          owner_name?: string | null
          pitch?: NonNullable<Json>
          research?: NonNullable<Json>
          roadmap?: NonNullable<Json>
          startup_id?: string | null
          tagline?: string | null
          updated_at?: string
          updates?: NonNullable<Json>
          user_id: string
        }
        Update: {
          assumptions?: NonNullable<Json>
          brand?: NonNullable<Json>
          checklist?: NonNullable<Json>
          concept?: string | null
          created_at?: string
          id?: string
          name?: string
          owner_name?: string | null
          pitch?: NonNullable<Json>
          research?: NonNullable<Json>
          roadmap?: NonNullable<Json>
          startup_id?: string | null
          tagline?: string | null
          updated_at?: string
          updates?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      sources: {
        Row: {
          article_type: string | null
          created_at: string
          domain: string
          highlights: string[]
          id: string
          origin: string
          published_at: string | null
          publisher: string | null
          relevance: string | null
          retrieved_at: string
          run_id: string | null
          scan_id: string | null
          search_intent: string | null
          search_query: string | null
          signal_type: string | null
          snippet: string | null
          startup_id: string | null
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          article_type?: string | null
          created_at?: string
          domain: string
          highlights?: string[]
          id?: string
          origin?: string
          published_at?: string | null
          publisher?: string | null
          relevance?: string | null
          retrieved_at?: string
          run_id?: string | null
          scan_id?: string | null
          search_intent?: string | null
          search_query?: string | null
          signal_type?: string | null
          snippet?: string | null
          startup_id?: string | null
          title: string
          url: string
        }
        Update: {
          article_type?: string | null
          created_at?: string
          domain?: string
          highlights?: string[]
          id?: string
          origin?: string
          published_at?: string | null
          publisher?: string | null
          relevance?: string | null
          retrieved_at?: string
          run_id?: string | null
          scan_id?: string | null
          search_intent?: string | null
          search_query?: string | null
          signal_type?: string | null
          snippet?: string | null
          startup_id?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "sources_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "discovery_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sources_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "market_scans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sources_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_watch_changes: {
        Row: {
          created_at: string
          detected_at: string
          id: string
          importance: string | null
          kind: string
          matched: NonNullable<Json>
          startup_id: string
          summary: string | null
          title: string
          url: string | null
          watch_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at: string
          id: string
          importance?: string | null
          kind: string
          matched?: NonNullable<Json>
          startup_id: string
          summary?: string | null
          title: string
          url?: string | null
          watch_id: string
        }
        Update: {
          created_at?: string
          detected_at?: string
          id?: string
          importance?: string | null
          kind?: string
          matched?: NonNullable<Json>
          startup_id?: string
          summary?: string | null
          title?: string
          url?: string | null
          watch_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "startup_watch_changes_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "startup_watch_changes_watch_id_fkey"
            columns: ["watch_id"]
            isOneToOne: false
            referencedRelation: "startup_watches"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_watch_subscribers: {
        Row: {
          created_at: string
          project_id: string
          startup_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          project_id: string
          startup_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          project_id?: string
          startup_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "startup_watch_subscribers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "startup_watch_subscribers_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_watches: {
        Row: {
          created_at: string
          created_by: string | null
          error: string | null
          id: string
          kind: string
          label: string | null
          last_checked_at: string | null
          last_run_at: string | null
          monitor_id: string | null
          next_run_at: string | null
          startup_id: string
          status: string
          target: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          error?: string | null
          id?: string
          kind: string
          label?: string | null
          last_checked_at?: string | null
          last_run_at?: string | null
          monitor_id?: string | null
          next_run_at?: string | null
          startup_id: string
          status?: string
          target: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          error?: string | null
          id?: string
          kind?: string
          label?: string | null
          last_checked_at?: string | null
          last_run_at?: string | null
          monitor_id?: string | null
          next_run_at?: string | null
          startup_id?: string
          status?: string
          target?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "startup_watches_startup_id_fkey"
            columns: ["startup_id"]
            isOneToOne: false
            referencedRelation: "startups"
            referencedColumns: ["id"]
          },
        ]
      }
      startups: {
        Row: {
          assessment: NonNullable<Json>
          banner_image_url: string | null
          brand: NonNullable<Json>
          business_model: NonNullable<Json>
          business_model_type: string | null
          business_plan: NonNullable<Json>
          claim_count: number
          cluster_id: string | null
          competitors: NonNullable<Json>
          created_at: string
          customers: NonNullable<Json>
          differentiation: NonNullable<Json>
          evidence_source_ids: string[]
          geography: string | null
          hypotheses: NonNullable<Json>
          id: string
          industry: string | null
          last_scanned_at: string | null
          monitor_queries: string[]
          name: string
          pitch: NonNullable<Json>
          private_project_id: string | null
          problem: NonNullable<Json>
          research_at: string
          run_id: string | null
          slug: string
          solution: NonNullable<Json>
          tagline: string
          timeline: NonNullable<Json>
          updated_at: string
          validation_steps: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          assessment?: NonNullable<Json>
          banner_image_url?: string | null
          brand?: NonNullable<Json>
          business_model?: NonNullable<Json>
          business_model_type?: string | null
          business_plan?: NonNullable<Json>
          claim_count?: number
          cluster_id?: string | null
          competitors?: NonNullable<Json>
          created_at?: string
          customers?: NonNullable<Json>
          differentiation?: NonNullable<Json>
          evidence_source_ids?: string[]
          geography?: string | null
          hypotheses?: NonNullable<Json>
          id?: string
          industry?: string | null
          last_scanned_at?: string | null
          monitor_queries?: string[]
          name: string
          pitch?: NonNullable<Json>
          private_project_id?: string | null
          problem?: NonNullable<Json>
          research_at?: string
          run_id?: string | null
          slug: string
          solution?: NonNullable<Json>
          tagline: string
          timeline?: NonNullable<Json>
          updated_at?: string
          validation_steps?: NonNullable<Json>
        }
        Update: {
          assessment?: NonNullable<Json>
          banner_image_url?: string | null
          brand?: NonNullable<Json>
          business_model?: NonNullable<Json>
          business_model_type?: string | null
          business_plan?: NonNullable<Json>
          claim_count?: number
          cluster_id?: string | null
          competitors?: NonNullable<Json>
          created_at?: string
          customers?: NonNullable<Json>
          differentiation?: NonNullable<Json>
          evidence_source_ids?: string[]
          geography?: string | null
          hypotheses?: NonNullable<Json>
          id?: string
          industry?: string | null
          last_scanned_at?: string | null
          monitor_queries?: string[]
          name?: string
          pitch?: NonNullable<Json>
          private_project_id?: string | null
          problem?: NonNullable<Json>
          research_at?: string
          run_id?: string | null
          slug?: string
          solution?: NonNullable<Json>
          tagline?: string
          timeline?: NonNullable<Json>
          updated_at?: string
          validation_steps?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "startups_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "startups_private_project_id_fkey"
            columns: ["private_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "startups_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "discovery_runs"
            referencedColumns: ["id"]
          },
        ]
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
      accept_project_invite: {
        Args: { _display_name: string; _token: string }
        Returns: string
      }
      adjust_credit_balance: {
        Args: {
          p_delta: number
          p_env: string
          p_key: string
          p_reason: string
          p_user: string
        }
        Returns: number
      }
      attach_credit_run: {
        Args: { p_request: string; p_run: string }
        Returns: undefined
      }
      can_access_project: { Args: { _project: string }; Returns: boolean }
      can_view_startup: { Args: { _startup: string }; Returns: boolean }
      claim_startup_with_credits: {
        Args: {
          p_env: string
          p_expected_cost?: number
          p_owner_name: string
          p_payload: Json
          p_private?: boolean
          p_startup: string
          p_user: string
        }
        Returns: Json
      }
      ensure_credit_wallet: {
        Args: { p_env: string; p_user: string }
        Returns: undefined
      }
      fulfill_credit_payment: {
        Args: {
          p_amount: number
          p_currency: string
          p_env: string
          p_event: string
          p_intent: string
          p_payment: string
          p_session: string
        }
        Returns: undefined
      }
      grant_free_credit_package: {
        Args: {
          p_env: string
          p_package: string
          p_request: string
          p_user: string
        }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_project_member: {
        Args: { _project: string; _user: string }
        Returns: boolean
      }
      is_project_owner: {
        Args: { _project: string; _user: string }
        Returns: boolean
      }
      make_project_private_with_credits: {
        Args: {
          p_env: string
          p_expected_cost?: number
          p_project: string
          p_user: string
        }
        Returns: Json
      }
      preview_project_invite: {
        Args: { _token: string }
        Returns: {
          brand: Json
          owner_name: string
          project_id: string
          project_name: string
          status: string
          tagline: string
        }[]
      }
      refund_credit_payment: {
        Args: {
          p_env: string
          p_event: string
          p_intent: string
          p_refunded: number
        }
        Returns: undefined
      }
      renew_discovery_reservation: {
        Args: { p_env: string; p_run: string; p_user: string }
        Returns: undefined
      }
      reserve_discovery_credits: {
        Args: { p_env: string; p_request: string; p_user: string }
        Returns: {
          cost: number
          created_at: string
          environment: string
          id: string
          run_id: string | null
          status: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "credit_reservations"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reserve_rate_slot: {
        Args: { p_limit: number; p_provider: string; p_window_ms: number }
        Returns: number
      }
      settle_credit_reservation: {
        Args: { p_request: string; p_success: boolean }
        Returns: undefined
      }
      start_paid_discovery: {
        Args: {
          p_env: string
          p_expected_cost: number
          p_force: boolean
          p_geography: string
          p_industry: string
          p_key: string
          p_query: string
          p_request: string
          p_user: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
