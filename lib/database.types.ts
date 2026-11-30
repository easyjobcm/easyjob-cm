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
      absence_finding_events: {
        Row: {
          actor_id: string | null
          actor_role: string | null
          created_at: string
          data: Json
          finding_id: string
          id: string
          kind: string
        }
        Insert: {
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          data?: Json
          finding_id: string
          id?: string
          kind: string
        }
        Update: {
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          data?: Json
          finding_id?: string
          id?: string
          kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "absence_finding_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_finding_events_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "absence_findings"
            referencedColumns: ["id"]
          },
        ]
      }
      absence_findings: {
        Row: {
          candidate_answered_at: string | null
          candidate_due_at: string
          candidate_id: string
          candidate_notification_id: string | null
          candidate_notified_at: string
          candidate_statement: string | null
          candidate_user_id: string
          company_id: string
          company_user_id: string
          decided_at: string | null
          decision_note: string | null
          decision_notification_id: string | null
          decision_notified_at: string | null
          id: string
          incident_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          opened_at: string
          opened_by: string | null
          opened_by_role: string
          outcome: string | null
          proposal_revision: number | null
          proposed_at: string | null
          proposed_by: string | null
          proposed_note: string | null
          proposed_outcome: string | null
          review_deadline: string | null
          review_decided_at: string | null
          review_decided_by: string | null
          review_decision_note: string | null
          review_note: string | null
          review_outcome: string | null
          review_party: string | null
          review_requested_at: string | null
          revision: number
          status: string
          updated_at: string
          validated_by: string | null
        }
        Insert: {
          candidate_answered_at?: string | null
          candidate_due_at: string
          candidate_id: string
          candidate_notification_id?: string | null
          candidate_notified_at: string
          candidate_statement?: string | null
          candidate_user_id: string
          company_id: string
          company_user_id: string
          decided_at?: string | null
          decision_note?: string | null
          decision_notification_id?: string | null
          decision_notified_at?: string | null
          id?: string
          incident_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          opened_at?: string
          opened_by?: string | null
          opened_by_role: string
          outcome?: string | null
          proposal_revision?: number | null
          proposed_at?: string | null
          proposed_by?: string | null
          proposed_note?: string | null
          proposed_outcome?: string | null
          review_deadline?: string | null
          review_decided_at?: string | null
          review_decided_by?: string | null
          review_decision_note?: string | null
          review_note?: string | null
          review_outcome?: string | null
          review_party?: string | null
          review_requested_at?: string | null
          revision?: number
          status?: string
          updated_at?: string
          validated_by?: string | null
        }
        Update: {
          candidate_answered_at?: string | null
          candidate_due_at?: string
          candidate_id?: string
          candidate_notification_id?: string | null
          candidate_notified_at?: string
          candidate_statement?: string | null
          candidate_user_id?: string
          company_id?: string
          company_user_id?: string
          decided_at?: string | null
          decision_note?: string | null
          decision_notification_id?: string | null
          decision_notified_at?: string | null
          id?: string
          incident_id?: string
          job_id?: string
          mission_day_id?: string
          mission_id?: string
          opened_at?: string
          opened_by?: string | null
          opened_by_role?: string
          outcome?: string | null
          proposal_revision?: number | null
          proposed_at?: string | null
          proposed_by?: string | null
          proposed_note?: string | null
          proposed_outcome?: string | null
          review_deadline?: string | null
          review_decided_at?: string | null
          review_decided_by?: string | null
          review_decision_note?: string | null
          review_note?: string | null
          review_outcome?: string | null
          review_party?: string | null
          review_requested_at?: string | null
          revision?: number
          status?: string
          updated_at?: string
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "absence_findings_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_candidate_notification_id_fkey"
            columns: ["candidate_notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_candidate_user_id_fkey"
            columns: ["candidate_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_company_user_id_fkey"
            columns: ["company_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_decision_notification_id_fkey"
            columns: ["decision_notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: true
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: false
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_review_decided_by_fkey"
            columns: ["review_decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_findings_validated_by_fkey"
            columns: ["validated_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      account_suspensions: {
        Row: {
          cause: string
          contest_decided_at: string | null
          contest_decided_by: string | null
          contest_decision_note: string | null
          contest_note: string | null
          contest_outcome: string | null
          contested_at: string | null
          created_at: string
          cycle: number | null
          decided_by: string | null
          ended_notified_at: string | null
          ends_at: string | null
          fraud_report_id: string | null
          id: string
          incident_ids: string[]
          lift_kind: string | null
          lift_reason: string | null
          lifted_at: string | null
          lifted_by: string | null
          reason: string
          starts_at: string
          user_id: string
        }
        Insert: {
          cause: string
          contest_decided_at?: string | null
          contest_decided_by?: string | null
          contest_decision_note?: string | null
          contest_note?: string | null
          contest_outcome?: string | null
          contested_at?: string | null
          created_at?: string
          cycle?: number | null
          decided_by?: string | null
          ended_notified_at?: string | null
          ends_at?: string | null
          fraud_report_id?: string | null
          id?: string
          incident_ids?: string[]
          lift_kind?: string | null
          lift_reason?: string | null
          lifted_at?: string | null
          lifted_by?: string | null
          reason: string
          starts_at?: string
          user_id: string
        }
        Update: {
          cause?: string
          contest_decided_at?: string | null
          contest_decided_by?: string | null
          contest_decision_note?: string | null
          contest_note?: string | null
          contest_outcome?: string | null
          contested_at?: string | null
          created_at?: string
          cycle?: number | null
          decided_by?: string | null
          ended_notified_at?: string | null
          ends_at?: string | null
          fraud_report_id?: string | null
          id?: string
          incident_ids?: string[]
          lift_kind?: string | null
          lift_reason?: string | null
          lifted_at?: string | null
          lifted_by?: string | null
          reason?: string
          starts_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_suspensions_contest_decided_by_fkey"
            columns: ["contest_decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_suspensions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_suspensions_fraud_report_id_fkey"
            columns: ["fraud_report_id"]
            isOneToOne: false
            referencedRelation: "fraud_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_suspensions_lifted_by_fkey"
            columns: ["lifted_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_suspensions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json
          resource_id: string | null
          resource_type: string
          updated_at: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json
          resource_id?: string | null
          resource_type: string
          updated_at?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json
          resource_id?: string | null
          resource_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      cancellation_penalties: {
        Row: {
          applied_at: string | null
          candidates_affected: string[] | null
          company_id: string
          company_plan: string
          id: string
          job_id: string
          penalty_to_candidates_pct: number | null
          penalty_to_easyjob_pct: number | null
          refund_to_company_pct: number | null
          total_blocked_amount: number
        }
        Insert: {
          applied_at?: string | null
          candidates_affected?: string[] | null
          company_id: string
          company_plan: string
          id?: string
          job_id: string
          penalty_to_candidates_pct?: number | null
          penalty_to_easyjob_pct?: number | null
          refund_to_company_pct?: number | null
          total_blocked_amount: number
        }
        Update: {
          applied_at?: string | null
          candidates_affected?: string[] | null
          company_id?: string
          company_plan?: string
          id?: string
          job_id?: string
          penalty_to_candidates_pct?: number | null
          penalty_to_easyjob_pct?: number | null
          refund_to_company_pct?: number | null
          total_blocked_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "cancellation_penalties_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cancellation_penalties_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cancellation_penalties_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_application_blockers: {
        Row: {
          candidate_id: string
          created_at: string
          job_id: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          job_id: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          job_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_application_blockers_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_application_blockers_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_availability: {
        Row: {
          candidate_id: string
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          is_available: boolean | null
          start_time: string
        }
        Insert: {
          candidate_id: string
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          is_available?: boolean | null
          start_time: string
        }
        Update: {
          candidate_id?: string
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          is_available?: boolean | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_availability_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_cancellation_days: {
        Row: {
          cancellation_id: string
          cancellation_notice_hours: number | null
          candidate_plan: string | null
          classification: string
          deadline_at: string | null
          mission_day_id: string
          mission_id: string
          reaction_until: string | null
          starts_at: string
          terms_source: string | null
        }
        Insert: {
          cancellation_id: string
          cancellation_notice_hours?: number | null
          candidate_plan?: string | null
          classification: string
          deadline_at?: string | null
          mission_day_id: string
          mission_id: string
          reaction_until?: string | null
          starts_at: string
          terms_source?: string | null
        }
        Update: {
          cancellation_id?: string
          cancellation_notice_hours?: number | null
          candidate_plan?: string | null
          classification?: string
          deadline_at?: string | null
          mission_day_id?: string
          mission_id?: string
          reaction_until?: string | null
          starts_at?: string
          terms_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_cancellation_days_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellation_days_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellation_days_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_cancellations: {
        Row: {
          candidate_id: string
          candidate_user_id: string
          created_at: string
          day_count: number
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          evidence_choice: string | null
          id: string
          incident_id: string | null
          job_id: string
          late_day_count: number
          reason_code: string | null
          reason_text: string | null
          request_id: string
          review_decided_at: string | null
          review_decided_by: string | null
          review_decision_note: string | null
          review_note: string | null
          review_outcome: string | null
          review_requested_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          candidate_id: string
          candidate_user_id: string
          created_at?: string
          day_count: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          evidence_choice?: string | null
          id?: string
          incident_id?: string | null
          job_id: string
          late_day_count: number
          reason_code?: string | null
          reason_text?: string | null
          request_id: string
          review_decided_at?: string | null
          review_decided_by?: string | null
          review_decision_note?: string | null
          review_note?: string | null
          review_outcome?: string | null
          review_requested_at?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          candidate_user_id?: string
          created_at?: string
          day_count?: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          evidence_choice?: string | null
          id?: string
          incident_id?: string | null
          job_id?: string
          late_day_count?: number
          reason_code?: string | null
          reason_text?: string | null
          request_id?: string
          review_decided_at?: string | null
          review_decided_by?: string | null
          review_decision_note?: string | null
          review_note?: string | null
          review_outcome?: string | null
          review_requested_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_cancellations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellations_candidate_user_id_fkey"
            columns: ["candidate_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellations_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellations_incident_fk"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "reputation_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_cancellations_review_decided_by_fkey"
            columns: ["review_decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_documents: {
        Row: {
          candidate_id: string
          created_at: string
          document_type: string
          expires_at: string | null
          id: string
          issued_at: string | null
          issuing_organization: string | null
          license_category: string | null
          reference_number: string | null
          rejection_reason: string | null
          status: string
          storage_path: string
          title: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          candidate_id: string
          created_at?: string
          document_type: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          issuing_organization?: string | null
          license_category?: string | null
          reference_number?: string | null
          rejection_reason?: string | null
          status?: string
          storage_path: string
          title: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          candidate_id?: string
          created_at?: string
          document_type?: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          issuing_organization?: string | null
          license_category?: string | null
          reference_number?: string | null
          rejection_reason?: string | null
          status?: string
          storage_path?: string
          title?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_documents_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_documents_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_premium_grants: {
        Row: {
          actor_id: string
          actor_role: string
          candidate_user_id: string
          created_at: string
          ends_at: string
          id: string
          operation: string
          period_started_at: string | null
          previous_ends_at: string | null
          reason: string
          request_id: string
          source: string
        }
        Insert: {
          actor_id: string
          actor_role: string
          candidate_user_id: string
          created_at?: string
          ends_at: string
          id?: string
          operation: string
          period_started_at?: string | null
          previous_ends_at?: string | null
          reason: string
          request_id: string
          source?: string
        }
        Update: {
          actor_id?: string
          actor_role?: string
          candidate_user_id?: string
          created_at?: string
          ends_at?: string
          id?: string
          operation?: string
          period_started_at?: string | null
          previous_ends_at?: string | null
          reason?: string
          request_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_premium_grants_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_premium_grants_candidate_user_id_fkey"
            columns: ["candidate_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_profiles: {
        Row: {
          address: string | null
          average_rating: number
          bio: string | null
          city: string | null
          cni_back_url: string | null
          cni_expires_at: string | null
          cni_front_url: string | null
          cni_number: string | null
          cni_rejection_reason: string | null
          cni_selfie_url: string | null
          cni_verified:
            | Database["public"]["Enums"]["verification_status"]
            | null
          completed_missions: number | null
          created_at: string | null
          date_of_birth: string | null
          driving_license_expires_at: string | null
          driving_license_verified: boolean
          first_name: string | null
          gender: Database["public"]["Enums"]["gender_type"] | null
          id: string
          last_name: string | null
          latitude: number | null
          longitude: number | null
          max_travel_distance_km: number | null
          momo_account_name: string | null
          momo_name_match: boolean
          momo_number: string | null
          momo_provider: string | null
          momo_reject_reason: string | null
          momo_verified: boolean | null
          momo_verified_at: string | null
          momo_verified_by: string | null
          no_show_count: number | null
          onboarding_status:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step: number | null
          premium_started_at: string | null
          premium_until: string | null
          profile_completion_pct: number
          profile_photo_url: string | null
          quartier: string | null
          reliability_score: number | null
          review_count: number
          total_missions: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          address?: string | null
          average_rating?: number
          bio?: string | null
          city?: string | null
          cni_back_url?: string | null
          cni_expires_at?: string | null
          cni_front_url?: string | null
          cni_number?: string | null
          cni_rejection_reason?: string | null
          cni_selfie_url?: string | null
          cni_verified?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          completed_missions?: number | null
          created_at?: string | null
          date_of_birth?: string | null
          driving_license_expires_at?: string | null
          driving_license_verified?: boolean
          first_name?: string | null
          gender?: Database["public"]["Enums"]["gender_type"] | null
          id?: string
          last_name?: string | null
          latitude?: number | null
          longitude?: number | null
          max_travel_distance_km?: number | null
          momo_account_name?: string | null
          momo_name_match?: boolean
          momo_number?: string | null
          momo_provider?: string | null
          momo_reject_reason?: string | null
          momo_verified?: boolean | null
          momo_verified_at?: string | null
          momo_verified_by?: string | null
          no_show_count?: number | null
          onboarding_status?:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step?: number | null
          premium_started_at?: string | null
          premium_until?: string | null
          profile_completion_pct?: number
          profile_photo_url?: string | null
          quartier?: string | null
          reliability_score?: number | null
          review_count?: number
          total_missions?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: string | null
          average_rating?: number
          bio?: string | null
          city?: string | null
          cni_back_url?: string | null
          cni_expires_at?: string | null
          cni_front_url?: string | null
          cni_number?: string | null
          cni_rejection_reason?: string | null
          cni_selfie_url?: string | null
          cni_verified?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          completed_missions?: number | null
          created_at?: string | null
          date_of_birth?: string | null
          driving_license_expires_at?: string | null
          driving_license_verified?: boolean
          first_name?: string | null
          gender?: Database["public"]["Enums"]["gender_type"] | null
          id?: string
          last_name?: string | null
          latitude?: number | null
          longitude?: number | null
          max_travel_distance_km?: number | null
          momo_account_name?: string | null
          momo_name_match?: boolean
          momo_number?: string | null
          momo_provider?: string | null
          momo_reject_reason?: string | null
          momo_verified?: boolean | null
          momo_verified_at?: string | null
          momo_verified_by?: string | null
          no_show_count?: number | null
          onboarding_status?:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step?: number | null
          premium_started_at?: string | null
          premium_until?: string | null
          profile_completion_pct?: number
          profile_photo_url?: string | null
          quartier?: string | null
          reliability_score?: number | null
          review_count?: number
          total_missions?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_profiles_momo_verified_by_fkey"
            columns: ["momo_verified_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_skill_documents: {
        Row: {
          candidate_document_id: string
          candidate_skill_id: string
          created_at: string
          id: string
        }
        Insert: {
          candidate_document_id: string
          candidate_skill_id: string
          created_at?: string
          id?: string
        }
        Update: {
          candidate_document_id?: string
          candidate_skill_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_skill_documents_candidate_document_id_fkey"
            columns: ["candidate_document_id"]
            isOneToOne: false
            referencedRelation: "candidate_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_skill_documents_candidate_skill_id_fkey"
            columns: ["candidate_skill_id"]
            isOneToOne: false
            referencedRelation: "candidate_skills"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_skills: {
        Row: {
          candidate_id: string
          created_at: string | null
          id: string
          is_ai_suggested: boolean | null
          skill_level: number | null
          skill_name: string
          verification_status: string
        }
        Insert: {
          candidate_id: string
          created_at?: string | null
          id?: string
          is_ai_suggested?: boolean | null
          skill_level?: number | null
          skill_name: string
          verification_status?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string | null
          id?: string
          is_ai_suggested?: boolean | null
          skill_level?: number | null
          skill_name?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_skills_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      case_evidence: {
        Row: {
          case_id: string
          case_type: string
          created_at: string
          id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          uploaded_by: string | null
          uploaded_by_role: string
        }
        Insert: {
          case_id: string
          case_type: string
          created_at?: string
          id?: string
          mime_type: string
          size_bytes: number
          storage_path: string
          uploaded_by?: string | null
          uploaded_by_role: string
        }
        Update: {
          case_id?: string
          case_type?: string
          created_at?: string
          id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
          uploaded_by?: string | null
          uploaded_by_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_evidence_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_request_log: {
        Row: {
          id: number
          ip: string | null
          requested_at: string
          user_id: string
        }
        Insert: {
          id?: number
          ip?: string | null
          requested_at?: string
          user_id: string
        }
        Update: {
          id?: number
          ip?: string | null
          requested_at?: string
          user_id?: string
        }
        Relationships: []
      }
      company_availability_alerts: {
        Row: {
          category_id: string | null
          city: string | null
          company_id: string
          created_at: string | null
          day_of_week: number[] | null
          id: string
          is_active: boolean | null
          min_rating: number | null
          quartier: string | null
        }
        Insert: {
          category_id?: string | null
          city?: string | null
          company_id: string
          created_at?: string | null
          day_of_week?: number[] | null
          id?: string
          is_active?: boolean | null
          min_rating?: number | null
          quartier?: string | null
        }
        Update: {
          category_id?: string | null
          city?: string | null
          company_id?: string
          created_at?: string | null
          day_of_week?: number[] | null
          id?: string
          is_active?: boolean | null
          min_rating?: number | null
          quartier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_availability_alerts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "job_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_availability_alerts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_availability_alerts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_cancellation_days: {
        Row: {
          application_id: string
          cancellation_id: string
          cancellation_notice_hours: number | null
          candidate_id: string
          classification: string
          company_plan: string | null
          deadline_at: string | null
          job_id: string
          mission_day_id: string
          mission_id: string
          scheduled_date: string
          starts_at: string
          terms_source: string
        }
        Insert: {
          application_id: string
          cancellation_id: string
          cancellation_notice_hours?: number | null
          candidate_id: string
          classification: string
          company_plan?: string | null
          deadline_at?: string | null
          job_id: string
          mission_day_id: string
          mission_id: string
          scheduled_date: string
          starts_at: string
          terms_source: string
        }
        Update: {
          application_id?: string
          cancellation_id?: string
          cancellation_notice_hours?: number | null
          candidate_id?: string
          classification?: string
          company_plan?: string | null
          deadline_at?: string | null
          job_id?: string
          mission_day_id?: string
          mission_id?: string
          scheduled_date?: string
          starts_at?: string
          terms_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_cancellation_days_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellation_days_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "company_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellation_days_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellation_days_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellation_days_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellation_days_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      company_cancellations: {
        Row: {
          candidate_count: number
          company_id: string
          company_user_id: string
          created_at: string
          date_count: number
          day_count: number
          decided_by: string | null
          id: string
          in_time_count: number
          job_id: string
          late_count: number
          legacy_count: number
          notified_users: number
          reason: string
          request_id: string
          support_request_id: string | null
        }
        Insert: {
          candidate_count: number
          company_id: string
          company_user_id: string
          created_at?: string
          date_count: number
          day_count: number
          decided_by?: string | null
          id?: string
          in_time_count: number
          job_id: string
          late_count: number
          legacy_count: number
          notified_users: number
          reason: string
          request_id: string
          support_request_id?: string | null
        }
        Update: {
          candidate_count?: number
          company_id?: string
          company_user_id?: string
          created_at?: string
          date_count?: number
          day_count?: number
          decided_by?: string | null
          id?: string
          in_time_count?: number
          job_id?: string
          late_count?: number
          legacy_count?: number
          notified_users?: number
          reason?: string
          request_id?: string
          support_request_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_cancellations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellations_company_user_id_fkey"
            columns: ["company_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellations_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_cancellations_support_request_id_fkey"
            columns: ["support_request_id"]
            isOneToOne: false
            referencedRelation: "engagement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      company_favorite_candidates: {
        Row: {
          added_at: string | null
          candidate_id: string
          company_id: string
          id: string
        }
        Insert: {
          added_at?: string | null
          candidate_id: string
          company_id: string
          id?: string
        }
        Update: {
          added_at?: string | null
          candidate_id?: string
          company_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_favorite_candidates_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_favorite_candidates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_favorite_candidates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_plan_requalifications: {
        Row: {
          company_id: string
          created_at: string
          decided_by: string
          decided_by_role: string
          id: string
          legacy_expires_at: string | null
          legacy_plan: string
          premium_until: string | null
          reason: string
          recorded_via: string
          request_id: string
          seq: number
          target_plan: string
        }
        Insert: {
          company_id: string
          created_at?: string
          decided_by: string
          decided_by_role: string
          id?: string
          legacy_expires_at?: string | null
          legacy_plan: string
          premium_until?: string | null
          reason: string
          recorded_via: string
          request_id: string
          seq?: never
          target_plan: string
        }
        Update: {
          company_id?: string
          created_at?: string
          decided_by?: string
          decided_by_role?: string
          id?: string
          legacy_expires_at?: string | null
          legacy_plan?: string
          premium_until?: string | null
          reason?: string
          recorded_via?: string
          request_id?: string
          seq?: never
          target_plan?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_plan_requalifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_plan_requalifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_plan_requalifications_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      company_premium_grants: {
        Row: {
          actor_id: string
          actor_role: string
          company_id: string
          created_at: string
          ends_at: string | null
          id: string
          legacy_expires_at: string | null
          legacy_plan: string | null
          operation: string
          period_started_at: string | null
          previous_ends_at: string | null
          reason: string
          requalification_id: string | null
          request_id: string
          resulting_plan: string
          source: string
        }
        Insert: {
          actor_id: string
          actor_role: string
          company_id: string
          created_at?: string
          ends_at?: string | null
          id?: string
          legacy_expires_at?: string | null
          legacy_plan?: string | null
          operation: string
          period_started_at?: string | null
          previous_ends_at?: string | null
          reason: string
          requalification_id?: string | null
          request_id: string
          resulting_plan: string
          source: string
        }
        Update: {
          actor_id?: string
          actor_role?: string
          company_id?: string
          created_at?: string
          ends_at?: string | null
          id?: string
          legacy_expires_at?: string | null
          legacy_plan?: string | null
          operation?: string
          period_started_at?: string | null
          previous_ends_at?: string | null
          reason?: string
          requalification_id?: string | null
          request_id?: string
          resulting_plan?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_premium_grants_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_premium_grants_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_premium_grants_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_premium_grants_requalification_id_fkey"
            columns: ["requalification_id"]
            isOneToOne: false
            referencedRelation: "company_plan_requalifications"
            referencedColumns: ["id"]
          },
        ]
      }
      company_profiles: {
        Row: {
          address: string | null
          average_rating: number | null
          city: string | null
          company_name: string
          company_size: Database["public"]["Enums"]["company_size"] | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string | null
          description: string | null
          device_fingerprint: string | null
          documents_url: string[] | null
          id: string
          is_active: boolean | null
          late_cancellation_count: number | null
          latitude: number | null
          legal_name: string | null
          logo_url: string | null
          longitude: number | null
          niu: string | null
          niu_document_path: string | null
          niu_revision: number
          niu_verified: boolean | null
          onboarding_status:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step: number | null
          premium_started_at: string | null
          quartier: string | null
          rccm: string | null
          rccm_revision: number
          representative_authority: string | null
          representative_id_document_path: string | null
          representative_mandate_path: string | null
          representative_name: string | null
          representative_revision: number
          representative_title: string | null
          sector: string | null
          subscription_expires_at: string | null
          subscription_plan: string | null
          subscription_tier: string | null
          total_missions_posted: number | null
          trial_ends_at: string | null
          trust_score: number | null
          updated_at: string | null
          user_id: string
          verification_rejection_reason: string | null
          verification_reviewed_at: string | null
          verification_reviewed_revision: number | null
          verification_revision: number
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verification_submitted_at: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          average_rating?: number | null
          city?: string | null
          company_name: string
          company_size?: Database["public"]["Enums"]["company_size"] | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          description?: string | null
          device_fingerprint?: string | null
          documents_url?: string[] | null
          id?: string
          is_active?: boolean | null
          late_cancellation_count?: number | null
          latitude?: number | null
          legal_name?: string | null
          logo_url?: string | null
          longitude?: number | null
          niu?: string | null
          niu_document_path?: string | null
          niu_revision?: number
          niu_verified?: boolean | null
          onboarding_status?:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step?: number | null
          premium_started_at?: string | null
          quartier?: string | null
          rccm?: string | null
          rccm_revision?: number
          representative_authority?: string | null
          representative_id_document_path?: string | null
          representative_mandate_path?: string | null
          representative_name?: string | null
          representative_revision?: number
          representative_title?: string | null
          sector?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          subscription_tier?: string | null
          total_missions_posted?: number | null
          trial_ends_at?: string | null
          trust_score?: number | null
          updated_at?: string | null
          user_id: string
          verification_rejection_reason?: string | null
          verification_reviewed_at?: string | null
          verification_reviewed_revision?: number | null
          verification_revision?: number
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verification_submitted_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          average_rating?: number | null
          city?: string | null
          company_name?: string
          company_size?: Database["public"]["Enums"]["company_size"] | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          description?: string | null
          device_fingerprint?: string | null
          documents_url?: string[] | null
          id?: string
          is_active?: boolean | null
          late_cancellation_count?: number | null
          latitude?: number | null
          legal_name?: string | null
          logo_url?: string | null
          longitude?: number | null
          niu?: string | null
          niu_document_path?: string | null
          niu_revision?: number
          niu_verified?: boolean | null
          onboarding_status?:
            | Database["public"]["Enums"]["onboarding_status"]
            | null
          onboarding_step?: number | null
          premium_started_at?: string | null
          quartier?: string | null
          rccm?: string | null
          rccm_revision?: number
          representative_authority?: string | null
          representative_id_document_path?: string | null
          representative_mandate_path?: string | null
          representative_name?: string | null
          representative_revision?: number
          representative_title?: string | null
          sector?: string | null
          subscription_expires_at?: string | null
          subscription_plan?: string | null
          subscription_tier?: string | null
          total_missions_posted?: number | null
          trial_ends_at?: string | null
          trust_score?: number | null
          updated_at?: string | null
          user_id?: string
          verification_rejection_reason?: string | null
          verification_reviewed_at?: string | null
          verification_reviewed_revision?: number | null
          verification_revision?: number
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verification_submitted_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      company_verification_checks: {
        Row: {
          check_revision: number
          check_type: string
          company_id: string
          decided_at: string
          decided_by: string | null
          decided_by_role: string | null
          decision: string
          dossier_revision: number
          id: string
          reason: string | null
          reference_note: string | null
          source: string | null
        }
        Insert: {
          check_revision: number
          check_type: string
          company_id: string
          decided_at?: string
          decided_by?: string | null
          decided_by_role?: string | null
          decision: string
          dossier_revision: number
          id?: string
          reason?: string | null
          reference_note?: string | null
          source?: string | null
        }
        Update: {
          check_revision?: number
          check_type?: string
          company_id?: string
          decided_at?: string
          decided_by?: string | null
          decided_by_role?: string | null
          decision?: string
          dossier_revision?: number
          id?: string
          reason?: string | null
          reference_note?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_verification_checks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_verification_checks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_verification_checks_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_clause_versions: {
        Row: {
          body: Json
          contract_template: string
          created_at: string
          id: string
        }
        Insert: {
          body: Json
          contract_template: string
          created_at?: string
          id: string
        }
        Update: {
          body?: Json
          contract_template?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          application_id: string
          candidate_id: string
          candidate_ip: string | null
          candidate_signature_url: string | null
          candidate_signed_at: string | null
          candidate_signed_by: string | null
          candidate_terms_hash: string | null
          company_id: string
          company_ip: string | null
          company_signature_url: string | null
          company_signed_at: string | null
          company_signed_by: string | null
          company_terms_hash: string | null
          contract_data: Json | null
          contract_template: string
          created_at: string | null
          expires_at: string | null
          final_contract_url: string | null
          id: string
          job_id: string
          status: Database["public"]["Enums"]["contract_status"] | null
          terms_hash: string | null
          updated_at: string | null
        }
        Insert: {
          application_id: string
          candidate_id: string
          candidate_ip?: string | null
          candidate_signature_url?: string | null
          candidate_signed_at?: string | null
          candidate_signed_by?: string | null
          candidate_terms_hash?: string | null
          company_id: string
          company_ip?: string | null
          company_signature_url?: string | null
          company_signed_at?: string | null
          company_signed_by?: string | null
          company_terms_hash?: string | null
          contract_data?: Json | null
          contract_template: string
          created_at?: string | null
          expires_at?: string | null
          final_contract_url?: string | null
          id?: string
          job_id: string
          status?: Database["public"]["Enums"]["contract_status"] | null
          terms_hash?: string | null
          updated_at?: string | null
        }
        Update: {
          application_id?: string
          candidate_id?: string
          candidate_ip?: string | null
          candidate_signature_url?: string | null
          candidate_signed_at?: string | null
          candidate_signed_by?: string | null
          candidate_terms_hash?: string | null
          company_id?: string
          company_ip?: string | null
          company_signature_url?: string | null
          company_signed_at?: string | null
          company_signed_by?: string | null
          company_terms_hash?: string | null
          contract_data?: Json | null
          contract_template?: string
          created_at?: string | null
          expires_at?: string | null
          final_contract_url?: string | null
          id?: string
          job_id?: string
          status?: Database["public"]["Enums"]["contract_status"] | null
          terms_hash?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      disputes: {
        Row: {
          created_at: string
          description: string
          evidence_urls: string[]
          id: string
          mission_id: string
          opened_by: string
          outcome: string | null
          resolution: string | null
          resolved_at: string | null
          resolved_by: string | null
          review_id: string | null
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          evidence_urls?: string[]
          id?: string
          mission_id: string
          opened_by: string
          outcome?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          review_id?: string | null
          status?: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          evidence_urls?: string[]
          id?: string
          mission_id?: string
          opened_by?: string
          outcome?: string | null
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          review_id?: string | null
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "disputes_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_opened_by_fkey"
            columns: ["opened_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disputes_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      document_expirations: {
        Row: {
          candidate_document_id: string | null
          candidate_id: string
          created_at: string
          document_type: string
          expires_at: string
          id: string
          notified_30d: boolean
          notified_7d: boolean
          notified_expired: boolean
          updated_at: string
        }
        Insert: {
          candidate_document_id?: string | null
          candidate_id: string
          created_at?: string
          document_type: string
          expires_at: string
          id?: string
          notified_30d?: boolean
          notified_7d?: boolean
          notified_expired?: boolean
          updated_at?: string
        }
        Update: {
          candidate_document_id?: string | null
          candidate_id?: string
          created_at?: string
          document_type?: string
          expires_at?: string
          id?: string
          notified_30d?: boolean
          notified_7d?: boolean
          notified_expired?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_expirations_candidate_document_id_fkey"
            columns: ["candidate_document_id"]
            isOneToOne: false
            referencedRelation: "candidate_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_expirations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          email: string
          id: number
          ip: string | null
          sent_at: string
          user_id: string | null
        }
        Insert: {
          email: string
          id?: number
          ip?: string | null
          sent_at?: string
          user_id?: string | null
        }
        Update: {
          email?: string
          id?: number
          ip?: string | null
          sent_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      engagement_request_days: {
        Row: {
          engagement_request_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          starts_at: string
        }
        Insert: {
          engagement_request_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          starts_at: string
        }
        Update: {
          engagement_request_id?: string
          job_id?: string
          mission_day_id?: string
          mission_id?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "engagement_request_days_engagement_request_id_fkey"
            columns: ["engagement_request_id"]
            isOneToOne: false
            referencedRelation: "engagement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_request_days_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_request_days_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: false
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_request_days_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      engagement_requests: {
        Row: {
          cancellation_id: string | null
          candidate_id: string
          candidate_user_id: string
          company_id: string | null
          company_user_id: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decided_by_role: string | null
          decision_note: string | null
          id: string
          job_id: string | null
          kind: string
          reason: string | null
          reexamination_of: string | null
          request_id: string
          requested_by: string | null
          status: string
          suspension_id: string | null
        }
        Insert: {
          cancellation_id?: string | null
          candidate_id: string
          candidate_user_id: string
          company_id?: string | null
          company_user_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decided_by_role?: string | null
          decision_note?: string | null
          id?: string
          job_id?: string | null
          kind: string
          reason?: string | null
          reexamination_of?: string | null
          request_id: string
          requested_by?: string | null
          status?: string
          suspension_id?: string | null
        }
        Update: {
          cancellation_id?: string | null
          candidate_id?: string
          candidate_user_id?: string
          company_id?: string | null
          company_user_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decided_by_role?: string | null
          decision_note?: string | null
          id?: string
          job_id?: string | null
          kind?: string
          reason?: string | null
          reexamination_of?: string | null
          request_id?: string
          requested_by?: string | null
          status?: string
          suspension_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "engagement_requests_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_candidate_user_id_fkey"
            columns: ["candidate_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_company_user_id_fkey"
            columns: ["company_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_reexamination_of_fkey"
            columns: ["reexamination_of"]
            isOneToOne: false
            referencedRelation: "engagement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "engagement_requests_suspension_id_fkey"
            columns: ["suspension_id"]
            isOneToOne: false
            referencedRelation: "account_suspensions"
            referencedColumns: ["id"]
          },
        ]
      }
      fraud_reports: {
        Row: {
          cancellation_id: string | null
          closed_at: string | null
          closed_by: string | null
          closure_note: string | null
          created_at: string
          created_by: string | null
          created_by_role: string
          id: string
          mission_id: string | null
          reason: string
          status: string
          subject_user_id: string
        }
        Insert: {
          cancellation_id?: string | null
          closed_at?: string | null
          closed_by?: string | null
          closure_note?: string | null
          created_at?: string
          created_by?: string | null
          created_by_role: string
          id?: string
          mission_id?: string | null
          reason: string
          status?: string
          subject_user_id: string
        }
        Update: {
          cancellation_id?: string | null
          closed_at?: string | null
          closed_by?: string | null
          closure_note?: string | null
          created_at?: string
          created_by?: string | null
          created_by_role?: string
          id?: string
          mission_id?: string | null
          reason?: string
          status?: string
          subject_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fraud_reports_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fraud_reports_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fraud_reports_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fraud_reports_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fraud_reports_subject_user_id_fkey"
            columns: ["subject_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      job_applications: {
        Row: {
          ai_score: number | null
          candidate_id: string
          contract_signed: boolean | null
          contract_signed_at: string | null
          contract_url: string | null
          created_at: string | null
          distance_km: number | null
          has_worked_here_before: boolean
          id: string
          interest_confirmed_at: string | null
          interest_origin: string | null
          is_direct_invite: boolean | null
          job_day_id: string | null
          job_id: string
          match_score: number | null
          previous_application_id: string | null
          previous_rating: number | null
          rejection_reason: string | null
          replacement_cycle_id: string | null
          selected_at: string | null
          selected_by: string | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }
        Insert: {
          ai_score?: number | null
          candidate_id: string
          contract_signed?: boolean | null
          contract_signed_at?: string | null
          contract_url?: string | null
          created_at?: string | null
          distance_km?: number | null
          has_worked_here_before?: boolean
          id?: string
          interest_confirmed_at?: string | null
          interest_origin?: string | null
          is_direct_invite?: boolean | null
          job_day_id?: string | null
          job_id: string
          match_score?: number | null
          previous_application_id?: string | null
          previous_rating?: number | null
          rejection_reason?: string | null
          replacement_cycle_id?: string | null
          selected_at?: string | null
          selected_by?: string | null
          status?: Database["public"]["Enums"]["application_status"] | null
          updated_at?: string | null
        }
        Update: {
          ai_score?: number | null
          candidate_id?: string
          contract_signed?: boolean | null
          contract_signed_at?: string | null
          contract_url?: string | null
          created_at?: string | null
          distance_km?: number | null
          has_worked_here_before?: boolean
          id?: string
          interest_confirmed_at?: string | null
          interest_origin?: string | null
          is_direct_invite?: boolean | null
          job_day_id?: string | null
          job_id?: string
          match_score?: number | null
          previous_application_id?: string | null
          previous_rating?: number | null
          rejection_reason?: string | null
          replacement_cycle_id?: string | null
          selected_at?: string | null
          selected_by?: string | null
          status?: Database["public"]["Enums"]["application_status"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_applications_job_day_fkey"
            columns: ["job_day_id", "job_id"]
            isOneToOne: false
            referencedRelation: "job_days"
            referencedColumns: ["id", "job_id"]
          },
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_applications_previous_application_id_fkey"
            columns: ["previous_application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_applications_replacement_cycle_id_fkey"
            columns: ["replacement_cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_applications_selected_by_fkey"
            columns: ["selected_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      job_categories: {
        Row: {
          created_at: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          name_en: string
          name_fr: string
          sort_order: number | null
        }
        Insert: {
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name_en: string
          name_fr: string
          sort_order?: number | null
        }
        Update: {
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name_en?: string
          name_fr?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      job_closures: {
        Row: {
          closed_at: string
          closed_by: string
          company_id: string
          job_id: string
          notified_users: number
          open_applications: number
          previous_status: Database["public"]["Enums"]["job_status"]
          reason: string
        }
        Insert: {
          closed_at?: string
          closed_by: string
          company_id: string
          job_id: string
          notified_users: number
          open_applications: number
          previous_status: Database["public"]["Enums"]["job_status"]
          reason: string
        }
        Update: {
          closed_at?: string
          closed_by?: string
          company_id?: string
          job_id?: string
          notified_users?: number
          open_applications?: number
          previous_status?: Database["public"]["Enums"]["job_status"]
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_closures_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_closures_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_closures_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_closures_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: true
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_days: {
        Row: {
          applications_close_at: string | null
          created_at: string
          day_date: string
          end_time: string
          ends_at: string
          id: string
          job_id: string
          mission_pay_per_candidate: number | null
          positions_available: number | null
          positions_filled: number
          publication_regime: string | null
          start_time: string
          starts_at: string
        }
        Insert: {
          applications_close_at?: string | null
          created_at?: string
          day_date: string
          end_time: string
          ends_at: string
          id?: string
          job_id: string
          mission_pay_per_candidate?: number | null
          positions_available?: number | null
          positions_filled?: number
          publication_regime?: string | null
          start_time: string
          starts_at: string
        }
        Update: {
          applications_close_at?: string | null
          created_at?: string
          day_date?: string
          end_time?: string
          ends_at?: string
          id?: string
          job_id?: string
          mission_pay_per_candidate?: number | null
          positions_available?: number | null
          positions_filled?: number
          publication_regime?: string | null
          start_time?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_days_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_favorites: {
        Row: {
          candidate_id: string
          created_at: string | null
          id: string
          job_id: string
        }
        Insert: {
          candidate_id: string
          created_at?: string | null
          id?: string
          job_id: string
        }
        Update: {
          candidate_id?: string
          created_at?: string | null
          id?: string
          job_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_favorites_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_favorites_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_required_skill_documents: {
        Row: {
          created_at: string
          document_type: string
          id: string
          job_id: string
          skill_name: string
        }
        Insert: {
          created_at?: string
          document_type: string
          id?: string
          job_id: string
          skill_name: string
        }
        Update: {
          created_at?: string
          document_type?: string
          id?: string
          job_id?: string
          skill_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_required_skill_documents_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_templates: {
        Row: {
          benefits: string[] | null
          category_id: string | null
          company_id: string
          created_at: string | null
          description: string | null
          dress_code: string | null
          end_time: string | null
          id: string
          provided_equipment: string[] | null
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          special_instructions: string | null
          start_time: string | null
          template_name: string
          title: string | null
        }
        Insert: {
          benefits?: string[] | null
          category_id?: string | null
          company_id: string
          created_at?: string | null
          description?: string | null
          dress_code?: string | null
          end_time?: string | null
          id?: string
          provided_equipment?: string[] | null
          required_documents?: string[] | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          special_instructions?: string | null
          start_time?: string | null
          template_name: string
          title?: string | null
        }
        Update: {
          benefits?: string[] | null
          category_id?: string | null
          company_id?: string
          created_at?: string | null
          description?: string | null
          dress_code?: string | null
          end_time?: string | null
          id?: string
          provided_equipment?: string[] | null
          required_documents?: string[] | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          special_instructions?: string | null
          start_time?: string | null
          template_name?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_templates_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "job_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          address: string
          applications_close_at: string | null
          benefits: string[]
          break_duration_minutes: number
          category_id: string | null
          city: string
          closed_at: string | null
          company_id: string
          created_at: string | null
          currency: string
          description: string
          dress_code: string | null
          effective_hours: number | null
          end_date: string | null
          end_time: string
          estimated_hours: number | null
          expires_at: string | null
          first_published_at: string | null
          id: string
          is_recurring: boolean | null
          job_type: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold: string | null
          latitude: number | null
          legacy_publication: boolean
          location_map_url: string | null
          location_photo_url: string | null
          location_reference: string | null
          longitude: number | null
          min_experience_months: number | null
          mission_pay_per_candidate: number
          moderated_at: string | null
          moderation_by: string | null
          moderation_notes: string | null
          parent_job_id: string | null
          positions_available: number | null
          positions_filled: number | null
          provided_equipment: string[]
          publication_regime: string | null
          published_at: string | null
          quartier: string | null
          recurring_days: number[] | null
          rejection_reason: string | null
          required_candidates_count: number
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          schedule_format: string
          selection_deadline: string | null
          special_instructions: string | null
          start_date: string
          start_time: string
          status: Database["public"]["Enums"]["job_status"] | null
          template_id: string | null
          title: string
          updated_at: string | null
          urgency: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee: number | null
        }
        Insert: {
          address: string
          applications_close_at?: string | null
          benefits?: string[]
          break_duration_minutes?: number
          category_id?: string | null
          city: string
          closed_at?: string | null
          company_id: string
          created_at?: string | null
          currency?: string
          description: string
          dress_code?: string | null
          effective_hours?: number | null
          end_date?: string | null
          end_time: string
          estimated_hours?: number | null
          expires_at?: string | null
          first_published_at?: string | null
          id?: string
          is_recurring?: boolean | null
          job_type?: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold?: string | null
          latitude?: number | null
          legacy_publication?: boolean
          location_map_url?: string | null
          location_photo_url?: string | null
          location_reference?: string | null
          longitude?: number | null
          min_experience_months?: number | null
          mission_pay_per_candidate: number
          moderated_at?: string | null
          moderation_by?: string | null
          moderation_notes?: string | null
          parent_job_id?: string | null
          positions_available?: number | null
          positions_filled?: number | null
          provided_equipment?: string[]
          publication_regime?: string | null
          published_at?: string | null
          quartier?: string | null
          recurring_days?: number[] | null
          rejection_reason?: string | null
          required_candidates_count?: number
          required_documents?: string[] | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          schedule_format?: string
          selection_deadline?: string | null
          special_instructions?: string | null
          start_date: string
          start_time: string
          status?: Database["public"]["Enums"]["job_status"] | null
          template_id?: string | null
          title: string
          updated_at?: string | null
          urgency?: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee?: number | null
        }
        Update: {
          address?: string
          applications_close_at?: string | null
          benefits?: string[]
          break_duration_minutes?: number
          category_id?: string | null
          city?: string
          closed_at?: string | null
          company_id?: string
          created_at?: string | null
          currency?: string
          description?: string
          dress_code?: string | null
          effective_hours?: number | null
          end_date?: string | null
          end_time?: string
          estimated_hours?: number | null
          expires_at?: string | null
          first_published_at?: string | null
          id?: string
          is_recurring?: boolean | null
          job_type?: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold?: string | null
          latitude?: number | null
          legacy_publication?: boolean
          location_map_url?: string | null
          location_photo_url?: string | null
          location_reference?: string | null
          longitude?: number | null
          min_experience_months?: number | null
          mission_pay_per_candidate?: number
          moderated_at?: string | null
          moderation_by?: string | null
          moderation_notes?: string | null
          parent_job_id?: string | null
          positions_available?: number | null
          positions_filled?: number | null
          provided_equipment?: string[]
          publication_regime?: string | null
          published_at?: string | null
          quartier?: string | null
          recurring_days?: number[] | null
          rejection_reason?: string | null
          required_candidates_count?: number
          required_documents?: string[] | null
          required_equipment?: string[] | null
          required_skills?: string[] | null
          schedule_format?: string
          selection_deadline?: string | null
          special_instructions?: string | null
          start_date?: string
          start_time?: string
          status?: Database["public"]["Enums"]["job_status"] | null
          template_id?: string | null
          title?: string
          updated_at?: string | null
          urgency?: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "job_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_moderation_by_fkey"
            columns: ["moderation_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_parent_job_id_fkey"
            columns: ["parent_job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "job_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_check_ins: {
        Row: {
          check_in_type: Database["public"]["Enums"]["check_in_type"]
          checked_at: string | null
          created_at: string | null
          distance_from_job_meters: number | null
          id: string
          latitude: number | null
          longitude: number | null
          mission_id: string
          photo_url: string | null
          validated_by_company: boolean | null
          validation_code: string | null
        }
        Insert: {
          check_in_type: Database["public"]["Enums"]["check_in_type"]
          checked_at?: string | null
          created_at?: string | null
          distance_from_job_meters?: number | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          mission_id: string
          photo_url?: string | null
          validated_by_company?: boolean | null
          validation_code?: string | null
        }
        Update: {
          check_in_type?: Database["public"]["Enums"]["check_in_type"]
          checked_at?: string | null
          created_at?: string | null
          distance_from_job_meters?: number | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          mission_id?: string
          photo_url?: string | null
          validated_by_company?: boolean | null
          validation_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_check_ins_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_completion_codes: {
        Row: {
          attempt_window_started_at: string | null
          code: string
          consumed_at: string | null
          created_at: string
          failed_attempts: number
          job_id: string
          locked_until: string | null
          mission_day_id: string
          mission_id: string
        }
        Insert: {
          attempt_window_started_at?: string | null
          code: string
          consumed_at?: string | null
          created_at?: string
          failed_attempts?: number
          job_id: string
          locked_until?: string | null
          mission_day_id: string
          mission_id: string
        }
        Update: {
          attempt_window_started_at?: string | null
          code?: string
          consumed_at?: string | null
          created_at?: string
          failed_attempts?: number
          job_id?: string
          locked_until?: string | null
          mission_day_id?: string
          mission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_completion_codes_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_completion_codes_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_completion_codes_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_day_commitment_terms: {
        Row: {
          application_id: string
          cancellation_notice_hours: number | null
          candidate_id: string
          candidate_plan: string | null
          mission_day_id: string
          mission_id: string
          recorded_at: string
          selected_at: string | null
          terms_source: string
        }
        Insert: {
          application_id: string
          cancellation_notice_hours?: number | null
          candidate_id: string
          candidate_plan?: string | null
          mission_day_id: string
          mission_id: string
          recorded_at?: string
          selected_at?: string | null
          terms_source?: string
        }
        Update: {
          application_id?: string
          cancellation_notice_hours?: number | null
          candidate_id?: string
          candidate_plan?: string | null
          mission_day_id?: string
          mission_id?: string
          recorded_at?: string
          selected_at?: string | null
          terms_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_day_commitment_terms_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_commitment_terms_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_commitment_terms_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_commitment_terms_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_day_company_terms: {
        Row: {
          application_id: string
          cancellation_notice_hours: number | null
          company_id: string
          company_plan: string | null
          job_id: string
          mission_day_id: string
          mission_id: string
          recorded_at: string
          selected_at: string | null
          terms_source: string
        }
        Insert: {
          application_id: string
          cancellation_notice_hours?: number | null
          company_id: string
          company_plan?: string | null
          job_id: string
          mission_day_id: string
          mission_id: string
          recorded_at?: string
          selected_at?: string | null
          terms_source?: string
        }
        Update: {
          application_id?: string
          cancellation_notice_hours?: number | null
          company_id?: string
          company_plan?: string | null
          job_id?: string
          mission_day_id?: string
          mission_id?: string
          recorded_at?: string
          selected_at?: string | null
          terms_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_day_company_terms_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_company_terms_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_company_terms_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_company_terms_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_company_terms_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_company_terms_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_day_confirmations: {
        Row: {
          basis: string
          candidate_id: string
          confirmed_at: string
          confirmed_by: string | null
          confirmed_by_role: string
          contact_id: string
          id: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          reason: string
        }
        Insert: {
          basis?: string
          candidate_id: string
          confirmed_at?: string
          confirmed_by?: string | null
          confirmed_by_role: string
          contact_id: string
          id?: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          reason: string
        }
        Update: {
          basis?: string
          candidate_id?: string
          confirmed_at?: string
          confirmed_by?: string | null
          confirmed_by_role?: string
          contact_id?: string
          id?: string
          incident_id?: string
          mission_day_id?: string
          mission_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_day_confirmations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_confirmations_confirmed_by_fkey"
            columns: ["confirmed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_confirmations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "mission_incident_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_confirmations_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: true
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_confirmations_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_day_confirmations_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_days: {
        Row: {
          actual_end_time: string | null
          actual_start_time: string | null
          completion_source: string | null
          created_at: string
          ends_at: string
          id: string
          job_day_id: string | null
          mission_id: string
          scheduled_date: string
          scheduled_end_time: string
          scheduled_start_time: string
          starts_at: string
        }
        Insert: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          completion_source?: string | null
          created_at?: string
          ends_at: string
          id?: string
          job_day_id?: string | null
          mission_id: string
          scheduled_date: string
          scheduled_end_time: string
          scheduled_start_time: string
          starts_at: string
        }
        Update: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          completion_source?: string | null
          created_at?: string
          ends_at?: string
          id?: string
          job_day_id?: string | null
          mission_id?: string
          scheduled_date?: string
          scheduled_end_time?: string
          scheduled_start_time?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_days_job_day_id_fkey"
            columns: ["job_day_id"]
            isOneToOne: false
            referencedRelation: "job_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_days_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_appeal_requests: {
        Row: {
          appeal_id: string
          body: string
          created_at: string
          id: string
          party: string
          requested_by: string | null
        }
        Insert: {
          appeal_id: string
          body: string
          created_at?: string
          id?: string
          party: string
          requested_by?: string | null
        }
        Update: {
          appeal_id?: string
          body?: string
          created_at?: string
          id?: string
          party?: string
          requested_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_appeal_requests_appeal_id_fkey"
            columns: ["appeal_id"]
            isOneToOne: false
            referencedRelation: "mission_incident_appeals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_appeal_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_appeals: {
        Row: {
          assigned_at: string | null
          assigned_to: string | null
          created_at: string
          decision_id: string
          id: string
          incident_id: string
          result_decision_id: string | null
          status: string
        }
        Insert: {
          assigned_at?: string | null
          assigned_to?: string | null
          created_at?: string
          decision_id: string
          id?: string
          incident_id: string
          result_decision_id?: string | null
          status?: string
        }
        Update: {
          assigned_at?: string | null
          assigned_to?: string | null
          created_at?: string
          decision_id?: string
          id?: string
          incident_id?: string
          result_decision_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_appeals_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_appeals_decision_id_fkey"
            columns: ["decision_id"]
            isOneToOne: true
            referencedRelation: "mission_incident_decisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_appeals_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_appeals_result_decision_id_fkey"
            columns: ["result_decision_id"]
            isOneToOne: false
            referencedRelation: "mission_incident_decisions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_conflicts: {
        Row: {
          admin_id: string
          concerned: boolean
          context: string
          declared_at: string
          id: string
          incident_id: string
        }
        Insert: {
          admin_id: string
          concerned: boolean
          context: string
          declared_at?: string
          id?: string
          incident_id: string
        }
        Update: {
          admin_id?: string
          concerned?: boolean
          context?: string
          declared_at?: string
          id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_conflicts_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_conflicts_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_contacts: {
        Row: {
          channel: string
          channel_verified: boolean
          created_at: string
          entry_type: string
          id: string
          incident_id: string
          note: string | null
          occurred_at: string
          recorded_by: string | null
          recorded_by_role: string
          reference: string | null
          result: string
        }
        Insert: {
          channel: string
          channel_verified?: boolean
          created_at?: string
          entry_type: string
          id?: string
          incident_id: string
          note?: string | null
          occurred_at: string
          recorded_by?: string | null
          recorded_by_role: string
          reference?: string | null
          result: string
        }
        Update: {
          channel?: string
          channel_verified?: boolean
          created_at?: string
          entry_type?: string
          id?: string
          incident_id?: string
          note?: string | null
          occurred_at?: string
          recorded_by?: string | null
          recorded_by_role?: string
          reference?: string | null
          result?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_contacts_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_contacts_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_decisions: {
        Row: {
          amicable_attempt: string | null
          appeal_id: string | null
          appeal_result: string | null
          contradictions: string
          decided_at: string
          decided_by: string | null
          decided_by_role: string
          elements_verified: string
          facts_retained: string
          id: string
          incident_id: string
          justification: string
          kind: string
          orientation: string | null
          outcome: string
          proposal_id: string | null
          proposed_by: string | null
          review_deadline: string | null
          supersedes_id: string | null
        }
        Insert: {
          amicable_attempt?: string | null
          appeal_id?: string | null
          appeal_result?: string | null
          contradictions: string
          decided_at?: string
          decided_by?: string | null
          decided_by_role: string
          elements_verified: string
          facts_retained: string
          id?: string
          incident_id: string
          justification: string
          kind: string
          orientation?: string | null
          outcome: string
          proposal_id?: string | null
          proposed_by?: string | null
          review_deadline?: string | null
          supersedes_id?: string | null
        }
        Update: {
          amicable_attempt?: string | null
          appeal_id?: string | null
          appeal_result?: string | null
          contradictions?: string
          decided_at?: string
          decided_by?: string | null
          decided_by_role?: string
          elements_verified?: string
          facts_retained?: string
          id?: string
          incident_id?: string
          justification?: string
          kind?: string
          orientation?: string | null
          outcome?: string
          proposal_id?: string | null
          proposed_by?: string | null
          review_deadline?: string | null
          supersedes_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_decisions_appeal_fkey"
            columns: ["appeal_id"]
            isOneToOne: true
            referencedRelation: "mission_incident_appeals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_decisions_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_decisions_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_decisions_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "mission_incident_proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_decisions_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_decisions_supersedes_id_fkey"
            columns: ["supersedes_id"]
            isOneToOne: false
            referencedRelation: "mission_incident_decisions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_events: {
        Row: {
          actor_id: string | null
          actor_role: string | null
          created_at: string
          data: Json
          event_type: string
          id: string
          incident_id: string
          visibility: string
        }
        Insert: {
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          data?: Json
          event_type: string
          id?: string
          incident_id: string
          visibility: string
        }
        Update: {
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          data?: Json
          event_type?: string
          id?: string
          incident_id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_events_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_evidence: {
        Row: {
          created_at: string
          id: string
          incident_id: string
          mime_type: string
          party: string
          size_bytes: number
          storage_path: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          incident_id: string
          mime_type: string
          party: string
          size_bytes: number
          storage_path: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          incident_id?: string
          mime_type?: string
          party?: string
          size_bytes?: number
          storage_path?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_evidence_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_evidence_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_info_requests: {
        Row: {
          answer_statement_id: string | null
          answered_at: string | null
          created_at: string
          id: string
          incident_id: string
          party: string
          question: string
          requested_by: string | null
          requested_by_role: string
          respond_by: string | null
        }
        Insert: {
          answer_statement_id?: string | null
          answered_at?: string | null
          created_at?: string
          id?: string
          incident_id: string
          party: string
          question: string
          requested_by?: string | null
          requested_by_role: string
          respond_by?: string | null
        }
        Update: {
          answer_statement_id?: string | null
          answered_at?: string | null
          created_at?: string
          id?: string
          incident_id?: string
          party?: string
          question?: string
          requested_by?: string | null
          requested_by_role?: string
          respond_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_info_requests_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_info_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_notes: {
        Row: {
          author_id: string | null
          author_role: string
          body: string
          created_at: string
          id: string
          incident_id: string
        }
        Insert: {
          author_id?: string | null
          author_role: string
          body: string
          created_at?: string
          id?: string
          incident_id: string
        }
        Update: {
          author_id?: string | null
          author_role?: string
          body?: string
          created_at?: string
          id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_notes_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_proposals: {
        Row: {
          amicable_attempt: string | null
          contradictions: string
          created_at: string
          dossier_revision: number
          elements_verified: string
          facts_retained: string
          id: string
          incident_id: string
          justification: string
          orientation: string | null
          outcome: string
          proposed_by: string | null
          proposed_by_role: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        Insert: {
          amicable_attempt?: string | null
          contradictions: string
          created_at?: string
          dossier_revision: number
          elements_verified: string
          facts_retained: string
          id?: string
          incident_id: string
          justification: string
          orientation?: string | null
          outcome: string
          proposed_by?: string | null
          proposed_by_role: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          amicable_attempt?: string | null
          contradictions?: string
          created_at?: string
          dossier_revision?: number
          elements_verified?: string
          facts_retained?: string
          id?: string
          incident_id?: string
          justification?: string
          orientation?: string | null
          outcome?: string
          proposed_by?: string | null
          proposed_by_role?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_proposals_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_proposals_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_proposals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incident_statements: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          id: string
          incident_id: string
          info_request_id: string | null
          party: string
        }
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          incident_id: string
          info_request_id?: string | null
          party: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          incident_id?: string
          info_request_id?: string | null
          party?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_incident_statements_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_statements_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incident_statements_info_request_id_fkey"
            columns: ["info_request_id"]
            isOneToOne: false
            referencedRelation: "mission_incident_info_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_incidents: {
        Row: {
          candidate_id: string
          closed_at: string | null
          closed_reason: string | null
          company_id: string
          created_at: string
          deadline_extension_hours: number
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          interruption_cause: string | null
          interruption_declared_at: string | null
          job_id: string
          kind: string
          late_minutes: number | null
          mission_day_id: string
          mission_id: string
          outcome: string | null
          reported_by: string | null
          reported_by_party: string
          revision: number
          situation: string | null
          status: string
          updated_at: string
          work_done: string | null
        }
        Insert: {
          candidate_id: string
          closed_at?: string | null
          closed_reason?: string | null
          company_id: string
          created_at?: string
          deadline_extension_hours?: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          interruption_cause?: string | null
          interruption_declared_at?: string | null
          job_id: string
          kind: string
          late_minutes?: number | null
          mission_day_id: string
          mission_id: string
          outcome?: string | null
          reported_by?: string | null
          reported_by_party: string
          revision?: number
          situation?: string | null
          status?: string
          updated_at?: string
          work_done?: string | null
        }
        Update: {
          candidate_id?: string
          closed_at?: string | null
          closed_reason?: string | null
          company_id?: string
          created_at?: string
          deadline_extension_hours?: number
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          interruption_cause?: string | null
          interruption_declared_at?: string | null
          job_id?: string
          kind?: string
          late_minutes?: number | null
          mission_day_id?: string
          mission_id?: string
          outcome?: string | null
          reported_by?: string | null
          reported_by_party?: string
          revision?: number
          situation?: string | null
          status?: string
          updated_at?: string
          work_done?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_incidents_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: false
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_incidents_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_closure_history: {
        Row: {
          closure_id: string
          decided_at: string
          decided_by: string | null
          id: string
          incident_id: string
          motivation: string | null
          outcome: string
          reexamination_id: string
          revoked_at: string
        }
        Insert: {
          closure_id: string
          decided_at: string
          decided_by?: string | null
          id?: string
          incident_id: string
          motivation?: string | null
          outcome: string
          reexamination_id: string
          revoked_at?: string
        }
        Update: {
          closure_id?: string
          decided_at?: string
          decided_by?: string | null
          id?: string
          incident_id?: string
          motivation?: string | null
          outcome?: string
          reexamination_id?: string
          revoked_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_closure_history_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_closure_history_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_closure_history_reexamination_id_fkey"
            columns: ["reexamination_id"]
            isOneToOne: false
            referencedRelation: "mission_interruption_reexaminations"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_closures: {
        Row: {
          amount: number | null
          completion_source: string | null
          decided_at: string
          decided_by: string | null
          decided_by_role: string | null
          id: string
          incident_id: string
          motivation: string | null
          outcome: string
          proposal_id: string | null
        }
        Insert: {
          amount?: number | null
          completion_source?: string | null
          decided_at?: string
          decided_by?: string | null
          decided_by_role?: string | null
          id?: string
          incident_id: string
          motivation?: string | null
          outcome: string
          proposal_id?: string | null
        }
        Update: {
          amount?: number | null
          completion_source?: string | null
          decided_at?: string
          decided_by?: string | null
          decided_by_role?: string | null
          id?: string
          incident_id?: string
          motivation?: string | null
          outcome?: string
          proposal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_closures_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_closures_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: true
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_closures_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "mission_interruption_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_extensions: {
        Row: {
          created_at: string
          created_by: string | null
          ends_at: string
          extends_due: string
          id: string
          incident_id: string
          reason: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          ends_at: string
          extends_due: string
          id?: string
          incident_id: string
          reason: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          ends_at?: string
          extends_due?: string
          id?: string
          incident_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_extensions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_extensions_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: true
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_notices: {
        Row: {
          id: string
          incident_id: string
          kind: string
          made_available_at: string
          notification_id: string | null
          recipient_id: string
          recipient_role: string
          ref: string
          viewed_at: string | null
        }
        Insert: {
          id?: string
          incident_id: string
          kind: string
          made_available_at?: string
          notification_id?: string | null
          recipient_id: string
          recipient_role: string
          ref: string
          viewed_at?: string | null
        }
        Update: {
          id?: string
          incident_id?: string
          kind?: string
          made_available_at?: string
          notification_id?: string | null
          recipient_id?: string
          recipient_role?: string
          ref?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_notices_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_notices_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_notices_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_proposals: {
        Row: {
          amount: number
          id: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          motivation: string
          policy: Json
          proposed_at: string
          proposed_by: string | null
          proposed_by_role: string
          respond_by: string
          superseded_at: string | null
          version: number
        }
        Insert: {
          amount: number
          id?: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          motivation: string
          policy: Json
          proposed_at?: string
          proposed_by?: string | null
          proposed_by_role: string
          respond_by: string
          superseded_at?: string | null
          version: number
        }
        Update: {
          amount?: number
          id?: string
          incident_id?: string
          mission_day_id?: string
          mission_id?: string
          motivation?: string
          policy?: Json
          proposed_at?: string
          proposed_by?: string | null
          proposed_by_role?: string
          respond_by?: string
          superseded_at?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_proposals_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_proposals_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: false
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_proposals_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_proposals_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_recourses: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          incident_id: string
          party: string
          proposal_id: string
        }
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          incident_id: string
          party: string
          proposal_id: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          incident_id?: string
          party?: string
          proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_recourses_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_recourses_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_recourses_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "mission_interruption_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_reexaminations: {
        Row: {
          author_id: string | null
          closure_id: string
          closure_outcome: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision: string | null
          decision_motivation: string | null
          id: string
          incident_id: string
          party: string
          reason: string
        }
        Insert: {
          author_id?: string | null
          closure_id: string
          closure_outcome: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision?: string | null
          decision_motivation?: string | null
          id?: string
          incident_id: string
          party: string
          reason: string
        }
        Update: {
          author_id?: string | null
          closure_id?: string
          closure_outcome?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision?: string | null
          decision_motivation?: string | null
          id?: string
          incident_id?: string
          party?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_reexaminations_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_reexaminations_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_reexaminations_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_responses: {
        Row: {
          author_id: string | null
          decision: string
          id: string
          party: string
          proposal_id: string
          responded_at: string
        }
        Insert: {
          author_id?: string | null
          decision: string
          id?: string
          party: string
          proposal_id: string
          responded_at?: string
        }
        Update: {
          author_id?: string | null
          decision?: string
          id?: string
          party?: string
          proposal_id?: string
          responded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_responses_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_responses_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "mission_interruption_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_interruption_versions: {
        Row: {
          author_id: string | null
          cause: string
          created_at: string
          declared_at: string
          id: string
          incident_id: string
          party: string
          reason: string
          work_done: string
        }
        Insert: {
          author_id?: string | null
          cause: string
          created_at?: string
          declared_at: string
          id?: string
          incident_id: string
          party: string
          reason: string
          work_done: string
        }
        Update: {
          author_id?: string | null
          cause?: string
          created_at?: string
          declared_at?: string
          id?: string
          incident_id?: string
          party?: string
          reason?: string
          work_done?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_interruption_versions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_interruption_versions_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "mission_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      missions: {
        Row: {
          actual_end_time: string | null
          actual_start_time: string | null
          application_id: string | null
          arrival_distance_meters: number | null
          arrival_latitude: number | null
          arrival_longitude: number | null
          arrival_validated: boolean | null
          break_minutes: number | null
          cancellation_penalty_applied: boolean | null
          cancellation_reason: string | null
          cancelled_by: string | null
          candidate_id: string
          candidate_notes: string | null
          candidate_validation_code: string | null
          company_notes: string | null
          company_validation_code: string | null
          contract_type: string
          created_at: string | null
          departure_validated: boolean | null
          id: string
          job_id: string
          payment_first_tranche_at: string | null
          payment_second_tranche_at: string | null
          payment_status: string
          platform_fee: number
          scheduled_date: string
          scheduled_end_time: string
          scheduled_start_time: string
          status: Database["public"]["Enums"]["mission_status"] | null
          updated_at: string | null
          validated_at: string | null
          validation_code_attempts: number | null
        }
        Insert: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          application_id?: string | null
          arrival_distance_meters?: number | null
          arrival_latitude?: number | null
          arrival_longitude?: number | null
          arrival_validated?: boolean | null
          break_minutes?: number | null
          cancellation_penalty_applied?: boolean | null
          cancellation_reason?: string | null
          cancelled_by?: string | null
          candidate_id: string
          candidate_notes?: string | null
          candidate_validation_code?: string | null
          company_notes?: string | null
          company_validation_code?: string | null
          contract_type?: string
          created_at?: string | null
          departure_validated?: boolean | null
          id?: string
          job_id: string
          payment_first_tranche_at?: string | null
          payment_second_tranche_at?: string | null
          payment_status?: string
          platform_fee?: number
          scheduled_date: string
          scheduled_end_time: string
          scheduled_start_time: string
          status?: Database["public"]["Enums"]["mission_status"] | null
          updated_at?: string | null
          validated_at?: string | null
          validation_code_attempts?: number | null
        }
        Update: {
          actual_end_time?: string | null
          actual_start_time?: string | null
          application_id?: string | null
          arrival_distance_meters?: number | null
          arrival_latitude?: number | null
          arrival_longitude?: number | null
          arrival_validated?: boolean | null
          break_minutes?: number | null
          cancellation_penalty_applied?: boolean | null
          cancellation_reason?: string | null
          cancelled_by?: string | null
          candidate_id?: string
          candidate_notes?: string | null
          candidate_validation_code?: string | null
          company_notes?: string | null
          company_validation_code?: string | null
          contract_type?: string
          created_at?: string | null
          departure_validated?: boolean | null
          id?: string
          job_id?: string
          payment_first_tranche_at?: string | null
          payment_second_tranche_at?: string | null
          payment_status?: string
          platform_fee?: number
          scheduled_date?: string
          scheduled_end_time?: string
          scheduled_start_time?: string
          status?: Database["public"]["Enums"]["mission_status"] | null
          updated_at?: string | null
          validated_at?: string | null
          validation_code_attempts?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "missions_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "missions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "missions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string | null
          data: Json | null
          id: string
          is_read: boolean | null
          notification_type: Database["public"]["Enums"]["notification_type"]
          read_at: string | null
          sent_email: boolean | null
          sent_push: boolean | null
          sent_sms: boolean | null
          title: string
          user_id: string
        }
        Insert: {
          body: string
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          notification_type: Database["public"]["Enums"]["notification_type"]
          read_at?: string | null
          sent_email?: boolean | null
          sent_push?: boolean | null
          sent_sms?: boolean | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          notification_type?: Database["public"]["Enums"]["notification_type"]
          read_at?: string | null
          sent_email?: boolean | null
          sent_push?: boolean | null
          sent_sms?: boolean | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      otp_codes: {
        Row: {
          attempts: number | null
          code: string
          created_at: string | null
          expires_at: string
          id: string
          phone: string
          verified: boolean | null
        }
        Insert: {
          attempts?: number | null
          code: string
          created_at?: string | null
          expires_at: string
          id?: string
          phone: string
          verified?: boolean | null
        }
        Update: {
          attempts?: number | null
          code?: string
          created_at?: string | null
          expires_at?: string
          id?: string
          phone?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          bonus_amount: number | null
          candidate_id: string
          company_id: string
          created_at: string | null
          currency: string | null
          deduction_amount: number | null
          deduction_reason: string | null
          gross_amount: number
          hourly_rate: number
          hours_worked: number
          id: string
          mission_id: string
          net_amount: number
          notes: string | null
          overtime_hours: number | null
          overtime_rate: number | null
          platform_fee: number | null
          processed_at: string | null
          processed_by: string | null
          reference_number: string | null
          status: Database["public"]["Enums"]["payment_status"] | null
          updated_at: string | null
        }
        Insert: {
          bonus_amount?: number | null
          candidate_id: string
          company_id: string
          created_at?: string | null
          currency?: string | null
          deduction_amount?: number | null
          deduction_reason?: string | null
          gross_amount: number
          hourly_rate: number
          hours_worked: number
          id?: string
          mission_id: string
          net_amount: number
          notes?: string | null
          overtime_hours?: number | null
          overtime_rate?: number | null
          platform_fee?: number | null
          processed_at?: string | null
          processed_by?: string | null
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          updated_at?: string | null
        }
        Update: {
          bonus_amount?: number | null
          candidate_id?: string
          company_id?: string
          created_at?: string | null
          currency?: string | null
          deduction_amount?: number | null
          deduction_reason?: string | null
          gross_amount?: number
          hourly_rate?: number
          hours_worked?: number
          id?: string
          mission_id?: string
          net_amount?: number
          notes?: string | null
          overtime_hours?: number | null
          overtime_rate?: number | null
          platform_fee?: number | null
          processed_at?: string | null
          processed_by?: string | null
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_processed_by_fkey"
            columns: ["processed_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_update_requests: {
        Row: {
          candidate_id: string
          completed_at: string | null
          created_at: string
          fields: string[]
          id: string
          reason: string | null
          requested_by: string | null
          status: string
          updated_at: string
        }
        Insert: {
          candidate_id: string
          completed_at?: string | null
          created_at?: string
          fields?: string[]
          id?: string
          reason?: string | null
          requested_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          completed_at?: string | null
          created_at?: string
          fields?: string[]
          id?: string
          reason?: string | null
          requested_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_update_requests_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_update_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_cycle_days: {
        Row: {
          created_at: string
          cycle_id: string
          day_date: string
          end_time: string
          ends_at: string
          job_day_id: string | null
          planned_minutes: number
          source_mission_day_id: string
          start_time: string
          starts_at: string
        }
        Insert: {
          created_at?: string
          cycle_id: string
          day_date: string
          end_time: string
          ends_at: string
          job_day_id?: string | null
          planned_minutes: number
          source_mission_day_id: string
          start_time: string
          starts_at: string
        }
        Update: {
          created_at?: string
          cycle_id?: string
          day_date?: string
          end_time?: string
          ends_at?: string
          job_day_id?: string | null
          planned_minutes?: number
          source_mission_day_id?: string
          start_time?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_cycle_days_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_days_job_day_id_fkey"
            columns: ["job_day_id"]
            isOneToOne: false
            referencedRelation: "job_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_days_source_mission_day_id_fkey"
            columns: ["source_mission_day_id"]
            isOneToOne: false
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_cycle_events: {
        Row: {
          created_at: string
          cycle_id: string
          detail: Json
          id: string
          kind: string
        }
        Insert: {
          created_at?: string
          cycle_id: string
          detail?: Json
          id?: string
          kind: string
        }
        Update: {
          created_at?: string
          cycle_id?: string
          detail?: Json
          id?: string
          kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_cycle_events_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_cycle_notices: {
        Row: {
          created_at: string
          cycle_id: string
          email_intent: boolean
          kind: string
          user_id: string
        }
        Insert: {
          created_at?: string
          cycle_id: string
          email_intent?: boolean
          kind: string
          user_id: string
        }
        Update: {
          created_at?: string
          cycle_id?: string
          email_intent?: boolean
          kind?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_cycle_notices_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_notices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_cycle_sources: {
        Row: {
          application_id: string
          cancellation_id: string
          candidate_id: string
          created_at: string
          cycle_id: string
          mission_id: string
        }
        Insert: {
          application_id: string
          cancellation_id: string
          candidate_id: string
          created_at?: string
          cycle_id: string
          mission_id: string
        }
        Update: {
          application_id?: string
          cancellation_id?: string
          candidate_id?: string
          created_at?: string
          cycle_id?: string
          mission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_cycle_sources_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_sources_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_sources_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_sources_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycle_sources_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_cycles: {
        Row: {
          cancelled_at: string | null
          closes_at: string
          company_cancellation_id: string | null
          company_id: string
          contract_pay: number | null
          id: string
          job_day_id: string | null
          job_id: string
          kind: string
          minutes_replaced: number | null
          minutes_total: number | null
          opened_at: string
          parent_cycle_id: string | null
          pay_exact: number | null
          pay_rounding: string | null
          places_cancelled: number
          places_filled: number
          places_released: number
          source_application_id: string | null
          source_cancellation_id: string | null
          source_contract_id: string | null
          source_mission_id: string | null
          source_pay: number | null
          starts_at: string
        }
        Insert: {
          cancelled_at?: string | null
          closes_at: string
          company_cancellation_id?: string | null
          company_id: string
          contract_pay?: number | null
          id?: string
          job_day_id?: string | null
          job_id: string
          kind?: string
          minutes_replaced?: number | null
          minutes_total?: number | null
          opened_at?: string
          parent_cycle_id?: string | null
          pay_exact?: number | null
          pay_rounding?: string | null
          places_cancelled?: number
          places_filled?: number
          places_released?: number
          source_application_id?: string | null
          source_cancellation_id?: string | null
          source_contract_id?: string | null
          source_mission_id?: string | null
          source_pay?: number | null
          starts_at: string
        }
        Update: {
          cancelled_at?: string | null
          closes_at?: string
          company_cancellation_id?: string | null
          company_id?: string
          contract_pay?: number | null
          id?: string
          job_day_id?: string | null
          job_id?: string
          kind?: string
          minutes_replaced?: number | null
          minutes_total?: number | null
          opened_at?: string
          parent_cycle_id?: string | null
          pay_exact?: number | null
          pay_rounding?: string | null
          places_cancelled?: number
          places_filled?: number
          places_released?: number
          source_application_id?: string | null
          source_cancellation_id?: string | null
          source_contract_id?: string | null
          source_mission_id?: string | null
          source_pay?: number | null
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_cycles_company_cancellation_id_fkey"
            columns: ["company_cancellation_id"]
            isOneToOne: false
            referencedRelation: "company_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_public_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_job_day_id_fkey"
            columns: ["job_day_id"]
            isOneToOne: false
            referencedRelation: "job_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_parent_cycle_id_fkey"
            columns: ["parent_cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_source_application_id_fkey"
            columns: ["source_application_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_source_cancellation_id_fkey"
            columns: ["source_cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_source_contract_id_fkey"
            columns: ["source_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_cycles_source_mission_id_fkey"
            columns: ["source_mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_email_outbox: {
        Row: {
          accepted_at: string | null
          attempts: number
          complained_at: string | null
          created_at: string
          cycle_id: string
          delivered_at: string | null
          finalized_at: string | null
          first_attempt_at: string | null
          id: string
          in_flight: boolean
          kind: string
          last_attempt_at: string | null
          lease_token: string | null
          lease_until: string | null
          next_attempt_at: string
          payload_digest: string | null
          provider_event_at: string | null
          provider_message_id: string | null
          render: Json | null
          status: string
          status_code: string | null
          uncertain_since: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          accepted_at?: string | null
          attempts?: number
          complained_at?: string | null
          created_at?: string
          cycle_id: string
          delivered_at?: string | null
          finalized_at?: string | null
          first_attempt_at?: string | null
          id?: string
          in_flight?: boolean
          kind?: string
          last_attempt_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          payload_digest?: string | null
          provider_event_at?: string | null
          provider_message_id?: string | null
          render?: Json | null
          status?: string
          status_code?: string | null
          uncertain_since?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          attempts?: number
          complained_at?: string | null
          created_at?: string
          cycle_id?: string
          delivered_at?: string | null
          finalized_at?: string | null
          first_attempt_at?: string | null
          id?: string
          in_flight?: boolean
          kind?: string
          last_attempt_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          payload_digest?: string | null
          provider_event_at?: string | null
          provider_message_id?: string | null
          render?: Json | null
          status?: string
          status_code?: string | null
          uncertain_since?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_email_outbox_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_email_outbox_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_email_preference_events: {
        Row: {
          consent_version: string | null
          created_at: string
          enabled: boolean
          id: string
          user_id: string
        }
        Insert: {
          consent_version?: string | null
          created_at?: string
          enabled: boolean
          id?: string
          user_id: string
        }
        Update: {
          consent_version?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_email_preference_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_email_preferences: {
        Row: {
          consent_version: string | null
          disabled_at: string | null
          enabled: boolean
          enabled_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          consent_version?: string | null
          disabled_at?: string | null
          enabled?: boolean
          enabled_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          consent_version?: string | null
          disabled_at?: string | null
          enabled?: boolean
          enabled_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_email_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_email_provider_events: {
        Row: {
          effect: string
          event_id: string
          event_type: string
          occurred_at: string
          outbox_id: string | null
          received_at: string
        }
        Insert: {
          effect?: string
          event_id: string
          event_type: string
          occurred_at: string
          outbox_id?: string | null
          received_at?: string
        }
        Update: {
          effect?: string
          event_id?: string
          event_type?: string
          occurred_at?: string
          outbox_id?: string | null
          received_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "replacement_email_provider_events_outbox_id_fkey"
            columns: ["outbox_id"]
            isOneToOne: false
            referencedRelation: "replacement_email_outbox"
            referencedColumns: ["id"]
          },
        ]
      }
      replacement_open_refusals: {
        Row: {
          cancellation_id: string
          company_id: string
          created_at: string
          detail: Json
          job_id: string
          mission_id: string
          parent_cycle_id: string | null
          reason: string
          source_contract_id: string | null
        }
        Insert: {
          cancellation_id: string
          company_id: string
          created_at?: string
          detail: Json
          job_id: string
          mission_id: string
          parent_cycle_id?: string | null
          reason: string
          source_contract_id?: string | null
        }
        Update: {
          cancellation_id?: string
          company_id?: string
          created_at?: string
          detail?: Json
          job_id?: string
          mission_id?: string
          parent_cycle_id?: string | null
          reason?: string
          source_contract_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "replacement_open_refusals_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_open_refusals_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_open_refusals_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_open_refusals_parent_cycle_id_fkey"
            columns: ["parent_cycle_id"]
            isOneToOne: false
            referencedRelation: "replacement_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replacement_open_refusals_source_contract_id_fkey"
            columns: ["source_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      reputation_changes: {
        Row: {
          acknowledged_at: string | null
          cause: string
          created_at: string
          details: Json
          direction: string
          from_stars: number
          id: string
          notification_id: string | null
          subject_id: string
          subject_type: string
          to_stars: number
          user_id: string
        }
        Insert: {
          acknowledged_at?: string | null
          cause: string
          created_at?: string
          details?: Json
          direction: string
          from_stars: number
          id?: string
          notification_id?: string | null
          subject_id: string
          subject_type: string
          to_stars: number
          user_id: string
        }
        Update: {
          acknowledged_at?: string | null
          cause?: string
          created_at?: string
          details?: Json
          direction?: string
          from_stars?: number
          id?: string
          notification_id?: string | null
          subject_id?: string
          subject_type?: string
          to_stars?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reputation_changes_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_changes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      reputation_incidents: {
        Row: {
          cancellation_id: string | null
          created_at: string
          decided_by: string | null
          id: string
          job_id: string | null
          kind: string
          mission_id: string | null
          occurred_at: string
          scheduled_start_at: string
          source: string
          subject_id: string
          subject_type: string
          void_reason: string | null
          voided_at: string | null
          voided_by: string | null
        }
        Insert: {
          cancellation_id?: string | null
          created_at?: string
          decided_by?: string | null
          id?: string
          job_id?: string | null
          kind: string
          mission_id?: string | null
          occurred_at: string
          scheduled_start_at: string
          source: string
          subject_id: string
          subject_type: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          cancellation_id?: string | null
          created_at?: string
          decided_by?: string | null
          id?: string
          job_id?: string | null
          kind?: string
          mission_id?: string | null
          occurred_at?: string
          scheduled_start_at?: string
          source?: string
          subject_id?: string
          subject_type?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reputation_incidents_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "candidate_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_incidents_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_incidents_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_incidents_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_incidents_voided_by_fkey"
            columns: ["voided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      reputation_scores: {
        Row: {
          breach_count: number
          computed_at: string
          confirmed_count: number
          experience_stars: number
          experience_units: number
          next_expiry_at: string | null
          profile_pct: number
          profile_stars: number
          review_stars: number
          review_units: number
          skill_count: number | null
          skill_stars: number | null
          stars: number
          subject_id: string
          subject_type: string
          user_id: string
        }
        Insert: {
          breach_count?: number
          computed_at?: string
          confirmed_count?: number
          experience_stars?: number
          experience_units?: number
          next_expiry_at?: string | null
          profile_pct?: number
          profile_stars?: number
          review_stars?: number
          review_units?: number
          skill_count?: number | null
          skill_stars?: number | null
          stars?: number
          subject_id: string
          subject_type: string
          user_id: string
        }
        Update: {
          breach_count?: number
          computed_at?: string
          confirmed_count?: number
          experience_stars?: number
          experience_units?: number
          next_expiry_at?: string | null
          profile_pct?: number
          profile_stars?: number
          review_stars?: number
          review_units?: number
          skill_count?: number | null
          skill_stars?: number | null
          stars?: number
          subject_id?: string
          subject_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reputation_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          comment: string | null
          communication_rating: number | null
          created_at: string | null
          id: string
          is_public: boolean | null
          mission_id: string
          origin: string
          overall_rating: number
          professionalism_rating: number | null
          punctuality_rating: number | null
          reasons: string[]
          reviewed_id: string
          reviewed_type: string
          reviewer_id: string
          reviewer_type: string
          work_quality_rating: number | null
        }
        Insert: {
          comment?: string | null
          communication_rating?: number | null
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          mission_id: string
          origin?: string
          overall_rating: number
          professionalism_rating?: number | null
          punctuality_rating?: number | null
          reasons?: string[]
          reviewed_id: string
          reviewed_type: string
          reviewer_id: string
          reviewer_type: string
          work_quality_rating?: number | null
        }
        Update: {
          comment?: string | null
          communication_rating?: number | null
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          mission_id?: string
          origin?: string
          overall_rating?: number
          professionalism_rating?: number | null
          punctuality_rating?: number | null
          reasons?: string[]
          reviewed_id?: string
          reviewed_type?: string
          reviewer_id?: string
          reviewer_type?: string
          work_quality_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      sms_send_log: {
        Row: {
          id: number
          ip: string | null
          phone: string
          sent_at: string
          user_id: string | null
        }
        Insert: {
          id?: number
          ip?: string | null
          phone: string
          sent_at?: string
          user_id?: string | null
        }
        Update: {
          id?: number
          ip?: string | null
          phone?: string
          sent_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          auto_renew: boolean
          created_at: string
          expires_at: string | null
          id: string
          is_trial: boolean
          plan: string
          price: number
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          auto_renew?: boolean
          created_at?: string
          expires_at?: string | null
          id?: string
          is_trial?: boolean
          plan: string
          price: number
          started_at: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_renew?: boolean
          created_at?: string
          expires_at?: string | null
          id?: string
          is_trial?: boolean
          plan?: string
          price?: number
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      support_cancellation_days: {
        Row: {
          cancellation_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          starts_at: string
        }
        Insert: {
          cancellation_id: string
          job_id: string
          mission_day_id: string
          mission_id: string
          starts_at: string
        }
        Update: {
          cancellation_id?: string
          job_id?: string
          mission_day_id?: string
          mission_id?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_cancellation_days_cancellation_id_fkey"
            columns: ["cancellation_id"]
            isOneToOne: false
            referencedRelation: "support_cancellations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellation_days_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellation_days_mission_day_id_fkey"
            columns: ["mission_day_id"]
            isOneToOne: true
            referencedRelation: "mission_days"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellation_days_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      support_cancellations: {
        Row: {
          candidate_id: string
          candidate_user_id: string
          created_at: string
          day_count: number
          decided_by: string | null
          decided_by_role: string
          engagement_request_id: string
          id: string
        }
        Insert: {
          candidate_id: string
          candidate_user_id: string
          created_at?: string
          day_count: number
          decided_by?: string | null
          decided_by_role: string
          engagement_request_id: string
          id?: string
        }
        Update: {
          candidate_id?: string
          candidate_user_id?: string
          created_at?: string
          day_count?: number
          decided_by?: string | null
          decided_by_role?: string
          engagement_request_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_cancellations_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellations_candidate_user_id_fkey"
            columns: ["candidate_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellations_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_cancellations_engagement_request_id_fkey"
            columns: ["engagement_request_id"]
            isOneToOne: true
            referencedRelation: "engagement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string | null
          description: string | null
          id: string
          reference_id: string | null
          reference_type: string | null
          transaction_type: string
          wallet_id: string
        }
        Insert: {
          amount: number
          balance_after: number
          created_at?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          reference_type?: string | null
          transaction_type: string
          wallet_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          reference_type?: string | null
          transaction_type?: string
          wallet_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          ban_expires_at: string | null
          ban_reason: string | null
          created_at: string | null
          device_fingerprint: string | null
          email: string | null
          id: string
          is_active: boolean | null
          is_verified: boolean | null
          locale: Database["public"]["Enums"]["locale_type"] | null
          no_show_count: number | null
          phone: string | null
          phone_verified: boolean | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
        }
        Insert: {
          ban_expires_at?: string | null
          ban_reason?: string | null
          created_at?: string | null
          device_fingerprint?: string | null
          email?: string | null
          id: string
          is_active?: boolean | null
          is_verified?: boolean | null
          locale?: Database["public"]["Enums"]["locale_type"] | null
          no_show_count?: number | null
          phone?: string | null
          phone_verified?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
        }
        Update: {
          ban_expires_at?: string | null
          ban_reason?: string | null
          created_at?: string | null
          device_fingerprint?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          is_verified?: boolean | null
          locale?: Database["public"]["Enums"]["locale_type"] | null
          no_show_count?: number | null
          phone?: string | null
          phone_verified?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      company_public_profiles: {
        Row: {
          city: string | null
          company_name: string | null
          description: string | null
          id: string | null
          logo_url: string | null
          reputation_stars: number | null
          sector: string | null
        }
        Insert: {
          city?: string | null
          company_name?: string | null
          description?: string | null
          id?: string | null
          logo_url?: string | null
          reputation_stars?: never
          sector?: string | null
        }
        Update: {
          city?: string | null
          company_name?: string | null
          description?: string | null
          id?: string | null
          logo_url?: string | null
          reputation_stars?: never
          sector?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      absence_finding_check: {
        Args: { p_finding: string; p_outcome: string }
        Returns: undefined
      }
      absence_finding_event: {
        Args: {
          p_actor: string
          p_data?: Json
          p_finding: string
          p_kind: string
          p_role: string
        }
        Returns: undefined
      }
      absence_finding_json: {
        Args: {
          f: Database["public"]["Tables"]["absence_findings"]["Row"]
          p_viewer: string
        }
        Returns: Json
      }
      absence_finding_notify: {
        Args: {
          p_body_en: string
          p_body_fr: string
          p_data: Json
          p_title_en: string
          p_title_fr: string
          p_user: string
        }
        Returns: {
          created_at: string
          id: string
        }[]
      }
      absence_finding_touch: {
        Args: {
          p_actor: string
          p_data?: Json
          p_finding: string
          p_kind: string
          p_role?: string
        }
        Returns: undefined
      }
      absence_realization_state: {
        Args: { p_incident_id: string }
        Returns: {
          outcome: string
          state: string
        }[]
      }
      account_suspension_is_active: {
        Args: {
          p_at: string
          p_ends_at: string
          p_lifted_at: string
          p_starts_at: string
        }
        Returns: boolean
      }
      account_suspension_sweep: { Args: { p_at?: string }; Returns: number }
      acknowledge_reputation_changes: {
        Args: { p_ids: string[] }
        Returns: string[]
      }
      add_mission_incident_statement: {
        Args: { p_incident_id: string; p_statement: string }
        Returns: {
          already_recorded: boolean
          statement_id: string
          status: string
        }[]
      }
      admin_absence_findings: {
        Args: { p_incident_id?: string }
        Returns: Json
      }
      admin_account_suspensions: { Args: { p_user_id: string }; Returns: Json }
      admin_account_suspensions_json: {
        Args: { p_user_id: string }
        Returns: Json
      }
      admin_add_absence_finding_note: {
        Args: { p_finding_id: string; p_note: string }
        Returns: {
          finding_id: string
        }[]
      }
      admin_add_incident_note: {
        Args: { p_body: string; p_incident_id: string }
        Returns: string
      }
      admin_candidate_cancellation: { Args: { p_id: string }; Returns: Json }
      admin_candidate_cancellations: {
        Args: { p_status?: string }
        Returns: Json
      }
      admin_candidate_premium: { Args: { p_user_id: string }; Returns: Json }
      admin_case_evidence_path: {
        Args: { p_evidence_id: string }
        Returns: string
      }
      admin_close_interruption: {
        Args: { p_incident_id: string; p_motivation: string; p_outcome: string }
        Returns: Json
      }
      admin_company_cancellations: {
        Args: { p_job_id?: string }
        Returns: Json
      }
      admin_company_premium: { Args: { p_company_id: string }; Returns: Json }
      admin_confirm_mission_day: {
        Args: { p_contact_id: string; p_incident_id: string; p_reason: string }
        Returns: {
          already_confirmed: boolean
          completed_at: string
          completed_via: string
          confirmation_id: string
          incident_id: string
          mission_completed: boolean
          mission_day_id: string
          result: string
        }[]
      }
      admin_decide_absence_finding_review: {
        Args: { p_finding_id: string; p_note: string; p_outcome: string }
        Returns: {
          already_decided: boolean
          finding_id: string
          review_outcome: string
          status: string
        }[]
      }
      admin_decide_cancellation_review: {
        Args: { p_id: string; p_note: string; p_outcome: string }
        Returns: {
          already_decided: boolean
          cancellation_id: string
          review_outcome: string
          sanction_voided: boolean
        }[]
      }
      admin_decide_candidate_cancellation: {
        Args: { p_decision: string; p_id: string; p_note: string }
        Returns: {
          already_decided: boolean
          cancellation_id: string
          sanctioned: boolean
          status: string
        }[]
      }
      admin_decide_engagement_request: {
        Args: {
          p_day_ids: string[]
          p_decision: string
          p_id: string
          p_note: string
        }
        Returns: {
          already_decided: boolean
          cancellation_id: string
          engagement_request_id: string
          status: string
        }[]
      }
      admin_decide_incident_appeal: {
        Args: {
          p_amicable_attempt?: string
          p_appeal_id: string
          p_contradictions: string
          p_elements_verified: string
          p_facts_retained: string
          p_justification: string
          p_new_outcome: string
          p_orientation?: string
          p_result: string
        }
        Returns: {
          completed_via: string
          decision_id: string
          mission_completed: boolean
          outcome: string
          result: string
        }[]
      }
      admin_decide_interruption_reexamination: {
        Args: {
          p_decision: string
          p_motivation: string
          p_reexamination_id: string
        }
        Returns: Json
      }
      admin_decide_mission_incident: {
        Args: { p_incident_id: string; p_note: string; p_outcome: string }
        Returns: {
          already_decided: boolean
          incident_id: string
          outcome: string
        }[]
      }
      admin_edit_candidate_identity: {
        Args: {
          p_date_of_birth: string
          p_first_name: string
          p_last_name: string
          p_user_id: string
        }
        Returns: undefined
      }
      admin_engagement_requests: { Args: { p_status?: string }; Returns: Json }
      admin_extend_incident_deadlines: {
        Args: { p_hours: number; p_incident_id: string; p_reason: string }
        Returns: {
          escalation_at: string
          extension_hours: number
          incident_id: string
          reminder_at: string
        }[]
      }
      admin_extend_interruption_review: {
        Args: { p_ends_at: string; p_incident_id: string; p_reason: string }
        Returns: Json
      }
      admin_finalize_interruption: {
        Args: { p_incident_id: string; p_motivation: string; p_version: number }
        Returns: Json
      }
      admin_incident_evidence_path: {
        Args: { p_evidence_id: string }
        Returns: string
      }
      admin_lift_suspension: {
        Args: {
          p_from_contest?: boolean
          p_reason: string
          p_suspension_id: string
        }
        Returns: {
          account_active: boolean
          already_lifted: boolean
          suspension_id: string
        }[]
      }
      admin_maintain_suspension: {
        Args: { p_note: string; p_suspension_id: string }
        Returns: {
          already_decided: boolean
          suspension_id: string
        }[]
      }
      admin_manage_candidate_premium: {
        Args: {
          p_ends_at: string
          p_expected_until: string
          p_operation: string
          p_reason: string
          p_request_id: string
          p_user_id: string
        }
        Returns: {
          already_applied: boolean
          grant_id: string
          operation: string
          plan: string
          premium_started_at: string
          premium_until: string
        }[]
      }
      admin_manage_company_premium: {
        Args: {
          p_company_id: string
          p_ends_at: string
          p_expected_until: string
          p_operation: string
          p_reason: string
          p_request_id: string
        }
        Returns: {
          already_applied: boolean
          grant_id: string
          operation: string
          plan: string
          premium_started_at: string
          premium_until: string
        }[]
      }
      admin_mission_incident: { Args: { p_incident_id: string }; Returns: Json }
      admin_mission_incident_base: {
        Args: { p_incident_id: string }
        Returns: Json
      }
      admin_mission_incidents: {
        Args: { p_status?: string }
        Returns: {
          appeal_status: string
          candidate_name: string
          company_name: string
          created_at: string
          day_date: string
          escalated: boolean
          evidence_count: number
          incident_id: string
          interruption_due_at: string
          interruption_overdue: boolean
          interruption_stage: string
          job_title: string
          kind: string
          outcome: string
          pending_proposal: boolean
          reminder_sent: boolean
          reported_by_party: string
          situation: string
          statement_count: number
          status: string
        }[]
      }
      admin_mission_interruption: {
        Args: { p_incident_id: string }
        Returns: Json
      }
      admin_open_absence_finding: {
        Args: { p_incident_id: string }
        Returns: {
          already_open: boolean
          candidate_due_at: string
          finding_id: string
        }[]
      }
      admin_open_review_contest: {
        Args: { p_note: string; p_review_id: string }
        Returns: string
      }
      admin_propose_absence_finding: {
        Args: {
          p_expected_revision: number
          p_finding_id: string
          p_note: string
          p_outcome: string
        }
        Returns: {
          already_proposed: boolean
          finding_id: string
          revision: number
          status: string
        }[]
      }
      admin_propose_incident_decision: {
        Args: {
          p_amicable_attempt?: string
          p_conflict?: string
          p_contradictions: string
          p_elements_verified: string
          p_facts_retained: string
          p_incident_id: string
          p_justification: string
          p_orientation?: string
          p_outcome: string
        }
        Returns: {
          dossier_revision: number
          proposal_id: string
          result: string
        }[]
      }
      admin_propose_interruption_amount: {
        Args: {
          p_amount: number
          p_expected_version: number
          p_incident_id: string
          p_motivation: string
        }
        Returns: Json
      }
      admin_record_company_check: {
        Args: {
          p_check: string
          p_company_id: string
          p_decision: string
          p_reason: string
          p_reference: string
          p_seen_check: string
          p_seen_revision: number
          p_source: string
        }
        Returns: Json
      }
      admin_record_incident_contact: {
        Args: {
          p_channel: string
          p_channel_verified?: boolean
          p_entry_type: string
          p_incident_id: string
          p_note?: string
          p_occurred_at: string
          p_reference?: string
          p_result: string
        }
        Returns: {
          already_recorded: boolean
          contact_id: string
        }[]
      }
      admin_report_fraud: {
        Args: {
          p_cancellation_id: string
          p_reason: string
          p_subject_user_id: string
        }
        Returns: string
      }
      admin_reputation_review_impacts: {
        Args: { p_subject_id: string; p_subject_type: string }
        Returns: {
          admissible: boolean
          applied_delta: number
          balance_after: number
          nominal_delta: number
          review_id: string
        }[]
      }
      admin_request_incident_info: {
        Args: { p_incident_id: string; p_party: string; p_question: string }
        Returns: {
          already_requested: boolean
          request_id: string
        }[]
      }
      admin_resolve_review_contest: {
        Args: { p_note: string; p_outcome: string; p_review_id: string }
        Returns: {
          dispute_id: string
          outcome: string
          stars_after: number
          stars_before: number
        }[]
      }
      admin_review_company: {
        Args: {
          p_action: string
          p_company_id: string
          p_reason: string
          p_seen_revision: number
        }
        Returns: Json
      }
      admin_review_incident_proposal: {
        Args: {
          p_approve: boolean
          p_conflict?: string
          p_note: string
          p_proposal_id: string
        }
        Returns: {
          completed_via: string
          decision_id: string
          mission_completed: boolean
          mission_day_id: string
          outcome: string
          result: string
          review_deadline: string
        }[]
      }
      admin_set_incident_situation: {
        Args: { p_incident_id: string; p_situation: string }
        Returns: {
          incident_id: string
          revision: number
          situation: string
        }[]
      }
      admin_set_user_active: {
        Args: { p_active: boolean; p_user_id: string }
        Returns: undefined
      }
      admin_suspend_for_fraud: {
        Args: { p_ends_at: string; p_reason: string; p_report_id: string }
        Returns: string
      }
      admin_take_incident_appeal: {
        Args: { p_appeal_id: string; p_conflict?: string }
        Returns: {
          appeal_id: string
          assigned_to: string
          result: string
        }[]
      }
      admin_validate_absence_finding: {
        Args: {
          p_approve: boolean
          p_expected_revision: number
          p_finding_id: string
          p_note: string
        }
        Returns: {
          already_decided: boolean
          finding_id: string
          outcome: string
          status: string
        }[]
      }
      answer_absence_finding: {
        Args: { p_finding_id: string; p_statement: string }
        Returns: {
          finding_id: string
          revision: number
        }[]
      }
      answer_incident_info_request: {
        Args: { p_body: string; p_request_id: string }
        Returns: {
          already_answered: boolean
          request_id: string
          statement_id: string
        }[]
      }
      apply_momo_verification: {
        Args: {
          p_action: string
          p_profile_id: string
          p_reject_reason: string
        }
        Returns: undefined
      }
      apply_to_job: {
        Args: { p_job_id: string }
        Returns: {
          ai_score: number | null
          candidate_id: string
          contract_signed: boolean | null
          contract_signed_at: string | null
          contract_url: string | null
          created_at: string | null
          distance_km: number | null
          has_worked_here_before: boolean
          id: string
          interest_confirmed_at: string | null
          interest_origin: string | null
          is_direct_invite: boolean | null
          job_day_id: string | null
          job_id: string
          match_score: number | null
          previous_application_id: string | null
          previous_rating: number | null
          rejection_reason: string | null
          replacement_cycle_id: string | null
          selected_at: string | null
          selected_by: string | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "job_applications"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      apply_to_job_core: {
        Args: { p_day_ids: string[]; p_job_id: string }
        Returns: {
          ai_score: number | null
          candidate_id: string
          contract_signed: boolean | null
          contract_signed_at: string | null
          contract_url: string | null
          created_at: string | null
          distance_km: number | null
          has_worked_here_before: boolean
          id: string
          interest_confirmed_at: string | null
          interest_origin: string | null
          is_direct_invite: boolean | null
          job_day_id: string | null
          job_id: string
          match_score: number | null
          previous_application_id: string | null
          previous_rating: number | null
          rejection_reason: string | null
          replacement_cycle_id: string | null
          selected_at: string | null
          selected_by: string | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "job_applications"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      apply_to_job_days: {
        Args: { p_day_ids: string[]; p_job_id: string }
        Returns: {
          ai_score: number | null
          candidate_id: string
          contract_signed: boolean | null
          contract_signed_at: string | null
          contract_url: string | null
          created_at: string | null
          distance_km: number | null
          has_worked_here_before: boolean
          id: string
          interest_confirmed_at: string | null
          interest_origin: string | null
          is_direct_invite: boolean | null
          job_day_id: string | null
          job_id: string
          match_score: number | null
          previous_application_id: string | null
          previous_rating: number | null
          rejection_reason: string | null
          replacement_cycle_id: string | null
          selected_at: string | null
          selected_by: string | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "job_applications"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      cancellation_apply_sanction: {
        Args: {
          p_cancellation_id: string
          p_decided_by: string
          p_source: string
        }
        Returns: string
      }
      cancellation_json: {
        Args: {
          c: Database["public"]["Tables"]["candidate_cancellations"]["Row"]
          p_admin: boolean
        }
        Returns: Json
      }
      cancellation_review_deadline: {
        Args: {
          c: Database["public"]["Tables"]["candidate_cancellations"]["Row"]
        }
        Returns: string
      }
      candidate_action_tasks: { Args: never; Returns: Json }
      candidate_applied_to_job: { Args: { p_job_id: string }; Returns: boolean }
      candidate_cancellation_preview: {
        Args: { p_mission_id: string }
        Returns: {
          classification: string
          day_date: string
          deadline_at: string
          end_time: string
          mission_day_id: string
          mission_id: string
          reaction_until: string
          server_now: string
          start_time: string
          starts_at: string
        }[]
      }
      candidate_cni_state: {
        Args: {
          p: Database["public"]["Tables"]["candidate_profiles"]["Row"]
          p_at: string
        }
        Returns: string
      }
      candidate_cycle_reconcile: { Args: { p_user_id: string }; Returns: Json }
      candidate_document_blocker: {
        Args: {
          p_job_id: string
          p_profile: Database["public"]["Tables"]["candidate_profiles"]["Row"]
        }
        Returns: Json
      }
      candidate_effective_plan: {
        Args: { p_at: string; p_user_id: string }
        Returns: string
      }
      candidate_future_engagements: {
        Args: { p_at?: string; p_user_id: string }
        Returns: Json
      }
      candidate_premium_max_end: { Args: never; Returns: string }
      candidate_profile_completion_pct: {
        Args: {
          p: Database["public"]["Tables"]["candidate_profiles"]["Row"]
          p_skill_count: number
        }
        Returns: number
      }
      candidate_schedule_conflicts: {
        Args: { p_candidate_id: string; p_ranges: unknown[] }
        Returns: number[]
      }
      candidate_tasks: {
        Args: never
        Returns: {
          address: string
          candidate_reviewed: boolean
          candidate_signed: boolean
          city: string
          company_name: string
          completed_at: string
          contract_id: string
          days: Json
          job_title: string
          mission_id: string
          scheduled_end_at: string
          scheduled_start_at: string
          server_now: string
          start_available_at: string
          started_at: string
          status: Database["public"]["Enums"]["mission_status"]
        }[]
      }
      candidate_update_cni: {
        Args: {
          p_back_url: string
          p_cni_number: string
          p_expires_at: string
          p_front_url: string
          p_profile_id: string
          p_selfie_url: string
        }
        Returns: undefined
      }
      candidate_update_momo: {
        Args: { p_account_name: string; p_number: string; p_provider: string }
        Returns: undefined
      }
      check_email_send_quota: {
        Args: { p_email: string; p_ip: string }
        Returns: boolean
      }
      check_sms_send_quota: {
        Args: { p_ip: string; p_phone: string }
        Returns: boolean
      }
      classify_cancellation_day: {
        Args: { p_at: string; p_day_id: string }
        Returns: {
          cancellation_notice_hours: number
          candidate_plan: string
          classification: string
          deadline_at: string
          reaction_until: string
          terms_source: string
        }[]
      }
      cleanup_expired_otp: { Args: never; Returns: undefined }
      cleanup_unconfirmed_signups: { Args: never; Returns: number }
      close_job: {
        Args: { p_job_id: string; p_reason: string }
        Returns: {
          already_closed: boolean
          closed_at: string
          job_id: string
          notified_users: number
          status: Database["public"]["Enums"]["job_status"]
        }[]
      }
      company_cancellation_actor: {
        Args: { p_job_id: string }
        Returns: {
          company_id: string
          job_ids: string[]
          role: string
          user_id: string
        }[]
      }
      company_cancellation_classify: {
        Args: { p_at: string; p_day_id: string }
        Returns: {
          cancellation_notice_hours: number
          classification: string
          company_plan: string
          deadline_at: string
          terms_source: string
        }[]
      }
      company_cancellation_preview: {
        Args: { p_job_id: string }
        Returns: {
          application_id: string
          cancellation_notice_hours: number
          classification: string
          company_plan: string
          day_date: string
          deadline_at: string
          end_time: string
          first_name: string
          job_id: string
          last_initial: string
          mission_day_id: string
          mission_id: string
          server_now: string
          start_time: string
          starts_at: string
          state: string
          terms_source: string
        }[]
      }
      company_check_status: {
        Args: {
          p: Database["public"]["Tables"]["company_profiles"]["Row"]
          p_check: string
        }
        Returns: {
          decided_at: string
          decision_id: string
          reason: string
          status: string
        }[]
      }
      company_date_cancelled: {
        Args: { p_date: string; p_job_id: string }
        Returns: boolean
      }
      company_dossier_missing: {
        Args: { p: Database["public"]["Tables"]["company_profiles"]["Row"] }
        Returns: string[]
      }
      company_dossier_valid: {
        Args: { p_company_id: string }
        Returns: boolean
      }
      company_effective_plan: {
        Args: { p_expires_at: string; p_plan: string }
        Returns: string
      }
      company_job_applicants: {
        Args: { p_job_id: string }
        Returns: {
          application_id: string
          contract_id: string
          contract_to_sign: boolean
          created_at: string
          date_cancelled: boolean
          day_date: string
          day_ends_at: string
          day_starts_at: string
          distance_km: number
          first_name: string
          has_photo: boolean
          job_day_id: string
          last_initial: string
          match_score: number
          rejection_reason: string
          replacement_closes_at: string
          replacement_cycle_id: string
          reputation_stars: number
          skills: string[]
          status: Database["public"]["Enums"]["application_status"]
        }[]
      }
      company_job_cancellations: {
        Args: { p_job_id: string }
        Returns: {
          cancelled_at: string
          cancelled_by: string
          mission_day_id: string
          mission_id: string
        }[]
      }
      company_job_missions: {
        Args: { p_job_id: string }
        Returns: {
          application_id: string
          code_used: boolean
          company_reviewed: boolean
          completed_at: string
          completed_via: string
          completion_code: string
          day_count: number
          day_date: string
          mission_completed_at: string
          mission_day_id: string
          mission_id: string
          scheduled_end_at: string
          scheduled_start_at: string
          started_at: string
          status: Database["public"]["Enums"]["mission_status"]
        }[]
      }
      company_plan_maintenance: { Args: never; Returns: boolean }
      company_plan_requalify: {
        Args: {
          p_company_id: string
          p_decided_by?: string
          p_premium_until: string
          p_reason: string
          p_request_id: string
          p_target: string
        }
        Returns: {
          already_applied: boolean
          requalification_id: string
        }[]
      }
      company_plan_transition_apply: { Args: never; Returns: number }
      company_plan_transition_report: {
        Args: never
        Returns: {
          company_id: string
          legacy_expires_at: string
          legacy_plan: string
          premium_until: string
          ready: boolean
          requalification_id: string
          target_plan: string
        }[]
      }
      company_profile_completion_pct: {
        Args: { p: Database["public"]["Tables"]["company_profiles"]["Row"] }
        Returns: number
      }
      company_replacement_cycles: {
        Args: { p_job_id: string }
        Returns: {
          alerts_withheld: boolean
          closes_at: string
          confirmations: number
          contract_pay: number
          cycle_id: string
          day_date: string
          days: Json
          job_day_id: string
          kind: string
          places_filled: number
          places_open: number
          places_released: number
          server_now: string
          starts_at: string
          state: string
        }[]
      }
      company_verification_complete: {
        Args: { p_company_id: string }
        Returns: boolean
      }
      completion_counts: { Args: { p_source: string }; Returns: boolean }
      compute_reputation: {
        Args: { p_at?: string; p_subject_id: string; p_subject_type: string }
        Returns: {
          breach_count: number
          confirmed_count: number
          experience_stars: number
          experience_units: number
          next_expiry_at: string
          profile_pct: number
          profile_stars: number
          review_stars: number
          review_units: number
          skill_count: number
          skill_stars: number
          stars: number
        }[]
      }
      confirm_replacement_interest: {
        Args: { p_consent: boolean; p_cycle_id: string }
        Returns: {
          already_confirmed: boolean
          application_id: string
        }[]
      }
      consume_chat_quota: {
        Args: {
          p_ip?: string
          p_ip_per_hour: number
          p_user_id: string
          p_user_per_day: number
          p_user_per_hour: number
        }
        Returns: {
          allowed: boolean
          reason: string
          retry_after_seconds: number
        }[]
      }
      contest_account_suspension: {
        Args: { p_note: string; p_suspension_id: string }
        Returns: {
          already_contested: boolean
          contested_at: string
          suspension_id: string
        }[]
      }
      contract_day_minutes: {
        Args: { p_end: string; p_start: string }
        Returns: number
      }
      contract_expected_status: {
        Args: { p_candidate_signed_at: string; p_company_signed_at: string }
        Returns: Database["public"]["Enums"]["contract_status"]
      }
      contract_proposal_hash: {
        Args: {
          p_application_id: string
          p_candidate_id: string
          p_company_id: string
          p_job_id: string
          p_template: string
          p_terms: Json
        }
        Returns: string
      }
      contract_select_core: {
        Args: {
          p_application_id: string
          p_observed_ip: string
          p_terms_hash: string
          p_uid: string
        }
        Returns: {
          already_selected: boolean
          application_id: string
          contract_id: string
          mission_id: string
          status: Database["public"]["Enums"]["application_status"]
        }[]
      }
      contract_selection_preview: {
        Args: { p_application_id: string }
        Returns: {
          application_id: string
          candidate_name: string
          company_name: string
          contract_template: string
          job_day_id: string
          job_id: string
          terms: Json
          terms_hash: string
        }[]
      }
      contract_sign_core: {
        Args: {
          p_contract_id: string
          p_observed_ip: string
          p_terms_hash: string
          p_uid: string
        }
        Returns: {
          already_signed: boolean
          contract_id: string
          signed_party: string
        }[]
      }
      contract_terms_hash: {
        Args: { c: Database["public"]["Tables"]["contracts"]["Row"] }
        Returns: string
      }
      create_job: {
        Args: { p_job: Json }
        Returns: {
          address: string
          applications_close_at: string | null
          benefits: string[]
          break_duration_minutes: number
          category_id: string | null
          city: string
          closed_at: string | null
          company_id: string
          created_at: string | null
          currency: string
          description: string
          dress_code: string | null
          effective_hours: number | null
          end_date: string | null
          end_time: string
          estimated_hours: number | null
          expires_at: string | null
          first_published_at: string | null
          id: string
          is_recurring: boolean | null
          job_type: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold: string | null
          latitude: number | null
          legacy_publication: boolean
          location_map_url: string | null
          location_photo_url: string | null
          location_reference: string | null
          longitude: number | null
          min_experience_months: number | null
          mission_pay_per_candidate: number
          moderated_at: string | null
          moderation_by: string | null
          moderation_notes: string | null
          parent_job_id: string | null
          positions_available: number | null
          positions_filled: number | null
          provided_equipment: string[]
          publication_regime: string | null
          published_at: string | null
          quartier: string | null
          recurring_days: number[] | null
          rejection_reason: string | null
          required_candidates_count: number
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          schedule_format: string
          selection_deadline: string | null
          special_instructions: string | null
          start_date: string
          start_time: string
          status: Database["public"]["Enums"]["job_status"] | null
          template_id: string | null
          title: string
          updated_at: string | null
          urgency: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee: number | null
        }
        SetofOptions: {
          from: "*"
          to: "jobs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      current_contract_clauses: { Args: { p_template: string }; Returns: Json }
      delete_job: { Args: { p_job_id: string }; Returns: string }
      generate_mission_completion_code: {
        Args: { p_job_id: string }
        Returns: string
      }
      get_contract: {
        Args: { p_contract_id: string }
        Returns: {
          application_id: string
          can_sign: boolean
          candidate_name: string
          company_name: string
          contract_id: string
          contract_template: string
          created_at: string
          job_id: string
          mission_id: string
          needs_review: boolean
          terms: Json
          terms_hash: string
          viewer_party: string
          viewer_signed: boolean
        }[]
      }
      get_mission: {
        Args: { p_mission_id: string }
        Returns: {
          address: string
          application_id: string
          candidate_reviewed: boolean
          city: string
          company_id: string
          company_name: string
          company_reviewed: boolean
          completed_at: string
          contract_id: string
          contract_viewer_signed: boolean
          currency: string
          days: Json
          job_id: string
          job_title: string
          mission_id: string
          mission_pay_per_candidate: number
          schedule_format: string
          scheduled_date: string
          scheduled_end_at: string
          scheduled_end_time: string
          scheduled_start_at: string
          scheduled_start_time: string
          server_now: string
          start_available_at: string
          started_at: string
          status: Database["public"]["Enums"]["mission_status"]
          viewer_party: string
        }[]
      }
      has_verified_license_for: {
        Args: { p_candidate_id: string; p_skill_name: string }
        Returns: boolean
      }
      incident_agent_concerned: {
        Args: { p_incident_id: string; p_uid: string }
        Returns: boolean
      }
      incident_appeal_eligible_count: {
        Args: { p_appeal_id: string }
        Returns: number
      }
      incident_company_responded: {
        Args: { p_at?: string; p_incident_id: string }
        Returns: boolean
      }
      incident_confirm_day_exceptional: {
        Args: { p_day_id: string; p_mission_id: string }
        Returns: boolean
      }
      incident_conflict_gate: {
        Args: {
          p_conflict: string
          p_context: string
          p_incident_id: string
          p_uid: string
        }
        Returns: boolean
      }
      incident_deadline_base: {
        Args: { p_incident_id: string }
        Returns: string
      }
      incident_deadline_sweep: { Args: { p_at?: string }; Returns: number }
      incident_event: {
        Args: {
          p_actor: string
          p_data?: Json
          p_incident_id: string
          p_type: string
          p_visibility: string
        }
        Returns: undefined
      }
      incident_instruction_open: {
        Args: { p_incident_id: string }
        Returns: boolean
      }
      incident_notify: {
        Args: {
          p_body_en: string
          p_body_fr: string
          p_data: Json
          p_title_en: string
          p_title_fr: string
          p_user: string
        }
        Returns: undefined
      }
      incident_notify_decision: {
        Args: { p_decision_id: string; p_incident_id: string }
        Returns: undefined
      }
      incident_second_channel_done: {
        Args: { p_incident_id: string }
        Returns: boolean
      }
      interruption_agreement: {
        Args: { p_day_id: string }
        Returns: {
          amount: number
          id: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          motivation: string
          policy: Json
          proposed_at: string
          proposed_by: string | null
          proposed_by_role: string
          respond_by: string
          superseded_at: string | null
          version: number
        }
        SetofOptions: {
          from: "*"
          to: "mission_interruption_proposals"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      interruption_blocks_completion: {
        Args: { p_day_id: string }
        Returns: boolean
      }
      interruption_current_proposal: {
        Args: { p_incident_id: string }
        Returns: {
          amount: number
          id: string
          incident_id: string
          mission_day_id: string
          mission_id: string
          motivation: string
          policy: Json
          proposed_at: string
          proposed_by: string | null
          proposed_by_role: string
          respond_by: string
          superseded_at: string | null
          version: number
        }
        SetofOptions: {
          from: "*"
          to: "mission_interruption_proposals"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      interruption_deadline_open: {
        Args: { p_at: string; p_due: string }
        Returns: boolean
      }
      interruption_deadline_sweep: { Args: { p_at?: string }; Returns: number }
      interruption_fmt: {
        Args: { p_at: string; p_locale: string }
        Returns: string
      }
      interruption_json: {
        Args: {
          i: Database["public"]["Tables"]["mission_incidents"]["Row"]
          p_viewer: string
        }
        Returns: Json
      }
      interruption_lock: {
        Args: { p_incident_id: string }
        Returns: {
          candidate_id: string
          closed_at: string | null
          closed_reason: string | null
          company_id: string
          created_at: string
          deadline_extension_hours: number
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          interruption_cause: string | null
          interruption_declared_at: string | null
          job_id: string
          kind: string
          late_minutes: number | null
          mission_day_id: string
          mission_id: string
          outcome: string | null
          reported_by: string | null
          reported_by_party: string
          revision: number
          situation: string | null
          status: string
          updated_at: string
          work_done: string | null
        }
        SetofOptions: {
          from: "*"
          to: "mission_incidents"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      interruption_notify: {
        Args: {
          p_body_en: string
          p_body_fr: string
          p_due?: string
          p_incident_id: string
          p_kind: string
          p_ref: string
          p_role: string
          p_title_en: string
          p_title_fr: string
          p_user: string
        }
        Returns: boolean
      }
      interruption_notify_founders: {
        Args: {
          p_body_en: string
          p_body_fr: string
          p_due?: string
          p_incident_id: string
          p_kind: string
          p_ref: string
          p_title_en: string
          p_title_fr: string
        }
        Returns: number
      }
      interruption_notify_parties: {
        Args: {
          p_body_en: string
          p_body_fr: string
          p_due?: string
          p_incident_id: string
          p_kind: string
          p_ref: string
          p_title_en: string
          p_title_fr: string
        }
        Returns: undefined
      }
      interruption_proposal_status: {
        Args: {
          p: Database["public"]["Tables"]["mission_interruption_proposals"]["Row"]
          p_at: string
        }
        Returns: string
      }
      interruption_settlement_cap: {
        Args: { p_day_id: string }
        Returns: number
      }
      interruption_state: {
        Args: { p_at?: string; p_incident_id: string }
        Returns: Json
      }
      is_admin_user: { Args: { uid: string }; Returns: boolean }
      is_candidate_user: { Args: { uid: string }; Returns: boolean }
      is_company_user: { Args: { uid: string }; Returns: boolean }
      is_founder_admin_user: { Args: { uid: string }; Returns: boolean }
      is_ops_admin_user: { Args: { uid: string }; Returns: boolean }
      job_apply_content: {
        Args: {
          p_job: Database["public"]["Tables"]["jobs"]["Row"]
          p_payload: Json
        }
        Returns: {
          address: string
          applications_close_at: string | null
          benefits: string[]
          break_duration_minutes: number
          category_id: string | null
          city: string
          closed_at: string | null
          company_id: string
          created_at: string | null
          currency: string
          description: string
          dress_code: string | null
          effective_hours: number | null
          end_date: string | null
          end_time: string
          estimated_hours: number | null
          expires_at: string | null
          first_published_at: string | null
          id: string
          is_recurring: boolean | null
          job_type: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold: string | null
          latitude: number | null
          legacy_publication: boolean
          location_map_url: string | null
          location_photo_url: string | null
          location_reference: string | null
          longitude: number | null
          min_experience_months: number | null
          mission_pay_per_candidate: number
          moderated_at: string | null
          moderation_by: string | null
          moderation_notes: string | null
          parent_job_id: string | null
          positions_available: number | null
          positions_filled: number | null
          provided_equipment: string[]
          publication_regime: string | null
          published_at: string | null
          quartier: string | null
          recurring_days: number[] | null
          rejection_reason: string | null
          required_candidates_count: number
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          schedule_format: string
          selection_deadline: string | null
          special_instructions: string | null
          start_date: string
          start_time: string
          status: Database["public"]["Enums"]["job_status"] | null
          template_id: string | null
          title: string
          updated_at: string | null
          urgency: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee: number | null
        }
        SetofOptions: {
          from: "*"
          to: "jobs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      job_availability: { Args: { p_job_id: string }; Returns: string }
      job_days_for_candidate: {
        Args: { p_job_id: string }
        Returns: {
          applications_close_at: string
          date_cancelled: boolean
          day_date: string
          day_id: string
          end_time: string
          ends_at: string
          is_full: boolean
          mission_pay_per_candidate: number
          my_application_id: string
          my_application_status: Database["public"]["Enums"]["application_status"]
          recruitment_open: boolean
          schedule_compatible: boolean
          schedule_reason: string
          server_now: string
          start_time: string
          starts_at: string
        }[]
      }
      job_days_parse: {
        Args: { p_days: Json; p_format: string }
        Returns: {
          day_date: string
          end_time: string
          ends_at: string
          mission_pay_per_candidate: number
          positions_available: number
          start_time: string
          starts_at: string
        }[]
      }
      job_days_unpublishable: {
        Args: {
          p_at: string
          p_dates: string[]
          p_format: string
          p_starts: string[]
        }
        Returns: string[]
      }
      job_effective_days: {
        Args: { p_job_id: string }
        Returns: {
          applications_close_at: string
          day_date: string
          day_id: string
          end_time: string
          ends_at: string
          mission_pay_per_candidate: number
          positions_available: number
          positions_filled: number
          publication_regime: string
          start_time: string
          starts_at: string
        }[]
      }
      job_has_cancelled_date: { Args: { p_job_id: string }; Returns: boolean }
      job_has_commitments: { Args: { p_job_ids: string[] }; Returns: boolean }
      job_history_maintenance: { Args: never; Returns: boolean }
      job_offer_ids: {
        Args: { p_company_id: string; p_job_id: string }
        Returns: string[]
      }
      job_publication_regime: {
        Args: { p_at: string; p_start: string }
        Returns: string
      }
      job_recruitment_close: {
        Args: { p_regime: string; p_start: string }
        Returns: string
      }
      job_replacement_cycles: {
        Args: { p_job_id: string }
        Returns: {
          closes_at: string
          contract_pay: number
          cycle_id: string
          day_date: string
          days: Json
          ends_at: string
          job_day_id: string
          kind: string
          my_application_id: string
          my_blocker: string
          my_status: Database["public"]["Enums"]["application_status"]
          places_open: number
          server_now: string
          starts_at: string
          state: string
        }[]
      }
      job_start_instant: {
        Args: { p_date: string; p_time: string }
        Returns: string
      }
      job_was_published: { Args: { p_job_ids: string[] }; Returns: boolean }
      license_categories_for: {
        Args: { p_required: string }
        Returns: string[]
      }
      listing_open: {
        Args: { j: Database["public"]["Tables"]["jobs"]["Row"] }
        Returns: boolean
      }
      lock_candidate_engagements: {
        Args: { p_candidate_id: string }
        Returns: undefined
      }
      mark_interruption_viewed: {
        Args: { p_incident_id: string }
        Returns: number
      }
      mark_legacy_commitment_terms: { Args: never; Returns: number }
      mission_acquired_amount: { Args: { p_mission_id: string }; Returns: Json }
      mission_close_if_interrupted: {
        Args: { p_mission_id: string }
        Returns: boolean
      }
      mission_day_cancelled_at: { Args: { p_day_id: string }; Returns: string }
      mission_day_cancelled_by: { Args: { p_day_id: string }; Returns: string }
      mission_days_json: { Args: { p_mission_id: string }; Returns: Json }
      mission_incident_parties: {
        Args: { p_incident_id: string }
        Returns: string[]
      }
      mission_incident_party: {
        Args: { p_mission_id: string; p_uid: string }
        Returns: string
      }
      mission_incidents_for_party: {
        Args: { p_mission_id: string }
        Returns: {
          can_add_statement: boolean
          closed_reason: string
          created_at: string
          day_date: string
          day_starts_at: string
          decided_at: string
          decision_note: string
          decisions: Json
          evidence_counts: Json
          incident_id: string
          info_requests: Json
          kind: string
          late_minutes: number
          mission_day_id: string
          outcome: string
          reported_by_party: string
          resolution: string
          review: Json
          server_now: string
          statements: Json
          status: string
          timeline: Json
          viewer_party: string
        }[]
      }
      mission_interruptions_for_party: {
        Args: { p_mission_id: string }
        Returns: Json
      }
      mission_schedule_bounds: {
        Args: { p_date: string; p_end: string; p_start: string }
        Returns: {
          ends_at: string
          starts_at: string
        }[]
      }
      mission_work_confirmed: {
        Args: { p_mission_id: string }
        Returns: boolean
      }
      moderate_cni: {
        Args: {
          p_action: string
          p_expires_at: string
          p_profile_id: string
          p_reject_reason: string
        }
        Returns: undefined
      }
      moderate_job: {
        Args: {
          p_action: string
          p_job_id: string
          p_reason?: string
          p_seen_updated_at?: string
        }
        Returns: {
          address: string
          applications_close_at: string | null
          benefits: string[]
          break_duration_minutes: number
          category_id: string | null
          city: string
          closed_at: string | null
          company_id: string
          created_at: string | null
          currency: string
          description: string
          dress_code: string | null
          effective_hours: number | null
          end_date: string | null
          end_time: string
          estimated_hours: number | null
          expires_at: string | null
          first_published_at: string | null
          id: string
          is_recurring: boolean | null
          job_type: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold: string | null
          latitude: number | null
          legacy_publication: boolean
          location_map_url: string | null
          location_photo_url: string | null
          location_reference: string | null
          longitude: number | null
          min_experience_months: number | null
          mission_pay_per_candidate: number
          moderated_at: string | null
          moderation_by: string | null
          moderation_notes: string | null
          parent_job_id: string | null
          positions_available: number | null
          positions_filled: number | null
          provided_equipment: string[]
          publication_regime: string | null
          published_at: string | null
          quartier: string | null
          recurring_days: number[] | null
          rejection_reason: string | null
          required_candidates_count: number
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          schedule_format: string
          selection_deadline: string | null
          special_instructions: string | null
          start_date: string
          start_time: string
          status: Database["public"]["Enums"]["job_status"] | null
          template_id: string | null
          title: string
          updated_at: string | null
          urgency: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee: number | null
        }
        SetofOptions: {
          from: "*"
          to: "jobs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      my_absence_findings: { Args: { p_mission_id?: string }; Returns: Json }
      my_account_state: { Args: never; Returns: Json }
      my_account_suspensions: { Args: never; Returns: Json }
      my_candidate_cancellations: {
        Args: { p_mission_id?: string }
        Returns: Json
      }
      my_company_cancellations: { Args: { p_job_id: string }; Returns: Json }
      my_company_verification: { Args: never; Returns: Json }
      my_interruption_tasks: { Args: never; Returns: Json }
      my_job_removal_actions: {
        Args: never
        Returns: {
          action: string
          closed_at: string
          closure_reason: string
          job_id: string
        }[]
      }
      my_replacement_email_preference: {
        Args: never
        Returns: {
          consent_version: string
          email_confirmed: boolean
          enabled: boolean
          enabled_at: string
        }[]
      }
      my_reputation: { Args: never; Returns: Json }
      my_targeted_removals: { Args: { p_job_id: string }; Returns: Json }
      ordinary_dates_open: {
        Args: { j: Database["public"]["Tables"]["jobs"]["Row"] }
        Returns: boolean
      }
      partial_settlement_policy: { Args: never; Returns: Json }
      recompute_skill_verification_status: {
        Args: { p_skill_id: string }
        Returns: string
      }
      recompute_user_verification: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      record_absence_finding_evidence: {
        Args: {
          p_finding_id: string
          p_mime: string
          p_path: string
          p_size: number
          p_user_id: string
        }
        Returns: string
      }
      record_application_blocker: { Args: { p_job_id: string }; Returns: Json }
      record_cancellation_evidence: {
        Args: {
          p_cancellation_id: string
          p_mime: string
          p_path: string
          p_size: number
          p_user_id: string
        }
        Returns: string
      }
      record_fraud_evidence: {
        Args: {
          p_mime: string
          p_path: string
          p_report_id: string
          p_size: number
          p_user_id: string
        }
        Returns: string
      }
      record_incident_evidence: {
        Args: {
          p_incident_id: string
          p_mime: string
          p_path: string
          p_size: number
          p_user_id: string
        }
        Returns: string
      }
      recruitment_open: {
        Args: { j: Database["public"]["Tables"]["jobs"]["Row"] }
        Returns: boolean
      }
      refresh_account_active: {
        Args: { p_at?: string; p_user_id: string }
        Returns: boolean
      }
      refresh_reputation: {
        Args: {
          p_cause: string
          p_details?: Json
          p_silent?: boolean
          p_subject_id: string
          p_subject_type: string
        }
        Returns: number
      }
      replacement_alerts_pending: {
        Args: { p_cycle_id: string }
        Returns: boolean
      }
      replacement_alerts_resume: { Args: never; Returns: number }
      replacement_candidate_blocker: {
        Args: {
          p_candidate_id: string
          p_cycle: Database["public"]["Tables"]["replacement_cycles"]["Row"]
        }
        Returns: string
      }
      replacement_company_can_alert: {
        Args: { p_company_id: string }
        Returns: boolean
      }
      replacement_cycle_alert: { Args: { p_cycle_id: string }; Returns: number }
      replacement_cycle_days_json: {
        Args: { p_cycle_id: string }
        Returns: Json
      }
      replacement_cycle_lineage: {
        Args: { p_cycle_id: string }
        Returns: {
          cycle_id: string
          depth: number
        }[]
      }
      replacement_cycle_on_started_withdrawal: {
        Args: { p_cancellation_id: string; p_mission_id: string }
        Returns: string
      }
      replacement_cycle_on_withdrawal: {
        Args: { p_cancellation_id: string; p_mission_id: string }
        Returns: string
      }
      replacement_cycle_ranges: {
        Args: {
          p_cycle: Database["public"]["Tables"]["replacement_cycles"]["Row"]
        }
        Returns: unknown[]
      }
      replacement_cycle_remaining: {
        Args: {
          p_cycle: Database["public"]["Tables"]["replacement_cycles"]["Row"]
        }
        Returns: number
      }
      replacement_cycle_state: {
        Args: {
          p_at: string
          p_cycle: Database["public"]["Tables"]["replacement_cycles"]["Row"]
        }
        Returns: string
      }
      replacement_cycles_on_company_cancellation: {
        Args: { p_cancellation_id: string }
        Returns: number
      }
      replacement_day_occupancy: {
        Args: { p_date: string; p_job_id: string }
        Returns: number
      }
      replacement_email_address: {
        Args: { p_user_id: string }
        Returns: string
      }
      replacement_email_backoff: {
        Args: { p_attempts: number }
        Returns: string
      }
      replacement_email_blocker: {
        Args: {
          p_outbox: Database["public"]["Tables"]["replacement_email_outbox"]["Row"]
        }
        Returns: string
      }
      replacement_email_claim: {
        Args: { p_lease_seconds?: number; p_limit?: number }
        Returns: {
          attempt: number
          idempotency_key: string
          lease_token: string
          outbox_id: string
          render: Json
          to_email: string
        }[]
      }
      replacement_email_consent_version: { Args: never; Returns: string }
      replacement_email_finalize: {
        Args: { p_code: string; p_outbox_id: string; p_status: string }
        Returns: undefined
      }
      replacement_email_presend: {
        Args: {
          p_lease_token: string
          p_outbox_id: string
          p_payload_digest: string
        }
        Returns: string
      }
      replacement_email_provider_event: {
        Args: {
          p_event_id: string
          p_occurred_at: string
          p_outbox_id?: string
          p_provider_id?: string
          p_type: string
        }
        Returns: string
      }
      replacement_email_record: {
        Args: {
          p_code?: string
          p_lease_token: string
          p_outbox_id: string
          p_outcome: string
          p_provider_id?: string
          p_retry_after_seconds?: number
        }
        Returns: string
      }
      replacement_email_render: {
        Args: {
          p_outbox: Database["public"]["Tables"]["replacement_email_outbox"]["Row"]
        }
        Returns: Json
      }
      replacement_email_sweep: { Args: never; Returns: Json }
      replacement_email_wanted: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      replacement_open: {
        Args: { j: Database["public"]["Tables"]["jobs"]["Row"] }
        Returns: boolean
      }
      replacement_scope_matches: {
        Args: {
          p_cycle: Database["public"]["Tables"]["replacement_cycles"]["Row"]
          p_job_day_id: string
          p_job_id: string
        }
        Returns: boolean
      }
      report_mission_incident: {
        Args: {
          p_kind: string
          p_late_minutes?: number
          p_mission_day_id: string
          p_mission_id: string
          p_statement: string
        }
        Returns: {
          already_reported: boolean
          incident_id: string
          status: string
        }[]
      }
      report_mission_interruption: {
        Args: {
          p_cause: string
          p_declared_at: string
          p_mission_day_id: string
          p_mission_id: string
          p_reason: string
          p_work_done: string
        }
        Returns: {
          already_reported: boolean
          incident_id: string
          status: string
        }[]
      }
      reputation_company_next_close: {
        Args: { p_at?: string; p_company_id: string }
        Returns: string
      }
      reputation_company_offers: {
        Args: { p_at?: string; p_company_id: string }
        Returns: {
          offer_id: string
          realized_at: string
        }[]
      }
      reputation_document_valid: {
        Args: { p_at: string; p_expires_at: string; p_status: string }
        Returns: boolean
      }
      reputation_expiry_sweep: { Args: never; Returns: number }
      reputation_half_stars: {
        Args: { p_cap: number; p_units: number }
        Returns: number
      }
      reputation_profile_stars: { Args: { p_pct: number }; Returns: number }
      reputation_review_admissible: {
        Args: { p_review_id: string }
        Returns: boolean
      }
      reputation_review_delta: { Args: { p_rating: number }; Returns: number }
      reputation_review_units: {
        Args: { p_cap: number; p_reviewed_id: string; p_reviewed_type: string }
        Returns: number
      }
      reputation_stars_for: {
        Args: { p_subject_id: string; p_subject_type: string }
        Returns: number
      }
      reputation_stars_text: {
        Args: { p_locale: string; p_stars: number }
        Returns: string
      }
      request_absence_finding_review: {
        Args: { p_finding_id: string; p_note: string }
        Returns: {
          already_requested: boolean
          finding_id: string
          review_deadline: string
        }[]
      }
      request_cancellation_review: {
        Args: { p_cancellation_id: string; p_note: string }
        Returns: {
          already_requested: boolean
          cancellation_id: string
          review_requested_at: string
        }[]
      }
      request_candidate_cancellation: {
        Args: {
          p_day_ids: string[]
          p_evidence_choice: string
          p_reason_code: string
          p_reason_text: string
          p_request_id: string
        }
        Returns: {
          already_recorded: boolean
          cancellation_id: string
          day_count: number
          late_day_count: number
          status: string
        }[]
      }
      request_company_cancellation: {
        Args: {
          p_acknowledge_late: boolean
          p_day_ids: string[]
          p_job_id: string
          p_reason: string
          p_request_id: string
        }
        Returns: {
          already_recorded: boolean
          cancellation_id: string
          candidate_count: number
          created_at: string
          date_count: number
          day_count: number
          in_time_count: number
          late_count: number
          legacy_count: number
        }[]
      }
      request_incident_review: {
        Args: { p_incident_id: string; p_statement: string }
        Returns: {
          already_requested: boolean
          appeal_id: string
          review_deadline: string
          status: string
        }[]
      }
      request_interruption_finalization: {
        Args: { p_incident_id: string }
        Returns: Json
      }
      request_interruption_reexamination: {
        Args: { p_incident_id: string; p_reason: string }
        Returns: Json
      }
      request_support_cancellation: {
        Args: { p_day_ids: string[]; p_message: string; p_request_id: string }
        Returns: {
          already_recorded: boolean
          day_count: number
          engagement_request_id: string
          status: string
        }[]
      }
      request_targeted_removal: {
        Args: {
          p_day_ids: string[]
          p_job_id: string
          p_reason: string
          p_request_id: string
        }
        Returns: {
          already_recorded: boolean
          day_count: number
          engagement_request_id: string
          status: string
        }[]
      }
      request_targeted_removal_review: {
        Args: { p_original_id: string; p_reason: string; p_request_id: string }
        Returns: {
          already_recorded: boolean
          day_count: number
          engagement_request_id: string
          status: string
        }[]
      }
      respond_interruption_proposal: {
        Args: { p_decision: string; p_proposal_id: string; p_version: number }
        Returns: Json
      }
      review_reason_label: {
        Args: { p_code: string; p_locale: string }
        Returns: string
      }
      review_reasons_for: {
        Args: { p_reviewed_type: string }
        Returns: string[]
      }
      rt_candidate_user: { Args: { p_candidate_id: string }; Returns: string }
      rt_company_user: { Args: { p_company_id: string }; Returns: string }
      rt_job_company_user: { Args: { p_job_id: string }; Returns: string }
      rt_mission_parties: { Args: { p_mission_id: string }; Returns: string[] }
      rt_send: {
        Args: { p_domain: string; p_resource: string; p_topic: string }
        Returns: undefined
      }
      rt_session_is_active: { Args: never; Returns: boolean }
      rt_session_is_active_admin: { Args: never; Returns: boolean }
      rt_signal_admin: { Args: { p_domain: string }; Returns: undefined }
      rt_signal_public_jobs: { Args: { p_job_id: string }; Returns: undefined }
      rt_signal_users: {
        Args: { p_domain: string; p_resource: string; p_user_ids: string[] }
        Returns: undefined
      }
      selection_company_of: {
        Args: { p_uid: string }
        Returns: Record<string, unknown>
      }
      selection_prepare: {
        Args: { p_application_id: string; p_uid: string }
        Returns: Json
      }
      set_replacement_email_alerts: {
        Args: { p_consent_version: string; p_enabled: boolean }
        Returns: {
          changed: boolean
          enabled: boolean
          enabled_at: string
        }[]
      }
      sign_and_select: {
        Args: { p_application_id: string; p_terms_hash: string }
        Returns: {
          already_selected: boolean
          application_id: string
          contract_id: string
          mission_id: string
          status: Database["public"]["Enums"]["application_status"]
        }[]
      }
      sign_and_select_observed: {
        Args: {
          p_application_id: string
          p_observed_ip?: string
          p_terms_hash: string
          p_user_id: string
        }
        Returns: {
          already_selected: boolean
          application_id: string
          contract_id: string
          mission_id: string
          status: Database["public"]["Enums"]["application_status"]
        }[]
      }
      sign_contract: {
        Args: { p_contract_id: string; p_terms_hash: string }
        Returns: {
          already_signed: boolean
          contract_id: string
          signed_party: string
        }[]
      }
      sign_contract_observed: {
        Args: {
          p_contract_id: string
          p_observed_ip?: string
          p_terms_hash: string
          p_user_id: string
        }
        Returns: {
          already_signed: boolean
          contract_id: string
          signed_party: string
        }[]
      }
      skill_requires_license: {
        Args: { p_skill_name: string }
        Returns: string
      }
      start_mission: {
        Args: { p_mission_day_id?: string; p_mission_id: string }
        Returns: {
          already_started: boolean
          mission_day_id: string
          mission_id: string
          started_at: string
          status: Database["public"]["Enums"]["mission_status"]
        }[]
      }
      submit_absence_finding_element: {
        Args: { p_finding_id: string; p_text: string }
        Returns: {
          element_count: number
          finding_id: string
        }[]
      }
      submit_company_verification: { Args: never; Returns: Json }
      submit_completion_code: {
        Args: {
          p_code: string
          p_mission_day_id?: string
          p_mission_id: string
        }
        Returns: {
          already_completed: boolean
          completed_at: string
          locked_until: string
          mission_completed: boolean
          mission_day_id: string
          mission_id: string
          remaining_attempts: number
          result: string
        }[]
      }
      submit_mission_review: {
        Args: {
          p_comment?: string
          p_mission_id: string
          p_rating: number
          p_reasons?: string[]
        }
        Returns: {
          already_reviewed: boolean
          created_at: string
          overall_rating: number
          review_id: string
          reviewer_type: string
        }[]
      }
      support_cancellation_preview: { Args: never; Returns: Json }
      support_day_state: { Args: { p_day_id: string }; Returns: string }
      support_days_json: { Args: { p_request_id: string }; Returns: Json }
      suspension_covers_day: {
        Args: { p_starts_at: string; p_user_id: string }
        Returns: boolean
      }
      suspension_notify: {
        Args: { p_suspension_id: string }
        Returns: undefined
      }
      update_job: {
        Args: { p_job: Json; p_job_id: string }
        Returns: {
          address: string
          applications_close_at: string | null
          benefits: string[]
          break_duration_minutes: number
          category_id: string | null
          city: string
          closed_at: string | null
          company_id: string
          created_at: string | null
          currency: string
          description: string
          dress_code: string | null
          effective_hours: number | null
          end_date: string | null
          end_time: string
          estimated_hours: number | null
          expires_at: string | null
          first_published_at: string | null
          id: string
          is_recurring: boolean | null
          job_type: Database["public"]["Enums"]["job_type"] | null
          late_cancellation_threshold: string | null
          latitude: number | null
          legacy_publication: boolean
          location_map_url: string | null
          location_photo_url: string | null
          location_reference: string | null
          longitude: number | null
          min_experience_months: number | null
          mission_pay_per_candidate: number
          moderated_at: string | null
          moderation_by: string | null
          moderation_notes: string | null
          parent_job_id: string | null
          positions_available: number | null
          positions_filled: number | null
          provided_equipment: string[]
          publication_regime: string | null
          published_at: string | null
          quartier: string | null
          recurring_days: number[] | null
          rejection_reason: string | null
          required_candidates_count: number
          required_documents: string[] | null
          required_equipment: string[] | null
          required_skills: string[] | null
          schedule_format: string
          selection_deadline: string | null
          special_instructions: string | null
          start_date: string
          start_time: string
          status: Database["public"]["Enums"]["job_status"] | null
          template_id: string | null
          title: string
          updated_at: string | null
          urgency: Database["public"]["Enums"]["urgency_level"] | null
          urgency_fee: number | null
        }
        SetofOptions: {
          from: "*"
          to: "jobs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      withdraw_job_application: {
        Args: { p_application_id?: string; p_job_id: string }
        Returns: {
          ai_score: number | null
          candidate_id: string
          contract_signed: boolean | null
          contract_signed_at: string | null
          contract_url: string | null
          created_at: string | null
          distance_km: number | null
          has_worked_here_before: boolean
          id: string
          interest_confirmed_at: string | null
          interest_origin: string | null
          is_direct_invite: boolean | null
          job_day_id: string | null
          job_id: string
          match_score: number | null
          previous_application_id: string | null
          previous_rating: number | null
          rejection_reason: string | null
          replacement_cycle_id: string | null
          selected_at: string | null
          selected_by: string | null
          status: Database["public"]["Enums"]["application_status"] | null
          updated_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "job_applications"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      application_status:
        | "pending"
        | "shortlisted"
        | "selected"
        | "rejected"
        | "withdrawn"
        | "no_show"
      check_in_type: "arrival" | "departure" | "break_start" | "break_end"
      company_size: "tpe" | "pme" | "eti" | "ge"
      contract_status:
        | "pending"
        | "signed_candidate"
        | "signed_company"
        | "fully_signed"
        | "rejected"
        | "expired"
        | "candidate_signed"
        | "company_signed"
        | "completed"
      gender_type: "male" | "female" | "other"
      job_status:
        | "draft"
        | "pending_moderation"
        | "published"
        | "rejected"
        | "filled"
        | "cancelled"
        | "expired"
        | "pending_review"
        | "active"
      job_type: "shift" | "mission" | "contract"
      locale_type: "fr" | "en"
      mission_status:
        | "pending"
        | "confirmed"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "no_show"
        | "en_route"
        | "arrived"
        | "validated"
        | "disputed"
      notification_type:
        | "job_match"
        | "application_update"
        | "mission_reminder"
        | "mission_update"
        | "payment"
        | "review_request"
        | "system"
        | "document_status"
        | "momo_status"
      onboarding_status: "pending" | "in_progress" | "completed" | "rejected"
      payment_method: "mtn_momo" | "orange_money" | "bank_transfer" | "cash"
      payment_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "refunded"
        | "cancelled"
        | "partial"
        | "full"
      urgency_level: "normal" | "urgent" | "critical"
      user_role:
        | "candidate"
        | "company"
        | "admin_support"
        | "admin_ops"
        | "admin_founder"
        | "candidate_premium"
        | "company_premium"
      verification_status: "pending" | "verified" | "rejected"
      withdrawal_status:
        | "pending"
        | "approved"
        | "processing"
        | "completed"
        | "rejected"
        | "failed"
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
      application_status: [
        "pending",
        "shortlisted",
        "selected",
        "rejected",
        "withdrawn",
        "no_show",
      ],
      check_in_type: ["arrival", "departure", "break_start", "break_end"],
      company_size: ["tpe", "pme", "eti", "ge"],
      contract_status: [
        "pending",
        "signed_candidate",
        "signed_company",
        "fully_signed",
        "rejected",
        "expired",
        "candidate_signed",
        "company_signed",
        "completed",
      ],
      gender_type: ["male", "female", "other"],
      job_status: [
        "draft",
        "pending_moderation",
        "published",
        "rejected",
        "filled",
        "cancelled",
        "expired",
        "pending_review",
        "active",
      ],
      job_type: ["shift", "mission", "contract"],
      locale_type: ["fr", "en"],
      mission_status: [
        "pending",
        "confirmed",
        "in_progress",
        "completed",
        "cancelled",
        "no_show",
        "en_route",
        "arrived",
        "validated",
        "disputed",
      ],
      notification_type: [
        "job_match",
        "application_update",
        "mission_reminder",
        "mission_update",
        "payment",
        "review_request",
        "system",
        "document_status",
        "momo_status",
      ],
      onboarding_status: ["pending", "in_progress", "completed", "rejected"],
      payment_method: ["mtn_momo", "orange_money", "bank_transfer", "cash"],
      payment_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "refunded",
        "cancelled",
        "partial",
        "full",
      ],
      urgency_level: ["normal", "urgent", "critical"],
      user_role: [
        "candidate",
        "company",
        "admin_support",
        "admin_ops",
        "admin_founder",
        "candidate_premium",
        "company_premium",
      ],
      verification_status: ["pending", "verified", "rejected"],
      withdrawal_status: [
        "pending",
        "approved",
        "processing",
        "completed",
        "rejected",
        "failed",
      ],
    },
  },
} as const

