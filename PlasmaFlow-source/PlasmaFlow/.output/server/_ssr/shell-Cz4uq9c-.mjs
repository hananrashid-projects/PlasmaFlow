import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { D as CircleQuestionMark, E as Database, M as ChartBar, N as Beaker, O as ChevronRight, P as ArrowUpRight, S as Grid2x2, b as Info, f as PanelLeftOpen, g as ListChecks, j as ChartNoAxesCombined, l as SlidersHorizontal, n as Trophy, p as PanelLeftClose, v as LayoutDashboard, w as Droplets, x as History } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-Cz4uq9c-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var models = [
	"Mean baseline",
	"Linear regression",
	"Quadratic response surface",
	"Gaussian Process Regression",
	"RBF Support Vector Regression",
	"XGBoost",
	"Random Forest"
];
var constants = {
	volume: 500,
	temperatures: [
		65,
		70,
		75
	],
	times: [
		60,
		90,
		120
	],
	replicates: 3,
	totalRuns: 54,
	conditions: 18,
	validation: "leave-one-condition-out"
};
var predictionTimes = Array.from({ length: 13 }, (_, index) => 60 + index * 5);
var recoveryEffects = [
	[
		10.69,
		4.38,
		5.52
	],
	[
		8.23,
		3.72,
		6.58
	],
	[
		10.66,
		2.78,
		3.25
	]
];
var evaporationEffects = [
	[
		.912,
		.249,
		.237
	],
	[
		.701,
		.213,
		.278
	],
	[
		.91,
		.157,
		.141
	]
];
var predictionLabel = "Demo prediction until backend connection";
var modelData = [
	{
		name: "Mean baseline",
		short: "Mean baseline",
		recoveryR2: 0,
		recoveryMae: 11.42,
		rateR2: 0,
		rateMae: .351,
		importance: [
			0,
			0,
			0
		],
		strength: "Simple reference for comparing model skill.",
		limitation: "Ignores operating inputs and plasma effects."
	},
	{
		name: "Linear regression",
		short: "Linear",
		recoveryR2: .81,
		recoveryMae: 4.06,
		rateR2: .79,
		rateMae: .168,
		importance: [
			42,
			45,
			13
		],
		strength: "Interpretable baseline for additive linear trends.",
		limitation: "Cannot represent nonlinear interactions without added terms."
	},
	{
		name: "Quadratic response surface",
		short: "Quadratic RSM",
		recoveryR2: .89,
		recoveryMae: 2.91,
		rateR2: .87,
		rateMae: .117,
		importance: [
			38,
			44,
			18
		],
		strength: "Represents curvature and two-factor interactions in a compact equation.",
		limitation: "A quadratic form may miss more complex local behavior."
	},
	{
		name: "Gaussian Process Regression",
		short: "GPR",
		recoveryR2: .91,
		recoveryMae: 2.62,
		rateR2: .9,
		rateMae: .096,
		importance: [
			40,
			39,
			21
		],
		strength: "Provides a natural probabilistic uncertainty estimate.",
		limitation: "Kernel assumptions may limit extrapolation."
	},
	{
		name: "RBF Support Vector Regression",
		short: "RBF-SVR",
		recoveryR2: .88,
		recoveryMae: 3.18,
		rateR2: .86,
		rateMae: .123,
		importance: [
			37,
			43,
			20
		],
		strength: "Flexible nonlinear fit for a compact dataset.",
		limitation: "Sensitive to scaling and kernel parameters."
	},
	{
		name: "XGBoost",
		short: "XGBoost",
		recoveryR2: .94,
		recoveryMae: 2.14,
		rateR2: .92,
		rateMae: .082,
		importance: [
			35,
			47,
			18
		],
		strength: "Captures nonlinear interactions and operating-condition effects.",
		limitation: "Sensitive to hyperparameters on small datasets."
	},
	{
		name: "Random Forest",
		short: "Random Forest",
		recoveryR2: .9,
		recoveryMae: 2.83,
		rateR2: .88,
		rateMae: .108,
		importance: [
			32,
			49,
			19
		],
		strength: "Robust to noise and captures nonlinear effects.",
		limitation: "Cannot reliably extrapolate beyond the tested grid."
	}
];
var defaultResearchSettings = {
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
	salinity: 35
};
var targets = [
	{
		key: "mass",
		label: "Condensate mass (g)",
		unit: "g",
		decimals: 1
	},
	{
		key: "recovery",
		label: "Recovery (%)",
		unit: "%",
		decimals: 2
	},
	{
		key: "rate",
		label: "Evaporation rate (g/min)",
		unit: "g/min",
		decimals: 3
	},
	{
		key: "ph",
		label: "pH",
		unit: "",
		decimals: 2
	},
	{
		key: "orp",
		label: "ORP (mV)",
		unit: "mV",
		decimals: 0
	},
	{
		key: "conductivity",
		label: "Conductivity (mS/cm)",
		unit: "mS/cm",
		decimals: 1
	},
	{
		key: "tension",
		label: "Surface tension (mN/m)",
		unit: "mN/m",
		decimals: 1
	}
];
var chemistryGroups = [
	{
		key: "none",
		label: "No chemistry analysis"
	},
	{
		key: "anions",
		label: "IC – anions (mg/L)"
	},
	{
		key: "elements",
		label: "ICP-OES – elements (mg/L)"
	}
];
var chemistryAnalytes = {
	none: [],
	anions: [
		"Chloride (Cl⁻)",
		"Sulfate (SO₄²⁻)",
		"Nitrate (NO₃⁻)",
		"Nitrite (NO₂⁻)",
		"Bromide (Br⁻)"
	],
	elements: [
		"Boron (B)",
		"Calcium (Ca)",
		"Magnesium (Mg)",
		"Potassium (K)",
		"Sodium (Na)",
		"Strontium (Sr)"
	]
};
var defaultInputs = {
	...defaultResearchSettings,
	model: "XGBoost",
	temperature: 70,
	time: 90,
	plasma: true,
	target: "Recovery (%)",
	chemistryGroup: "none",
	analyte: ""
};
var modelAdjustments = {
	"Mean baseline": 1,
	"Linear regression": .976,
	"Quadratic response surface": .988,
	"Gaussian Process Regression": .988,
	"RBF Support Vector Regression": .976,
	XGBoost: 1,
	"Random Forest": .988
};
var modelUncertainty = {
	"Mean baseline": 11.42,
	"Linear regression": 4.06,
	"Quadratic response surface": 2.91,
	"Gaussian Process Regression": 2.62,
	"RBF Support Vector Regression": 3.18,
	XGBoost: 2.14,
	"Random Forest": 2.83
};
function interpolatedRecoveryEffect(temperature, time) {
	const row = Math.min(2, Math.max(0, Math.round((temperature - 65) / 5)));
	const position = (time - 60) / 30;
	const lower = Math.floor(position);
	const upper = Math.ceil(position);
	const fraction = position - lower;
	const left = recoveryEffects[row]?.[lower] ?? 0;
	return left + ((recoveryEffects[row]?.[upper] ?? left) - left) * fraction;
}
function calculatePrediction(input) {
	if (input.temperature < 65 || input.temperature > 75 || input.time < 60 || input.time > 120) throw new Error("Choose an operating point inside the tested grid.");
	if (input.volume <= 0) throw new Error("Initial water volume must be greater than zero.");
	const effect = interpolatedRecoveryEffect(input.temperature, input.time);
	const base = 23.4 + (input.temperature - 65) * 1.62 + (input.time - 60) * .27;
	const recovery = input.model === "Mean baseline" ? 43.7 : (base + (input.plasma ? effect : 0)) * modelAdjustments[input.model];
	const mass = recovery * input.volume / 100;
	const baseline = input.model === "Mean baseline";
	const latentHeat = 2500.9 - 2.36 * input.temperature;
	const theoreticalEnergy = mass / 1e3 * (input.heatCapacity * (input.temperature - input.roomTemperature) + latentHeat);
	const theoreticalPower = theoreticalEnergy * 1e3 / (input.time * 60);
	const energyFromBath = theoreticalEnergy / 3600;
	const electricalPower = input.plasma ? input.power : 0;
	const plasmaEnergy = electricalPower * input.time / 36e5;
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
		specificEnergy: mass ? totalEnergy / (mass / 1e3) : 0,
		ph: baseline ? 7.1 : 7.3 - (input.plasma ? .4 : 0) + (input.temperature - 70) * .015,
		orp: baseline ? 240 : (input.plasma ? 294 : 197) + (input.temperature - 70) * (input.plasma ? 1.1 : .4),
		conductivity: baseline ? 52.8 : 52 + (input.temperature - 65) * .16 + (input.time - 60) * .006,
		tension: baseline ? 68.3 : (input.plasma ? 65.7 : 71.4) - (input.temperature - 70) * .04,
		uncertainty: modelUncertainty[input.model]
	};
}
var dataset = constants.temperatures.flatMap((temperature, ti) => constants.times.flatMap((time, ri) => [false, true].flatMap((plasma, pi) => [
	1,
	2,
	3
].map((replicate) => {
	const c = ti * 6 + ri * 2 + pi + 1;
	const result = calculatePrediction({
		...defaultInputs,
		temperature,
		time,
		plasma
	});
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
		ph: 7.3 + (plasma ? -.4 : 0) + (replicate - 2) * .08,
		orp: plasma ? 286 + replicate * 4 : 194 + replicate * 3,
		conductivity: 52 + ti * .8 + replicate * .2,
		tension: plasma ? 65.4 + replicate * .3 : 71.2 + replicate * .2,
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
		specificEnergy: result.specificEnergy
	};
}))));
var performance = constants.times.map((time) => ({
	time: `${time} min`,
	off: calculatePrediction({
		...defaultInputs,
		time,
		plasma: false
	}).recovery,
	on: calculatePrediction({
		...defaultInputs,
		time,
		plasma: true
	}).recovery
}));
var energyPerformance = constants.times.map((time) => ({
	time: `${time} min`,
	off: calculatePrediction({
		...defaultInputs,
		time,
		plasma: false
	}).totalEnergy,
	on: calculatePrediction({
		...defaultInputs,
		time,
		plasma: true
	}).totalEnergy
}));
var workbookDatasetUrl = "/data/plasma-project.xlsx";
function findHeaderRow(rows, requiredColumn) {
	const index = rows.findIndex((row) => row.includes(requiredColumn));
	if (index === -1) throw new Error(`Missing ${requiredColumn} header in workbook.`);
	return index;
}
function columnIndex(headers, name) {
	const index = headers.findIndex((value) => value === name);
	if (index === -1) throw new Error(`Missing ${name} column in workbook.`);
	return index;
}
function optionalColumnIndex(headers, name) {
	return headers.findIndex((value) => value === name);
}
function numberValue(value) {
	const number = typeof value === "number" ? value : Number(value);
	return Number.isFinite(number) ? number : 0;
}
function textValue(value) {
	return value === null || value === void 0 || value === "" ? "Not recorded" : String(value);
}
function isDistillateMeasurement(row, idColumn, massColumn, recoveryColumn) {
	const id = String(row[idColumn] ?? "").trim();
	return /^R\d+$/.test(id) && numberValue(row[massColumn]) > 0 && numberValue(row[recoveryColumn]) > 0;
}
async function loadWorkbookEnergyPerformance(selectedTemperature) {
	const response = await fetch(workbookDatasetUrl);
	if (!response.ok) throw new Error(`Could not load project workbook (${response.status}).`);
	const XLSX = await import("../_libs/xlsx.mjs").then((n) => n.t);
	const measurementsSheet = XLSX.read(await response.arrayBuffer(), { type: "array" }).Sheets["Measurements Dataset"];
	if (!measurementsSheet) throw new Error("The Measurement Dataset worksheet is missing.");
	const rows = XLSX.utils.sheet_to_json(measurementsSheet, {
		header: 1,
		defval: null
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
	const totals = /* @__PURE__ */ new Map();
	for (const row of rows.slice(headerRow + 1)) {
		if (!isDistillateMeasurement(row, idColumn, massColumn, recoveryColumn)) continue;
		const time = numberValue(row[timeColumn]);
		const plasma = String(row[plasmaColumn] ?? "").trim();
		const temperature = numberValue(row[temperatureColumn]);
		const energy = numberValue(row[energyColumn]);
		if (temperature !== selectedTemperature || !constants.times.includes(time) || plasma !== "ON" && plasma !== "OFF" || !energy) continue;
		const key = `${time}-${plasma}`;
		const current = totals.get(key) ?? {
			sum: 0,
			count: 0
		};
		totals.set(key, {
			sum: current.sum + energy,
			count: current.count + 1
		});
	}
	return constants.times.map((time) => {
		const off = totals.get(`${time}-OFF`);
		const on = totals.get(`${time}-ON`);
		if (!off || !on || off.count !== 3 || on.count !== 3) throw new Error(`Expected three energy replicates per plasma condition at ${time} minutes.`);
		return {
			time: `${time} min`,
			off: off.sum / off.count,
			on: on.sum / on.count
		};
	});
}
async function loadWorkbookRuns() {
	const response = await fetch(workbookDatasetUrl);
	if (!response.ok) throw new Error(`Could not load project workbook (${response.status}).`);
	const XLSX = await import("../_libs/xlsx.mjs").then((n) => n.t);
	const measurementsSheet = XLSX.read(await response.arrayBuffer(), { type: "array" }).Sheets["Measurements Dataset"];
	if (!measurementsSheet) throw new Error("The Measurement Dataset worksheet is missing.");
	const rows = XLSX.utils.sheet_to_json(measurementsSheet, {
		header: 1,
		defval: null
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
		strontium: columnIndex(headers, "Sr")
	};
	const runs = rows.slice(headerRow + 1).flatMap((row) => {
		if (!isDistillateMeasurement(row, columns.id, columns.mass, columns.recovery)) return [];
		const id = String(row[columns.id] ?? "").trim();
		const mass = numberValue(row[columns.mass]);
		const recovery = numberValue(row[columns.recovery]);
		const time = numberValue(row[columns.time]);
		const conductivity = numberValue(row[columns.conductivity]);
		const conductivityUnit = String(row[columns.conductivityUnit] ?? "").toLowerCase();
		return [{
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
			conductivity: conductivityUnit.includes("µs") || conductivityUnit.includes("μs") ? conductivity / 1e3 : conductivity,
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
			electricalPower: columns.electricalPower === -1 ? 0 : numberValue(row[columns.electricalPower]),
			totalEnergy: columns.totalEnergy === -1 ? 0 : numberValue(row[columns.totalEnergy]),
			specificEnergy: columns.specificEnergy === -1 ? 0 : numberValue(row[columns.specificEnergy]),
			chemistry: {
				anions: [
					["Chloride (Cl⁻)", columns.chloride],
					["Sulfate (SO₄²⁻)", columns.sulfate],
					["Nitrate (NO₃⁻)", columns.nitrate],
					["Nitrite (NO₂⁻)", columns.nitrite],
					["Bromide (Br⁻)", columns.bromide]
				].map(([label, column]) => ({
					label,
					value: textValue(row[column])
				})),
				elements: [
					["Boron (B)", columns.boron],
					["Calcium (Ca)", columns.calcium],
					["Magnesium (Mg)", columns.magnesium],
					["Potassium (K)", columns.potassium],
					["Sodium (Na)", columns.sodium],
					["Strontium (Sr)", columns.strontium]
				].map(([label, column]) => ({
					label,
					value: textValue(row[column])
				}))
			}
		}];
	});
	if (runs.length === 0) throw new Error("No distillate records were found in Measurement Dataset.");
	return runs;
}
var workbookRuns;
var workbookEnergyPerformance = /* @__PURE__ */ new Map();
var demoResponse = async (data) => {
	await new Promise((resolve) => setTimeout(resolve, 450));
	return data;
};
var getPrediction = (input) => demoResponse(calculatePrediction(input));
var getDatasetRuns = () => {
	if (typeof window === "undefined") return demoResponse(dataset);
	workbookRuns ??= loadWorkbookRuns().catch((error) => {
		console.error("Using bundled fallback runs because the workbook could not be loaded.", error);
		return dataset;
	});
	return workbookRuns;
};
var getEnergyPerformance = (temperature = 70) => {
	if (typeof window === "undefined") return demoResponse(energyPerformance);
	if (!workbookEnergyPerformance.has(temperature)) workbookEnergyPerformance.set(temperature, loadWorkbookEnergyPerformance(temperature).catch((error) => {
		console.error("Using calculated fallback energy data because the workbook could not be loaded.", error);
		return energyPerformance;
	}));
	return workbookEnergyPerformance.get(temperature);
};
async function getChemistryResults(input) {
	if (input.chemistryGroup === "none") return [];
	return (await getDatasetRuns()).find((run) => run.temperature === input.temperature && run.time === input.time && run.plasma === (input.plasma ? "ON" : "OFF") && run.replicate === input.replicate)?.chemistry?.[input.chemistryGroup] ?? [];
}
var storageKey = "plasmaflow-research-settings";
var settingKeys = Object.keys(defaultResearchSettings);
var SettingsContext = (0, import_react.createContext)({
	settings: defaultResearchSettings,
	saveSettings: () => {},
	resetSettings: () => {}
});
var useResearchSettings = () => (0, import_react.useContext)(SettingsContext);
function ResearchSettingsProvider({ children }) {
	const [settings, setSettings] = (0, import_react.useState)(defaultResearchSettings);
	(0, import_react.useEffect)(() => {
		const stored = window.localStorage.getItem(storageKey);
		if (!stored) return;
		try {
			const parsed = JSON.parse(stored);
			const restored = { ...defaultResearchSettings };
			for (const key of settingKeys) {
				const value = parsed[key];
				if (typeof value === "number" && Number.isFinite(value) && value > 0) restored[key] = value;
			}
			setSettings(restored);
		} catch {
			window.localStorage.removeItem(storageKey);
		}
	}, []);
	function saveSettings(next) {
		setSettings(next);
		window.localStorage.setItem(storageKey, JSON.stringify(next));
	}
	function resetSettings() {
		setSettings(defaultResearchSettings);
		window.localStorage.setItem(storageKey, JSON.stringify(defaultResearchSettings));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsContext.Provider, {
		value: {
			settings,
			saveSettings,
			resetSettings
		},
		children
	});
}
var ModelContext = (0, import_react.createContext)({
	model: "XGBoost",
	setModel: () => {}
});
var useModel = () => (0, import_react.useContext)(ModelContext);
var navigation = [
	{
		to: "/",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/run-prediction",
		label: "Run prediction",
		icon: SlidersHorizontal
	},
	{
		to: "/run-history",
		label: "Run history",
		icon: History
	},
	{
		to: "/optimize-parameters",
		label: "Optimize parameters",
		icon: Trophy
	},
	{
		to: "/water-properties",
		label: "Water properties",
		icon: Droplets
	},
	{
		to: "/water-analysis",
		label: "Water analysis",
		icon: Beaker
	},
	{
		to: "/model-comparison",
		label: "Model comparison",
		icon: ChartNoAxesCombined
	},
	{
		to: "/plasma-benefit-map",
		label: "Plasma benefit map",
		icon: Grid2x2
	},
	{
		to: "/dataset-explorer",
		label: "Dataset explorer",
		icon: Database
	},
	{
		to: "/feature-importance",
		label: "Feature importance",
		icon: ChartBar
	},
	{
		to: "/constants",
		label: "Constants & assumptions",
		icon: ListChecks
	},
	{
		to: "/project-information",
		label: "Project information",
		icon: Info
	}
];
function DashboardShell({ children }) {
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const [model, setModel] = (0, import_react.useState)("XGBoost");
	const path = useRouterState({ select: (state) => state.location.pathname });
	const current = navigation.find((item) => item.to === path);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchSettingsProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModelContext.Provider, {
		value: {
			model,
			setModel
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: `sidebar ${collapsed ? "collapsed" : ""}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3 border-b px-5 h-[78px] no-underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-primary text-primary-foreground rounded-md p-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { size: 22 })
					}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-semibold text-base",
							children: ["Plasma", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: "Flow"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] text-muted-foreground mt-0.5",
							children: "DESALINATION RESEARCH"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 pt-7 pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow sidebar-label",
						children: "Research workspace"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "px-3",
					children: navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						title: item.label,
						className: `nav-item ${path === item.to ? "active" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 18 }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sidebar-label text-[13px]",
							children: item.label
						})]
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 border-t pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-primary bg-accent rounded-full w-8 h-8 flex items-center justify-center font-semibold text-xs",
							children: "HB"
						}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sidebar-label",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium",
								children: "HBKU Research"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-muted-foreground",
								children: "QEERI · QCRI"
							})]
						})]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `app-main ${collapsed ? "collapsed" : ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "h-[78px] border-b flex items-center justify-between px-5 md:px-9 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							title: collapsed ? "Expand navigation" : "Collapse navigation",
							"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
							onClick: () => setCollapsed(!collapsed),
							children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftOpen, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftClose, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground hidden sm:block",
							children: "Workspace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							size: 13,
							className: "text-muted-foreground hidden sm:block"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: current?.label })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "badge",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot" }), "Demo mode"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						asChild: true,
						title: "Project information",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/project-information",
							"aria-label": "Project information",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {})
						})
					})]
				})]
			}), children]
		})]
	}) });
}
function ModelSelect() {
	const { model, setModel } = useModel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		"aria-label": "Selected model",
		className: "control text-xs",
		value: model,
		onChange: (e) => {
			const selected = models.find((m) => m === e.target.value);
			if (selected) setModel(selected);
		},
		children: models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: m }, m))
	});
}
function Page({ title, subtitle, children, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "page-wrap",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-7 flex flex-wrap justify-between items-start gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow mb-2",
						children: "SOLAR-ASSISTED · PLASMA-ENHANCED"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-2 text-sm",
						children: subtitle
					})
				] }), action]
			}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Energy-Smart Solar-Assisted Plasma Technology",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden lg:inline",
						children: "for Sustainable Water Desalination and Brine Valorization"
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/project-information",
					className: "flex items-center gap-1 text-primary",
					children: ["Project information", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 12 })]
				})]
			})
		]
	});
}
var pageHead = (title, description) => ({ meta: [
	{ title: `${title} | PlasmaFlow Research` },
	{
		name: "description",
		content: description
	},
	{
		property: "og:title",
		content: `${title} | PlasmaFlow Research`
	},
	{
		property: "og:description",
		content: description
	},
	{
		property: "og:type",
		content: "website"
	},
	{
		name: "twitter:card",
		content: "summary_large_image"
	}
] });
//#endregion
export { recoveryEffects as C, useResearchSettings as E, predictionTimes as S, useModel as T, getPrediction as _, calculatePrediction as a, performance as b, constants as c, defaultResearchSettings as d, energyPerformance as f, getEnergyPerformance as g, getDatasetRuns as h, Page as i, dataset as l, getChemistryResults as m, DashboardShell as n, chemistryAnalytes as o, evaporationEffects as p, ModelSelect as r, chemistryGroups as s, Button as t, defaultInputs as u, modelData as v, targets as w, predictionLabel as x, pageHead as y };
