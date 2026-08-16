export type SeizureType = "F" | "G" | "A" | "M" | "U";

export const SEIZURE_TYPE_LABELS: Record<SeizureType, string> = {
  F: "Focal",
  G: "Generalized tonic-clonic",
  A: "Absence",
  M: "Myoclonic",
  U: "Unknown",
};

export interface SeizureLog {
  id: number;
  timestamp: string; // ISO datetime
  duration: number | null; // seconds
  seizure_type: SeizureType;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ContextLog {
  id: number;
  date: string; // YYYY-MM-DD
  sleep_hours: number | null;
  stress_level: number; // 1-5
  missed_medication: boolean;
  period: boolean | null;
  created_at: string;
  updated_at: string;
}

export type RiskBand = "Low" | "Elevated" | "High";

export interface RiskResult {
  has_data: boolean;
  risk_band: RiskBand | null;
  probability: number | null;
  top_factors: string[];
}

export interface Profile {
  id: number;
  diagnoses: string | null;
  emergency_contact_name: string | null;
  emergency_contact_number: string | null;
  created_at: string;
  updated_at: string;
}

export interface DoctorReportSummary {
  date_range: string;
  total_seizures: number;
  seizures_per_week: number | null;
  days_logged: number;
  days_in_range: number;
  missed_medication_count: number;
  missed_medication_percentage: number | null;
  average_sleep_hours: number | null;
  average_stress_level: number | null;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
