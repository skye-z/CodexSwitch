export type Confidence = "confirmed" | "inferred";

export interface FeatureItem {
  key: string;
  label: string;
  description: string;
  confidence: Confidence;
  defaultValue: boolean;
  tags: string[];
  value: boolean;
  managed: boolean;
}

export interface StateResponse {
  configPath: string;
  projectURL: string;
  fileExists: boolean;
  locale: "zh" | "en";
  features: FeatureItem[];
}

export interface ApplyResponse {
  state: StateResponse;
  backupPath: string;
  message: string;
}

export interface ResetResponse {
  features: FeatureItem[];
}
