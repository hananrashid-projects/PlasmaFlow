import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { C as Database, O as ChartNoAxesCombined, T as ChevronRight, b as FlaskConical, d as PanelLeftClose, g as LayoutDashboard, j as ArrowUpRight, k as ChartBar, m as ListChecks, s as SlidersHorizontal, u as PanelLeftOpen, v as Info, w as CircleQuestionMark, x as Droplets, y as Grid2x2 } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-CtZUngXU.js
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
	voltage: 12e3,
	power: 30,
	salinity: 35,
	gap: 5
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
var defaultInputs = {
	...defaultResearchSettings,
	model: "XGBoost",
	temperature: 70,
	time: 90,
	plasma: true,
	target: "Recovery (%)"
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
	return {
		recovery,
		mass,
		rate: mass / input.time,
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
		tension: plasma ? 65.4 + replicate * .3 : 71.2 + replicate * .2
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
function numberValue(value) {
	const number = typeof value === "number" ? value : Number(value);
	return Number.isFinite(number) ? number : 0;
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
	const columns = {
		id: columnIndex(headers, "Run ID"),
		condition: columnIndex(headers, "Condition ID"),
		plasma: columnIndex(headers, "Plasma"),
		replicate: columnIndex(headers, "Replicate"),
		temperature: columnIndex(headers, "Target T (°C)"),
		time: columnIndex(headers, "Time (min)"),
		sample: columnIndex(headers, "Sample"),
		mass: columnIndex(headers, "Condensate mass (g)"),
		recovery: columnIndex(headers, "Process recovery (%)"),
		ph: columnIndex(headers, "pH Avg"),
		orp: columnIndex(headers, "ORP Avg (mV)"),
		conductivity: columnIndex(headers, "Cond. Avg"),
		conductivityUnit: columnIndex(headers, "Unit"),
		tension: columnIndex(headers, "SFT Avg (mN/m)")
	};
	const runs = rows.slice(headerRow + 1).flatMap((row) => {
		const id = String(row[columns.id] ?? "").trim();
		const sample = String(row[columns.sample] ?? "").trim().toLowerCase();
		if (!/^R\d+$/.test(id) || sample !== "distillate") return [];
		const mass = numberValue(row[columns.mass]);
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
			recovery: numberValue(row[columns.recovery]),
			rate: time ? mass / time : 0,
			ph: numberValue(row[columns.ph]),
			orp: numberValue(row[columns.orp]),
			conductivity: conductivityUnit.includes("µs") || conductivityUnit.includes("μs") ? conductivity / 1e3 : conductivity,
			tension: numberValue(row[columns.tension])
		}];
	});
	if (runs.length === 0) throw new Error("No distillate records were found in Measurement Dataset.");
	return runs;
}
var workbookRuns;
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
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		to: "/run-prediction",
		label: "Run prediction",
		icon: SlidersHorizontal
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-label border-t pt-5 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
								size: 15,
								className: "text-teal"
							}), "Research prototype"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground leading-relaxed mt-2",
							children: [
								"Experimental data · Demo models",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"No live plant connection"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
					})]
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
export { predictionTimes as _, calculatePrediction as a, useModel as b, defaultInputs as c, getDatasetRuns as d, getPrediction as f, predictionLabel as g, performance as h, Page as i, defaultResearchSettings as l, pageHead as m, DashboardShell as n, constants as o, modelData as p, ModelSelect as r, dataset as s, Button as t, evaporationEffects as u, recoveryEffects as v, useResearchSettings as x, targets as y };
