export const models = [
  "Mean baseline",
  "Linear regression",
  "Quadratic response surface",
  "Gaussian Process Regression",
  "RBF Support Vector Regression",
  "XGBoost",
  "Random Forest",
] as const;
export type Model = (typeof models)[number];
export const constants = {
  volume: 500,
  temperatures: [65, 70, 75],
  times: [60, 90, 120],
  replicates: 3,
  totalRuns: 54,
  conditions: 18,
  validation: "leave-one-condition-out",
};
export const predictionTimes = Array.from({ length: 13 }, (_, index) => 60 + index * 5);
export const recoveryEffects = [
  [10.69, 4.38, 5.52],
  [8.23, 3.72, 6.58],
  [10.66, 2.78, 3.25],
];
export const evaporationEffects = [
  [0.912, 0.249, 0.237],
  [0.701, 0.213, 0.278],
  [0.91, 0.157, 0.141],
];
export const predictionLabel = "Demo prediction until backend connection";
export const modelData = [
  {
    name: "Mean baseline",
    short: "Mean baseline",
    recoveryR2: 0,
    recoveryMae: 11.42,
    rateR2: 0,
    rateMae: 0.351,
    importance: [0, 0, 0],
    strength: "Simple reference for comparing model skill.",
    limitation: "Ignores operating inputs and plasma effects.",
  },
  {
    name: "Linear regression",
    short: "Linear",
    recoveryR2: 0.81,
    recoveryMae: 4.06,
    rateR2: 0.79,
    rateMae: 0.168,
    importance: [42, 45, 13],
    strength: "Interpretable baseline for additive linear trends.",
    limitation: "Cannot represent nonlinear interactions without added terms.",
  },
  {
    name: "Quadratic response surface",
    short: "Quadratic RSM",
    recoveryR2: 0.89,
    recoveryMae: 2.91,
    rateR2: 0.87,
    rateMae: 0.117,
    importance: [38, 44, 18],
    strength: "Represents curvature and two-factor interactions in a compact equation.",
    limitation: "A quadratic form may miss more complex local behavior.",
  },
  {
    name: "Gaussian Process Regression",
    short: "GPR",
    recoveryR2: 0.91,
    recoveryMae: 2.62,
    rateR2: 0.9,
    rateMae: 0.096,
    importance: [40, 39, 21],
    strength: "Provides a natural probabilistic uncertainty estimate.",
    limitation: "Kernel assumptions may limit extrapolation.",
  },
  {
    name: "RBF Support Vector Regression",
    short: "RBF-SVR",
    recoveryR2: 0.88,
    recoveryMae: 3.18,
    rateR2: 0.86,
    rateMae: 0.123,
    importance: [37, 43, 20],
    strength: "Flexible nonlinear fit for a compact dataset.",
    limitation: "Sensitive to scaling and kernel parameters.",
  },
  {
    name: "XGBoost",
    short: "XGBoost",
    recoveryR2: 0.94,
    recoveryMae: 2.14,
    rateR2: 0.92,
    rateMae: 0.082,
    importance: [35, 47, 18],
    strength: "Captures nonlinear interactions and operating-condition effects.",
    limitation: "Sensitive to hyperparameters on small datasets.",
  },
  {
    name: "Random Forest",
    short: "Random Forest",
    recoveryR2: 0.9,
    recoveryMae: 2.83,
    rateR2: 0.88,
    rateMae: 0.108,
    importance: [32, 49, 19],
    strength: "Robust to noise and captures nonlinear effects.",
    limitation: "Cannot reliably extrapolate beyond the tested grid.",
  },
] satisfies Array<{
  name: Model;
  short: string;
  recoveryR2: number;
  recoveryMae: number;
  rateR2: number;
  rateMae: number;
  importance: number[];
  strength: string;
  limitation: string;
}>;
export type ResearchSettings = {
  volume: number;
  duty: number;
  frequency: number;
  replicate: number;
  voltage: number;
  power: number;
  gap: number;
  vacuum: number;
  roomTemperature: number;
  heatCapacity: number;
  salinity: number;
};
export const defaultResearchSettings: ResearchSettings = {
  volume: 500,
  duty: 50,
  frequency: 0,
  replicate: 1,
  voltage: 120,
  power: 30,
  gap: 5,
  vacuum: 20.79,
  roomTemperature: 21,
  heatCapacity: 4.18,
  salinity: 35,
};
export const targets = [
  { key: "mass", label: "Condensate mass (g)", unit: "g", decimals: 1 },
  { key: "recovery", label: "Recovery (%)", unit: "%", decimals: 2 },
  { key: "rate", label: "Evaporation rate (g/min)", unit: "g/min", decimals: 3 },
  { key: "ph", label: "pH", unit: "", decimals: 2 },
  { key: "orp", label: "ORP (mV)", unit: "mV", decimals: 0 },
  { key: "conductivity", label: "Conductivity (mS/cm)", unit: "mS/cm", decimals: 1 },
  { key: "tension", label: "Surface tension (mN/m)", unit: "mN/m", decimals: 1 },
] as const;
export type Target = (typeof targets)[number]["label"];
export const chemistryGroups = [
  { key: "none", label: "No chemistry analysis" },
  { key: "anions", label: "IC – anions (mg/L)" },
  { key: "elements", label: "ICP-OES – elements (mg/L)" },
] as const;
export type ChemistryGroup = (typeof chemistryGroups)[number]["key"];
export const chemistryAnalytes = {
  none: [],
  anions: [
    "Chloride (Cl⁻)",
    "Sulfate (SO₄²⁻)",
    "Nitrate (NO₃⁻)",
    "Nitrite (NO₂⁻)",
    "Bromide (Br⁻)",
  ],
  elements: [
    "Boron (B)",
    "Calcium (Ca)",
    "Magnesium (Mg)",
    "Potassium (K)",
    "Sodium (Na)",
    "Strontium (Sr)",
  ],
} as const;
export type Inputs = ResearchSettings & {
  model: Model;
  temperature: number;
  time: number;
  plasma: boolean;
  target: Target;
  chemistryGroup: ChemistryGroup;
  analyte: string;
};
export const defaultInputs: Inputs = {
  ...defaultResearchSettings,
  model: "XGBoost",
  temperature: 70,
  time: 90,
  plasma: true,
  target: "Recovery (%)",
  chemistryGroup: "none",
  analyte: "",
};
const modelAdjustments: Record<Model, number> = {
  "Mean baseline": 1,
  "Linear regression": 0.976,
  "Quadratic response surface": 0.988,
  "Gaussian Process Regression": 0.988,
  "RBF Support Vector Regression": 0.976,
  XGBoost: 1,
  "Random Forest": 0.988,
};
const modelUncertainty: Record<Model, number> = {
  "Mean baseline": 11.42,
  "Linear regression": 4.06,
  "Quadratic response surface": 2.91,
  "Gaussian Process Regression": 2.62,
  "RBF Support Vector Regression": 3.18,
  XGBoost: 2.14,
  "Random Forest": 2.83,
};
function interpolatedRecoveryEffect(temperature: number, time: number) {
  const row = Math.min(2, Math.max(0, Math.round((temperature - 65) / 5)));
  const position = (time - 60) / 30;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  const fraction = position - lower;
  const left = recoveryEffects[row]?.[lower] ?? 0;
  const right = recoveryEffects[row]?.[upper] ?? left;
  return left + (right - left) * fraction;
}
export function calculatePrediction(input: Inputs) {
  if (input.temperature < 65 || input.temperature > 75 || input.time < 60 || input.time > 120)
    throw new Error("Choose an operating point inside the tested grid.");
  if (input.volume <= 0) throw new Error("Initial water volume must be greater than zero.");
  const effect = interpolatedRecoveryEffect(input.temperature, input.time);
  const base = 23.4 + (input.temperature - 65) * 1.62 + (input.time - 60) * 0.27;
  const recovery =
    input.model === "Mean baseline"
      ? 43.7
      : (base + (input.plasma ? effect : 0)) * modelAdjustments[input.model];
  const mass = (recovery * input.volume) / 100;
  const baseline = input.model === "Mean baseline";
  const latentHeat = 2500.9 - 2.36 * input.temperature;
  const theoreticalEnergy =
    (mass / 1000) * (input.heatCapacity * (input.temperature - input.roomTemperature) + latentHeat);
  const theoreticalPower = (theoreticalEnergy * 1000) / (input.time * 60);
  const energyFromBath = theoreticalEnergy / 3600;
  const electricalPower = input.plasma ? input.power : 0;
  const plasmaEnergy = (electricalPower * input.time) / 3_600_000;
  const totalEnergy = energyFromBath + plasmaEnergy;
  return {
    recovery,
    mass,
    rate: mass / input.time,
    latentHeat,
    theoreticalEnergy,
    theoreticalPower,
    energyFromBath,
    plasmaEnergy,
    electricalPower,
    totalEnergy,
    specificEnergy: mass ? totalEnergy / (mass / 1000) : 0,
    ph: baseline ? 7.1 : 7.3 - (input.plasma ? 0.4 : 0) + (input.temperature - 70) * 0.015,
    orp: baseline
      ? 240
      : (input.plasma ? 294 : 197) + (input.temperature - 70) * (input.plasma ? 1.1 : 0.4),
    conductivity: baseline
      ? 52.8
      : 52 + (input.temperature - 65) * 0.16 + (input.time - 60) * 0.006,
    tension: baseline ? 68.3 : (input.plasma ? 65.7 : 71.4) - (input.temperature - 70) * 0.04,
    uncertainty: modelUncertainty[input.model],
  };
}
export type Run = {
  id: string;
  condition: string;
  plasma: string;
  replicate: number;
  temperature: number;
  time: number;
  mass: number;
  recovery: number;
  rate: number;
  ph: number;
  orp: number;
  conductivity: number;
  tension: number;
  duty: number;
  frequency: number;
  gap: number;
  roomTemperature: number;
  heatCapacity: number;
  latentHeat: number;
  theoreticalEnergy: number;
  theoreticalPower: number;
  energyFromBath: number;
  plasmaEnergy: number;
  electricalPower: number;
  totalEnergy: number;
  specificEnergy: number;
  chemistry?: Record<Exclude<ChemistryGroup, "none">, ChemistryReading[]>;
};
export type ChemistryReading = { label: string; value: string };
export const dataset: Run[] = constants.temperatures.flatMap((temperature, ti) =>
  constants.times.flatMap((time, ri) =>
    [false, true].flatMap((plasma, pi) =>
      [1, 2, 3].map((replicate) => {
        const c = ti * 6 + ri * 2 + pi + 1;
        const result = calculatePrediction({ ...defaultInputs, temperature, time, plasma });
        const spread = (replicate - 2) * 1.24;
        return {
          id: `RUN-${String((c - 1) * 3 + replicate).padStart(3, "0")}`,
          condition: `C${String(c).padStart(2, "0")}`,
          plasma: plasma ? "ON" : "OFF",
          replicate,
          temperature,
          time,
          mass: result.mass + spread * 5,
          recovery: result.recovery + spread,
          rate: (result.mass + spread * 5) / time,
          ph: 7.3 + (plasma ? -0.4 : 0) + (replicate - 2) * 0.08,
          orp: plasma ? 286 + replicate * 4 : 194 + replicate * 3,
          conductivity: 52 + ti * 0.8 + replicate * 0.2,
          tension: plasma ? 65.4 + replicate * 0.3 : 71.2 + replicate * 0.2,
          duty: defaultInputs.duty,
          frequency: defaultInputs.frequency,
          gap: defaultInputs.gap,
          roomTemperature: defaultInputs.roomTemperature,
          heatCapacity: defaultInputs.heatCapacity,
          latentHeat: result.latentHeat,
          theoreticalEnergy: result.theoreticalEnergy,
          theoreticalPower: result.theoreticalPower,
          energyFromBath: result.energyFromBath,
          plasmaEnergy: result.plasmaEnergy,
          electricalPower: result.electricalPower,
          totalEnergy: result.totalEnergy,
          specificEnergy: result.specificEnergy,
        };
      }),
    ),
  ),
);
export const performance = constants.times.map((time) => ({
  time: `${time} min`,
  off: calculatePrediction({ ...defaultInputs, time, plasma: false }).recovery,
  on: calculatePrediction({ ...defaultInputs, time, plasma: true }).recovery,
}));
export const energyPerformance = constants.times.map((time) => ({
  time: `${time} min`,
  off: calculatePrediction({ ...defaultInputs, time, plasma: false }).totalEnergy,
  on: calculatePrediction({ ...defaultInputs, time, plasma: true }).totalEnergy,
}));
export type EnergyPerformancePoint = (typeof energyPerformance)[number];
const workbookDatasetUrl = "/data/plasma-project.xlsx";

type SpreadsheetRow = Array<string | number | boolean | null | undefined>;

function findHeaderRow(rows: SpreadsheetRow[], requiredColumn: string) {
  const index = rows.findIndex((row) => row.includes(requiredColumn));
  if (index === -1) throw new Error(`Missing ${requiredColumn} header in workbook.`);
  return index;
}

function columnIndex(headers: SpreadsheetRow, name: string) {
  const index = headers.findIndex((value) => value === name);
  if (index === -1) throw new Error(`Missing ${name} column in workbook.`);
  return index;
}

function optionalColumnIndex(headers: SpreadsheetRow, name: string) {
  return headers.findIndex((value) => value === name);
}

function numberValue(value: unknown) {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : 0;
}

function textValue(value: unknown) {
  return value === null || value === undefined || value === "" ? "Not recorded" : String(value);
}

function isDistillateMeasurement(
  row: SpreadsheetRow,
  idColumn: number,
  massColumn: number,
  recoveryColumn: number,
) {
  const id = String(row[idColumn] ?? "").trim();
  return (
    /^R\d+$/.test(id) && numberValue(row[massColumn]) > 0 && numberValue(row[recoveryColumn]) > 0
  );
}

async function loadWorkbookEnergyPerformance(
  selectedTemperature: number,
): Promise<EnergyPerformancePoint[]> {
  const response = await fetch(workbookDatasetUrl);
  if (!response.ok) throw new Error(`Could not load project workbook (${response.status}).`);

  const XLSX = await import("xlsx");
  const workbook = XLSX.read(await response.arrayBuffer(), { type: "array" });
  const measurementsSheet = workbook.Sheets["Measurements Dataset"];
  if (!measurementsSheet) throw new Error("The Measurement Dataset worksheet is missing.");

  const rows = XLSX.utils.sheet_to_json<SpreadsheetRow>(measurementsSheet, {
    header: 1,
    defval: null,
  });
  const headerRow = findHeaderRow(rows, "Run ID");
  const headers = rows[headerRow] ?? [];
  const timeColumn = columnIndex(headers, "Experimental duration (min)");
  const plasmaColumn = columnIndex(headers, "Plasma");
  const temperatureColumn = columnIndex(headers, "Target evaporation temperature (°C)");
  const energyColumn = columnIndex(headers, "Q_theoretical = m_recovered × (Cp × ΔT + h_fg)");
  const idColumn = columnIndex(headers, "Run ID");
  const massColumn = columnIndex(headers, "Condensate mass recovered (g)");
  const recoveryColumn = columnIndex(headers, "Process recovery (%)");
  const totals = new Map<string, { sum: number; count: number }>();

  for (const row of rows.slice(headerRow + 1)) {
    if (!isDistillateMeasurement(row, idColumn, massColumn, recoveryColumn)) continue;
    const time = numberValue(row[timeColumn]);
    const plasma = String(row[plasmaColumn] ?? "").trim();
    const temperature = numberValue(row[temperatureColumn]);
    const energy = numberValue(row[energyColumn]);
    if (
      temperature !== selectedTemperature ||
      !constants.times.includes(time) ||
      (plasma !== "ON" && plasma !== "OFF") ||
      !energy
    )
      continue;
    const key = `${time}-${plasma}`;
    const current = totals.get(key) ?? { sum: 0, count: 0 };
    totals.set(key, { sum: current.sum + energy, count: current.count + 1 });
  }

  return constants.times.map((time) => {
    const off = totals.get(`${time}-OFF`);
    const on = totals.get(`${time}-ON`);
    if (!off || !on || off.count !== 3 || on.count !== 3)
      throw new Error(`Expected three energy replicates per plasma condition at ${time} minutes.`);
    return {
      time: `${time} min`,
      off: off.sum / off.count,
      on: on.sum / on.count,
    };
  });
}

async function loadWorkbookRuns(): Promise<Run[]> {
  const response = await fetch(workbookDatasetUrl);
  if (!response.ok) throw new Error(`Could not load project workbook (${response.status}).`);

  const XLSX = await import("xlsx");
  const workbook = XLSX.read(await response.arrayBuffer(), { type: "array" });
  const measurementsSheet = workbook.Sheets["Measurements Dataset"];
  if (!measurementsSheet) throw new Error("The Measurement Dataset worksheet is missing.");

  const rows = XLSX.utils.sheet_to_json<SpreadsheetRow>(measurementsSheet, {
    header: 1,
    defval: null,
  });
  const headerRow = findHeaderRow(rows, "Run ID");
  const headers = rows[headerRow] ?? [];
  const groupHeaders = rows[headerRow - 1] ?? [];
  const columns = {
    id: columnIndex(headers, "Run ID"),
    condition: columnIndex(headers, "Condition ID"),
    plasma: columnIndex(headers, "Plasma"),
    replicate: columnIndex(headers, "Replicate"),
    temperature: columnIndex(headers, "Target evaporation temperature (°C)"),
    time: columnIndex(headers, "Experimental duration (min)"),
    duty: columnIndex(headers, "Duty cycle (%)"),
    frequency: columnIndex(headers, "Frecuency (khz)"),
    gap: columnIndex(headers, "effective gap (mm)"),
    roomTemperature: columnIndex(headers, "Room temp. (°C)"),
    heatCapacity: columnIndex(headers, "Specific heat capacity (kJ/kg·K)"),
    mass: columnIndex(headers, "Condensate mass recovered (g)"),
    recovery: columnIndex(headers, "Process recovery (%)"),
    latentHeat: columnIndex(headers, " Function of Temp"),
    theoreticalEnergy: columnIndex(headers, "Q_theoretical = m_recovered × (Cp × ΔT + h_fg)"),
    theoreticalPower: columnIndex(headers, "Energy_kJ*1000/(Duration_min*60)"),
    energyFromBath: columnIndex(headers, "Energy_kJ/3600"),
    plasmaEnergy: optionalColumnIndex(groupHeaders, "Energy consumed from plasma (kWh)"),
    electricalPower: optionalColumnIndex(groupHeaders, " Electrical power (W)"),
    totalEnergy: optionalColumnIndex(groupHeaders, "Total energy from bath and plasma (kWh)"),
    specificEnergy: optionalColumnIndex(groupHeaders, "Specific energy consumption (kWh/kg)"),
    ph: columnIndex(headers, "pH Avg"),
    orp: columnIndex(headers, "ORP Avg (mV)"),
    conductivity: columnIndex(headers, "Cond. Avg"),
    conductivityUnit: columnIndex(headers, "Unit"),
    tension: columnIndex(headers, "SFT Avg (mN/m)"),
    chloride: columnIndex(headers, "Cl⁻, Chloride"),
    sulfate: columnIndex(headers, "SO₄²⁻ ,  Sulfate"),
    nitrate: columnIndex(headers, "NO₃⁻,  Nitrate"),
    nitrite: columnIndex(headers, "NO₂⁻,  Nitrite"),
    bromide: columnIndex(headers, "Br⁻ ,  Bromide"),
    boron: columnIndex(headers, "B"),
    calcium: columnIndex(headers, "Ca"),
    magnesium: columnIndex(headers, "Mg"),
    potassium: columnIndex(headers, "K"),
    sodium: columnIndex(headers, "Na"),
    strontium: columnIndex(headers, "Sr"),
  };

  const runs = rows.slice(headerRow + 1).flatMap((row) => {
    if (!isDistillateMeasurement(row, columns.id, columns.mass, columns.recovery)) return [];
    const id = String(row[columns.id] ?? "").trim();
    const mass = numberValue(row[columns.mass]);
    const recovery = numberValue(row[columns.recovery]);
    const time = numberValue(row[columns.time]);
    const conductivity = numberValue(row[columns.conductivity]);
    const conductivityUnit = String(row[columns.conductivityUnit] ?? "").toLowerCase();
    return [
      {
        id,
        condition: String(row[columns.condition] ?? "Unknown").trim(),
        plasma: String(row[columns.plasma] ?? "").trim(),
        replicate: numberValue(row[columns.replicate]),
        temperature: numberValue(row[columns.temperature]),
        time,
        mass,
        recovery,
        rate: time ? mass / time : 0,
        ph: numberValue(row[columns.ph]),
        orp: numberValue(row[columns.orp]),
        conductivity:
          conductivityUnit.includes("µs") || conductivityUnit.includes("μs")
            ? conductivity / 1000
            : conductivity,
        tension: numberValue(row[columns.tension]),
        duty: numberValue(row[columns.duty]),
        frequency: numberValue(row[columns.frequency]),
        gap: numberValue(row[columns.gap]),
        roomTemperature: numberValue(row[columns.roomTemperature]),
        heatCapacity: numberValue(row[columns.heatCapacity]),
        latentHeat: numberValue(row[columns.latentHeat]),
        theoreticalEnergy: numberValue(row[columns.theoreticalEnergy]),
        theoreticalPower: numberValue(row[columns.theoreticalPower]),
        energyFromBath: numberValue(row[columns.energyFromBath]),
        plasmaEnergy: columns.plasmaEnergy === -1 ? 0 : numberValue(row[columns.plasmaEnergy]),
        electricalPower:
          columns.electricalPower === -1 ? 0 : numberValue(row[columns.electricalPower]),
        totalEnergy: columns.totalEnergy === -1 ? 0 : numberValue(row[columns.totalEnergy]),
        specificEnergy:
          columns.specificEnergy === -1 ? 0 : numberValue(row[columns.specificEnergy]),
        chemistry: {
          anions: [
            ["Chloride (Cl⁻)", columns.chloride],
            ["Sulfate (SO₄²⁻)", columns.sulfate],
            ["Nitrate (NO₃⁻)", columns.nitrate],
            ["Nitrite (NO₂⁻)", columns.nitrite],
            ["Bromide (Br⁻)", columns.bromide],
          ].map(([label, column]) => ({ label, value: textValue(row[column]) })),
          elements: [
            ["Boron (B)", columns.boron],
            ["Calcium (Ca)", columns.calcium],
            ["Magnesium (Mg)", columns.magnesium],
            ["Potassium (K)", columns.potassium],
            ["Sodium (Na)", columns.sodium],
            ["Strontium (Sr)", columns.strontium],
          ].map(([label, column]) => ({ label, value: textValue(row[column]) })),
        },
      },
    ];
  });
  if (runs.length === 0)
    throw new Error("No distillate records were found in Measurement Dataset.");
  return runs;
}

let workbookRuns: Promise<Run[]> | undefined;
const workbookEnergyPerformance = new Map<number, Promise<EnergyPerformancePoint[]>>();
// Frontend-only integration boundary. Replace these implementations with API calls later.
const demoResponse = async <T>(data: T): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return data;
};
export const getPrediction = (input: Inputs) => demoResponse(calculatePrediction(input));
export const getModelMetrics = () => demoResponse(modelData);
export const getFeatureImportance = (model: Model) =>
  demoResponse(modelData.find((item) => item.name === model)?.importance ?? [0, 0, 0]);
export const getDatasetRuns = () => {
  if (typeof window === "undefined") return demoResponse(dataset);
  workbookRuns ??= loadWorkbookRuns().catch((error) => {
    console.error("Using bundled fallback runs because the workbook could not be loaded.", error);
    return dataset;
  });
  return workbookRuns;
};
export const getEnergyPerformance = (temperature = 70) => {
  if (typeof window === "undefined") return demoResponse(energyPerformance);
  if (!workbookEnergyPerformance.has(temperature)) {
    workbookEnergyPerformance.set(
      temperature,
      loadWorkbookEnergyPerformance(temperature).catch((error) => {
        console.error(
          "Using calculated fallback energy data because the workbook could not be loaded.",
          error,
        );
        return energyPerformance;
      }),
    );
  }
  return workbookEnergyPerformance.get(temperature)!;
};
export async function getChemistryResults(input: Inputs): Promise<ChemistryReading[]> {
  if (input.chemistryGroup === "none") return [];
  const runs = await getDatasetRuns();
  const match = runs.find(
    (run) =>
      run.temperature === input.temperature &&
      run.time === input.time &&
      run.plasma === (input.plasma ? "ON" : "OFF") &&
      run.replicate === input.replicate,
  );
  return match?.chemistry?.[input.chemistryGroup] ?? [];
}
