import type { Inputs } from "./mock-data";

export type PredictionOutputs = {
  recovery: number;
  mass: number;
  rate: number;
  latentHeat: number;
  theoreticalEnergy: number;
  theoreticalPower: number;
  energyFromBath: number;
  plasmaEnergy: number;
  electricalPower: number;
  totalEnergy: number;
  specificEnergy: number;
  ph: number;
  orp: number;
  conductivity: number;
  tension: number;
  uncertainty: number;
};

export type PredictionRun = {
  id: string;
  createdAt: string;
  inputs: Inputs;
  result: PredictionOutputs;
};

const storageKey = "plasmaflow-prediction-history";
const maximumStoredRuns = 100;

export function getPredictionHistory(): PredictionRun[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(storageKey);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePredictionRun(inputs: Inputs, result: PredictionOutputs): PredictionRun {
  const run = {
    id: `prediction-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    inputs: { ...inputs },
    result: { ...result },
  };
  if (typeof window === "undefined") return run;
  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify([run, ...getPredictionHistory()].slice(0, maximumStoredRuns)),
    );
  } catch {
    // The prediction remains available on its results page if browser storage is unavailable.
  }
  return run;
}

export function clearPredictionHistory() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore unavailable browser storage.
  }
}
