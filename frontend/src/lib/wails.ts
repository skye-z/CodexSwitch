import { mockState } from "./mock-state";
import type { ApplyResponse, ResetResponse, StateResponse } from "./types";

declare global {
  interface Window {
    go?: {
      main?: {
        App?: {
          LoadState?: () => Promise<StateResponse>;
          ApplyFeatures?: (values: Record<string, boolean>) => Promise<ApplyResponse>;
          ResetDefaults?: () => Promise<ResetResponse>;
          OpenProjectURL?: () => Promise<void>;
        };
      };
    };
  }
}

function appApi() {
  return window.go?.main?.App;
}

export async function loadState(): Promise<StateResponse> {
  const api = appApi();
  if (!api?.LoadState) {
    return mockState;
  }
  return api.LoadState();
}

export async function applyFeatures(values: Record<string, boolean>): Promise<ApplyResponse> {
  const api = appApi();
  if (!api?.ApplyFeatures) {
    return {
      state: {
        ...mockState,
        features: mockState.features.map((feature) => ({
          ...feature,
          value: values[feature.key] ?? feature.value,
        })),
      },
      backupPath: "",
      message: "浏览器预览模式：未实际写入文件",
    };
  }
  return api.ApplyFeatures(values);
}

export async function resetDefaults(): Promise<ResetResponse> {
  const api = appApi();
  if (!api?.ResetDefaults) {
    return {
      features: mockState.features.map((feature) => ({
        ...feature,
        value: feature.defaultValue,
      })),
    };
  }
  return api.ResetDefaults();
}

export async function openProjectURL() {
  const api = appApi();
  if (!api?.OpenProjectURL) {
    window.open(mockState.projectURL, "_blank", "noopener,noreferrer");
    return;
  }
  await api.OpenProjectURL();
}
