import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as Check, C as FlaskConical, F as ArrowRight, N as Beaker, P as ArrowUpRight, T as Download, _ as Leaf, a as Timer, b as Info, c as Sparkles, d as Play, h as LoaderCircle, i as Trash2, j as ChartNoAxesCombined, k as ChevronDown, l as SlidersHorizontal, m as Microscope, o as Thermometer, r as TriangleAlert, s as Sun, t as Zap, u as RotateCcw, w as Droplets, x as History, y as Layers } from "../_libs/lucide-react.mjs";
import { C as recoveryEffects, E as useResearchSettings, S as predictionTimes, T as useModel, _ as getPrediction, a as calculatePrediction, b as performance, c as constants, d as defaultResearchSettings, f as energyPerformance, g as getEnergyPerformance, h as getDatasetRuns, i as Page, l as dataset, m as getChemistryResults, o as chemistryAnalytes, p as evaporationEffects, r as ModelSelect, s as chemistryGroups, t as Button, u as defaultInputs, v as modelData, w as targets, x as predictionLabel } from "./shell-Cz4uq9c-.mjs";
import { S as Legend, _ as PolarGrid, a as LineChart, b as ResponsiveContainer, c as Scatter, d as ReferenceLine, f as Bar, g as PolarRadiusAxis, h as PolarAngleAxis, i as BarChart, l as Line, m as Pie, n as RadarChart, o as YAxis, p as Radar, r as PieChart, s as XAxis, t as ScatterChart, u as CartesianGrid, v as LabelList, x as Tooltip, y as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-BIpkzMKJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PerformanceChart({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				barGap: 6,
				margin: {
					top: 12,
					right: 10,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "time",
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false,
						tickFormatter: (v) => `${v}%`,
						domain: [0, 70],
						width: 44
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						formatter: (value) => `${value.toFixed(2)}%`,
						cursor: { fill: "var(--muted)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						name: "Plasma OFF",
						dataKey: "off",
						fill: "var(--blue)",
						radius: [
							3,
							3,
							0,
							0
						],
						maxBarSize: 32
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						name: "Plasma ON",
						dataKey: "on",
						fill: "var(--teal)",
						radius: [
							3,
							3,
							0,
							0
						],
						maxBarSize: 32
					})
				]
			})
		})
	});
}
function EnergyChart({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				barGap: 6,
				margin: {
					top: 12,
					right: 10,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "time",
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false,
						tickFormatter: (value) => `${value.toFixed(2)}`,
						width: 44
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						formatter: (value) => `${value.toFixed(1)} kJ`,
						cursor: { fill: "var(--muted)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						name: "Plasma OFF",
						dataKey: "off",
						fill: "var(--blue)",
						radius: [
							3,
							3,
							0,
							0
						],
						maxBarSize: 32,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
							dataKey: "off",
							position: "top",
							formatter: (value) => value.toFixed(1),
							fontSize: 11
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						name: "Plasma ON",
						dataKey: "on",
						fill: "var(--teal)",
						radius: [
							3,
							3,
							0,
							0
						],
						maxBarSize: 32,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
							dataKey: "on",
							position: "top",
							formatter: (value) => value.toFixed(1),
							fontSize: 11
						})
					})
				]
			})
		})
	});
}
function WaterPropertyChart({ label, unit, decimals, off, on, visualization = "bar", showPercentage = true }) {
	const data = [{
		state: "Plasma OFF",
		value: off,
		fill: "var(--blue)"
	}, {
		state: "Plasma ON",
		value: on,
		fill: "var(--teal)"
	}];
	const percentageChange = off === 0 ? void 0 : (on - off) / off * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "chart-box flex items-stretch gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full min-w-0 flex-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: visualization === "pie" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => value.toFixed(decimals) + (unit ? " " + unit : "") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
						verticalAlign: "bottom",
						height: 30
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
						data,
						dataKey: "value",
						nameKey: "state",
						cx: "50%",
						cy: "45%",
						outerRadius: "70%",
						label: ({ value }) => value.toFixed(decimals),
						children: data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: item.fill }, item.state))
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
					data,
					margin: {
						top: 24,
						right: 14,
						left: 0,
						bottom: 0
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							vertical: false,
							stroke: "var(--border)",
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "state",
							axisLine: false,
							tickLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							axisLine: false,
							tickLine: false,
							width: 46
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => value.toFixed(decimals) + (unit ? " " + unit : "") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Bar, {
							dataKey: "value",
							name: label,
							radius: [
								3,
								3,
								0,
								0
							],
							maxBarSize: 62,
							children: [data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: item.fill }, item.state)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabelList, {
								dataKey: "value",
								position: "top",
								formatter: (value) => value.toFixed(decimals),
								fontSize: 11
							})]
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-24 shrink-0 border-l pl-3 flex flex-col justify-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] uppercase tracking-wide text-muted-foreground",
					children: showPercentage ? "ON vs OFF" : "Δ pH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg font-semibold mt-1",
					style: { color: percentageChange !== void 0 && percentageChange < 0 ? "var(--blue)" : "var(--teal)" },
					children: showPercentage ? percentageChange === void 0 ? "N/A" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						percentageChange >= 0 ? "+" : "",
						percentageChange.toFixed(1),
						"%"
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [on - off >= 0 ? "+" : "", (on - off).toFixed(decimals)] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] text-muted-foreground mt-1",
					children: showPercentage ? percentageChange === void 0 ? "No OFF baseline" : percentageChange >= 0 ? "increase" : "decrease" : "pH units"
				})
			]
		})]
	});
}
function Heatmap({ rate = false, compact = false }) {
	const data = rate ? evaporationEffects : recoveryEffects;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compact ? "p-5" : "p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "heat-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] text-muted-foreground",
					children: "°C / min"
				}),
				constants.times.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-center text-[11px] text-muted-foreground pb-2",
					children: [t, " min"]
				}, t)),
				data.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "contents",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [constants.temperatures[i], " °C"]
					}), row.map((v, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `heat-cell heat-${v > (rate ? .8 : 9) ? 5 : v > (rate ? .6 : 7) ? 4 : v > (rate ? .25 : 5) ? 3 : v > (rate ? .2 : 3.5) ? 2 : 1}`,
						title: `${constants.temperatures[i]} °C, ${constants.times[j]} min: +${v} ${rate ? "g/min" : "percentage points"}`,
						tabIndex: 0,
						children: ["+", v.toFixed(rate ? 3 : 2)]
					}, j))]
				}, i))
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between mt-4 text-[10px] text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rate ? "g/min increase" : "Percentage-point increase" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Low" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "heat-key" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "High" })
				]
			})]
		})]
	});
}
function MetricChart({ data, metric, selected }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box chart-tall",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				margin: {
					left: 0,
					right: 20,
					top: 10,
					bottom: 15
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "short",
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: metric === "r2" ? "recoveryR2" : "recoveryMae",
						name: metric === "r2" ? "Recovery R²" : "Recovery MAE (pp)",
						fill: "var(--blue)",
						radius: [
							3,
							3,
							0,
							0
						],
						children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { opacity: d.name === selected ? 1 : .45 }, d.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: metric === "r2" ? "rateR2" : "rateMae",
						name: metric === "r2" ? "Evaporation-rate R²" : "Evaporation-rate MAE (g/min)",
						fill: "var(--teal)",
						radius: [
							3,
							3,
							0,
							0
						],
						children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { opacity: d.name === selected ? 1 : .45 }, d.name))
					})
				]
			})
		})
	});
}
function ImportanceChart({ values }) {
	const data = [
		"Temperature",
		"Run time",
		"Plasma ON/OFF"
	].map((name, i) => ({
		name,
		value: values[i] ?? 0
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box chart-tall",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				layout: "vertical",
				data,
				margin: {
					left: 35,
					right: 40,
					top: 25,
					bottom: 20
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						horizontal: false,
						stroke: "var(--border)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						type: "number",
						domain: [0, 60],
						tickFormatter: (v) => `${v}%`,
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						type: "category",
						dataKey: "name",
						axisLine: false,
						tickLine: false,
						width: 100
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => `${v}%` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "value",
						name: "Relative importance",
						fill: "var(--teal)",
						barSize: 34,
						radius: [
							0,
							4,
							4,
							0
						],
						children: data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: i === 1 ? "var(--blue)" : i === 2 ? "var(--green)" : "var(--teal)" }, d.name))
					})
				]
			})
		})
	});
}
var axisLabels = {
	temperature: "Temperature (°C)",
	time: "Run time (min)",
	mass: "Condensate mass (g)",
	recovery: "Recovery (%)",
	rate: "Evaporation rate (g/min)",
	ph: "pH",
	orp: "ORP (mV)",
	conductivity: "Conductivity (mS/cm)",
	tension: "Surface tension (mN/m)"
};
function DatasetScatter({ runs, x, y }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box chart-tall",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScatterChart, {
				margin: {
					right: 25,
					bottom: 25,
					left: 8,
					top: 10
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: x,
						type: "number",
						name: axisLabels[x],
						domain: ["auto", "auto"],
						label: {
							value: axisLabels[x],
							position: "bottom",
							offset: 4,
							fill: "var(--muted-foreground)",
							fontSize: 11
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						dataKey: y,
						type: "number",
						name: axisLabels[y],
						domain: ["auto", "auto"],
						width: 45
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { cursor: { strokeDasharray: "3 3" } }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
						verticalAlign: "top",
						height: 30
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
						name: "Plasma OFF",
						data: runs.filter((r) => r.plasma === "OFF"),
						fill: "var(--blue)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
						name: "Plasma ON",
						data: runs.filter((r) => r.plasma === "ON"),
						fill: "var(--teal)"
					})
				]
			})
		})
	});
}
function ReplicateChart({ runs, variable }) {
	const data = runs.map((r) => ({
		id: r.id,
		value: r[variable],
		condition: r.condition
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data,
				margin: {
					left: 0,
					right: 20,
					bottom: 5,
					top: 10
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--border)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "id",
						hide: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false,
						width: 45
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						labelFormatter: (_, payload) => payload[0]?.payload?.id ?? "",
						formatter: (v) => v.toFixed(variable === "rate" ? 3 : 2)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
						y: 0,
						stroke: "var(--border)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						dataKey: "value",
						name: axisLabels[variable],
						stroke: "var(--teal)",
						strokeWidth: 1.5,
						dot: {
							r: 3,
							fill: "var(--teal)"
						}
					})
				]
			})
		})
	});
}
var historyMetricLabels = {
	recovery: "Recovery (%)",
	mass: "Condensate mass (g)",
	rate: "Evaporation rate (g/min)",
	ph: "pH",
	orp: "ORP (mV)",
	conductivity: "Conductivity (mS/cm)",
	tension: "Surface tension (mN/m)"
};
var historyMetricDecimals = {
	recovery: 2,
	mass: 1,
	rate: 3,
	ph: 2,
	orp: 0,
	conductivity: 2,
	tension: 1
};
function PredictionHistoryChart({ runs, metric, chart }) {
	const sortedRuns = [...runs].sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
	const data = sortedRuns.map((run, index) => ({
		name: `${run.inputs.temperature}° · ${run.inputs.time}m · ${run.inputs.plasma ? "ON" : "OFF"}`,
		value: run.result[metric],
		time: run.inputs.time,
		plasma: run.inputs.plasma,
		detail: `Prediction ${index + 1}: ${run.inputs.model}, ${run.inputs.temperature} °C, ${run.inputs.time} min, plasma ${run.inputs.plasma ? "ON" : "OFF"}`,
		savedAt: new Date(run.createdAt).toLocaleString()
	}));
	const chartProps = {
		data,
		margin: {
			left: 0,
			right: 24,
			top: 16,
			bottom: 14
		}
	};
	const radarMetrics = [
		"recovery",
		"mass",
		"rate",
		"ph",
		"orp",
		"conductivity",
		"tension"
	];
	const metricMaximums = Object.fromEntries(radarMetrics.map((key) => [key, Math.max(...sortedRuns.map((run) => Math.abs(run.result[key])), 1)]));
	const radarData = radarMetrics.map((key) => ({
		metric: historyMetricLabels[key],
		...Object.fromEntries(sortedRuns.map((run, index) => [`run-${index}`, run.result[key] / metricMaximums[key] * 100]))
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chart-box chart-tall",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: chart === "bar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				...chartProps,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						axisLine: false,
						tickLine: false,
						interval: 0,
						angle: -18,
						textAnchor: "end",
						height: 54
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false,
						width: 48
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						labelFormatter: (_, payload) => payload[0]?.payload?.detail ?? "",
						formatter: (value) => `${value.toFixed(historyMetricDecimals[metric])} ${historyMetricLabels[metric].match(/\((.*)\)/)?.[1] ?? ""}`.trim()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "value",
						name: historyMetricLabels[metric],
						fill: "var(--teal)",
						radius: [
							3,
							3,
							0,
							0
						]
					})
				]
			}) : chart === "line" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				...chartProps,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						axisLine: false,
						tickLine: false,
						interval: 0,
						angle: -18,
						textAnchor: "end",
						height: 54
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						axisLine: false,
						tickLine: false,
						width: 48
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						labelFormatter: (_, payload) => payload[0]?.payload?.detail ?? "",
						formatter: (value) => `${value.toFixed(historyMetricDecimals[metric])} ${historyMetricLabels[metric].match(/\((.*)\)/)?.[1] ?? ""}`.trim()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						dataKey: "value",
						name: historyMetricLabels[metric],
						stroke: "var(--teal)",
						strokeWidth: 2,
						dot: {
							r: 4,
							fill: "var(--teal)"
						}
					})
				]
			}) : chart === "pie" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					labelFormatter: (_, payload) => payload[0]?.payload?.detail ?? "",
					formatter: (value) => `${value.toFixed(historyMetricDecimals[metric])} ${historyMetricLabels[metric].match(/\((.*)\)/)?.[1] ?? ""}`.trim()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
					verticalAlign: "bottom",
					height: 44
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
					data,
					dataKey: "value",
					nameKey: "name",
					name: historyMetricLabels[metric],
					cx: "50%",
					cy: "45%",
					outerRadius: 105,
					label: ({ name, percent }) => `${name}: ${Math.round((percent ?? 0) * 100)}%`,
					children: data.map((point, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: [
						"var(--teal)",
						"var(--blue)",
						"var(--green)",
						"#7c5ce7",
						"#e28f3f"
					][index % 5] }, point.detail))
				})
			] }) : chart === "scatter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScatterChart, {
				margin: {
					left: 8,
					right: 24,
					top: 16,
					bottom: 26
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--border)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "time",
						type: "number",
						name: "Run time",
						axisLine: false,
						tickLine: false,
						label: {
							value: "Run time (min)",
							position: "bottom",
							offset: 8,
							fill: "var(--muted-foreground)",
							fontSize: 11
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						dataKey: "value",
						type: "number",
						name: historyMetricLabels[metric],
						axisLine: false,
						tickLine: false,
						width: 48
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						labelFormatter: (_, payload) => payload[0]?.payload?.detail ?? "",
						formatter: (value) => `${value.toFixed(historyMetricDecimals[metric])} ${historyMetricLabels[metric].match(/\((.*)\)/)?.[1] ?? ""}`.trim()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
						verticalAlign: "top",
						height: 30
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
						name: "Plasma OFF",
						data: data.filter((point) => !point.plasma),
						fill: "var(--blue)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
						name: "Plasma ON",
						data: data.filter((point) => point.plasma),
						fill: "var(--teal)"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
				outerRadius: 118,
				data: radarData,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "var(--border)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
						dataKey: "metric",
						tick: {
							fill: "var(--muted-foreground)",
							fontSize: 11
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, {
						angle: 30,
						domain: [0, 100],
						tick: false,
						axisLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
						verticalAlign: "bottom",
						height: 48
					}),
					data.map((run, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
						name: run.name,
						dataKey: `run-${index}`,
						stroke: [
							"var(--teal)",
							"var(--blue)",
							"var(--green)",
							"#7c5ce7",
							"#e28f3f"
						][index % 5],
						fill: [
							"var(--teal)",
							"var(--blue)",
							"var(--green)",
							"#7c5ce7",
							"#e28f3f"
						][index % 5],
						fillOpacity: .16
					}, run.detail))
				]
			})
		})
	});
}
var storageKey = "plasmaflow-prediction-history";
var maximumStoredRuns = 100;
function getPredictionHistory() {
	if (typeof window === "undefined") return [];
	try {
		const stored = window.localStorage.getItem(storageKey);
		const parsed = stored ? JSON.parse(stored) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function savePredictionRun(inputs, result) {
	const run = {
		id: `prediction-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		inputs: { ...inputs },
		result: { ...result }
	};
	if (typeof window === "undefined") return run;
	try {
		window.localStorage.setItem(storageKey, JSON.stringify([run, ...getPredictionHistory()].slice(0, maximumStoredRuns)));
	} catch {}
	return run;
}
function clearPredictionHistory() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(storageKey);
	} catch {}
}
var Note = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "info-band flex gap-3",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
		size: 16,
		className: "shrink-0 mt-0.5"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })]
});
var PanelTitle = ({ title, note, action }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "panel-head",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "section-note",
		children: note
	})] }), action]
});
function Overview() {
	const [dashboardEnergy, setDashboardEnergy] = (0, import_react.useState)(energyPerformance);
	const [energyTemperature, setEnergyTemperature] = (0, import_react.useState)(70);
	(0, import_react.useEffect)(() => {
		let active = true;
		getEnergyPerformance(energyTemperature).then((data) => {
			if (active) setDashboardEnergy(data);
		});
		return () => {
			active = false;
		};
	}, [energyTemperature]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Plasma-Assisted Desalination Decision Dashboard",
		subtitle: "Experimental analysis and ML-assisted process optimization",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/run-prediction",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 }), "Run prediction"]
			})
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6",
				children: [
					{
						label: "Experimental runs",
						value: "54",
						detail: "Across the complete operating grid",
						icon: Beaker
					},
					{
						label: "Operating conditions",
						value: "18",
						detail: "Temperature × time × plasma state",
						icon: Layers
					},
					{
						label: "Temperature range",
						value: "65–75",
						unit: "°C",
						detail: "65, 70 and 75 °C",
						icon: Thermometer
					},
					{
						label: "Run time range",
						value: "60–120",
						unit: "min",
						detail: "60, 90 and 120 minutes",
						icon: Timer
					}
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stat",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, {
							size: 18,
							className: "stat-icon"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground pr-5",
							children: s.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-value",
							children: [s.value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground font-normal ml-2",
								children: s.unit
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground leading-relaxed",
							children: s.detail
						})
					]
				}, s.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-x-7 gap-y-2 text-xs text-muted-foreground mb-7 px-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							size: 13,
							className: "text-teal"
						}), "3 replicates per condition"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, {
							size: 13,
							className: "text-teal"
						}), "500 mL initial water volume"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
							size: 13,
							className: "text-teal"
						}), "Plasma OFF / ON"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
							size: 13,
							className: "text-teal"
						}), "Lab-scale experimental grid"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
							title: "Recovery across run times",
							note: "Illustrative condition means at 70 °C",
							action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "badge",
								children: "Demo data"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-5 px-6 mt-4 text-[11px] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex gap-2 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 bg-blue rounded-sm" }), "Plasma OFF"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex gap-2 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 bg-teal rounded-sm" }), "Plasma ON"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PerformanceChart, { data: performance }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-6 py-4 border-t text-[11px] text-muted-foreground",
							children: "Recovery = condensate mass / initial water mass × 100"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
							title: "Where plasma makes a difference",
							note: "Plasma increase in recovery · percentage points",
							action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/plasma-benefit-map",
								title: "Open plasma benefit map",
								"aria-label": "Open plasma benefit map",
								className: "text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, { compact: true }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-5 mb-5 bg-muted rounded-md p-3 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								size: 17,
								className: "text-teal shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-medium",
										children: "Largest benefit at 60 minutes."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "The measured plasma effect decreases at longer run times."
									})
								]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Energy use with plasma ON vs OFF",
						note: `Mean recorded theoretical energy at ${energyTemperature} °C · three replicates per condition`,
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field min-w-28",
							children: ["Temperature", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "control",
								value: energyTemperature,
								onChange: (event) => setEnergyTemperature(Number(event.target.value)),
								children: constants.temperatures.map((temperature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: temperature,
									children: [temperature, " °C"]
								}, temperature))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyChart, { data: dashboardEnergy }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-6 py-4 border-t text-[11px] text-muted-foreground",
						children: "Every bar is the average of its three workbook replicates; labels show the mean energy in kJ."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From experiment to decision" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-muted-foreground hidden sm:block",
						children: "Experimental workflow"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "workflow flex items-center gap-3",
					children: [
						{
							title: "Operating inputs",
							note: "Temperature, time, plasma",
							icon: SlidersHorizontal
						},
						{
							title: "Model selection",
							note: "Seven prediction approaches",
							icon: ChartNoAxesCombined
						},
						{
							title: "Prediction",
							note: "Recovery & evaporation",
							icon: Sparkles
						},
						{
							title: "Performance & effects",
							note: "Compare ON vs OFF",
							icon: ChartNoAxesCombined
						}
					].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contents",
						children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							size: 16,
							className: "workflow-arrow text-muted-foreground shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "workflow-node",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "workflow-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 18 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: item.note
							})] })]
						})]
					}, item.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-[1.6fr_1fr] gap-6 mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3",
						children: "A research-led approach to water recovery"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm leading-7 max-w-3xl",
						children: "Exploring the intersection of plasma technology, thermal desalination and machine learning to support energy-smart water treatment and brine valorization."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-6 mt-4 font-semibold text-muted-foreground text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "QEERI" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "QCRI" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HBKU" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-normal self-center",
								children: "RESEARCH COLLABORATION"
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-medium",
					children: "Research prototype, not a live system."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "All model outputs are demo predictions until backend connection. No live plant or database is connected."
				})] })]
			})
		]
	});
}
function Toggle({ on, onChange, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: on ? "default" : "outline",
		size: "sm",
		role: "switch",
		"aria-checked": on,
		onClick: () => onChange(!on),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${on ? "bg-primary-foreground" : "bg-muted-foreground"}` }),
			label,
			": ",
			on ? "ON" : "OFF"
		]
	});
}
function PredictionResults({ result, plasma, target, chemistryGroup, chemistry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-between mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "badge",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 12 }),
					"Plasma ",
					plasma ? "ON" : "OFF"
				]
			})
		}),
		chemistryGroup !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-medium mb-3",
				children: [chemistryGroup === "anions" ? "IC – anions" : "ICP-OES – elements", " · recorded dataset values (mg/L)"]
			}), chemistry.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
				children: chemistry.map((reading) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-muted p-3 rounded-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: reading.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold mt-1",
						children: [reading.value, " mg/L"]
					})]
				}, reading.label))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-note",
				children: "No matching chemistry record for this operating point."
			})]
		}),
		chemistryGroup === "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid sm:grid-cols-2 gap-3",
			children: targets.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `p-4 rounded-md ${target === item.label ? "bg-accent" : "bg-muted"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: item.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-2xl font-semibold mt-2",
					children: [result[item.key].toFixed(item.decimals), item.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted-foreground font-normal ml-2",
						children: item.unit
					})]
				})]
			}, item.key))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-[11px] text-muted-foreground mt-4",
			children: [
				"Placeholder uncertainty: ±",
				result.uncertainty.toFixed(2),
				" pp recovery. Not a calibrated interval."
			]
		})] })
	] });
}
function Prediction() {
	const { model, setModel } = useModel();
	const { settings } = useResearchSettings();
	const [inputs, setInputs] = (0, import_react.useState)({
		...defaultInputs,
		...settings
	});
	const [compare, setCompare] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("empty");
	const [error, setError] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const [other, setOther] = (0, import_react.useState)(null);
	const [chemistry, setChemistry] = (0, import_react.useState)([]);
	const [otherChemistry, setOtherChemistry] = (0, import_react.useState)([]);
	const selected = modelData.find((m) => m.name === model) ?? modelData[0];
	(0, import_react.useEffect)(() => {
		setInputs((current) => ({
			...current,
			...settings
		}));
	}, [settings]);
	(0, import_react.useEffect)(() => {
		const point = {
			...inputs,
			model
		};
		setResult((previous) => previous ? calculatePrediction(point) : null);
		setOther((previous) => previous ? calculatePrediction({
			...point,
			plasma: !point.plasma
		}) : null);
		setStatus((previous) => previous === "ready" ? "ready" : "empty");
	}, [inputs, model]);
	(0, import_react.useEffect)(() => {
		if (status !== "ready" || inputs.chemistryGroup === "none") {
			setChemistry([]);
			setOtherChemistry([]);
			return;
		}
		let active = true;
		const point = {
			...inputs,
			model
		};
		Promise.all([getChemistryResults(point), getChemistryResults({
			...point,
			plasma: !point.plasma
		})]).then(([current, comparison]) => {
			if (active) {
				setChemistry(current);
				setOtherChemistry(comparison);
			}
		});
		return () => {
			active = false;
		};
	}, [
		inputs,
		model,
		status
	]);
	const update = (key, value) => setInputs((prev) => ({
		...prev,
		[key]: value
	}));
	async function predict() {
		setStatus("loading");
		try {
			const point = {
				...inputs,
				model
			};
			const [a, b] = await Promise.all([getPrediction(point), getPrediction({
				...point,
				plasma: !point.plasma
			})]);
			setResult(a);
			setOther(b);
			savePredictionRun(point, a);
			setStatus("ready");
		} catch (e) {
			setError(e instanceof Error ? e.message : "Prediction unavailable. Please try again.");
			setStatus("error");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Run prediction",
		subtitle: "Explore an operating point and compare plasma-assisted performance.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "badge",
				children: "Demo mode · No live connection"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/run-history",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {}), "Run history"]
				})
			})]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Operating inputs",
					note: "Within the tested experimental range",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start gap-2 text-xs font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Plasma state" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Plasma",
							on: inputs.plasma,
							onChange: (v) => update("plasma", v)
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 md:grid-cols-2 xl:grid-cols-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: ["Prediction model", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelSelect, {})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: ["Target", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										"aria-label": "Target",
										className: "control",
										value: inputs.target,
										onChange: (e) => {
											const selectedTarget = targets.find((item) => item.label === e.target.value);
											if (selectedTarget) update("target", selectedTarget.label);
										},
										children: targets.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.label,
											children: item.label
										}, item.key))
									})]
								}),
								[
									{
										key: "duty",
										label: "Duty cycle (%)",
										min: 0
									},
									{
										key: "frequency",
										label: "Frequency (kHz)",
										min: 0
									},
									{
										key: "replicate",
										label: "Replicate",
										min: 1
									}
								].map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "control w-full",
										type: "number",
										min: field.min,
										value: inputs[field.key],
										onChange: (e) => update(field.key, Number(e.target.value))
									})]
								}, field.key)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Target temperature",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											"aria-label": "Target temperature",
											className: "control",
											value: inputs.temperature,
											onChange: (e) => update("temperature", Number(e.target.value)),
											children: constants.temperatures.map((temperature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: temperature,
												children: [temperature, " °C"]
											}, temperature))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "section-note",
											children: "Choose one of the three tested set points."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Run time",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											"aria-label": "Run time",
											className: "control",
											value: inputs.time,
											onChange: (e) => update("time", Number(e.target.value)),
											children: predictionTimes.map((time) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: time,
												children: [time, " min"]
											}, time))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "section-note",
											children: "Every 5 min. Tested: 60, 90, 120; other choices are interpolated demo points."
										})
									]
								}),
								[
									{
										key: "gap",
										label: "Effective gap (mm)",
										min: 0
									},
									{
										key: "roomTemperature",
										label: "Room temperature (°C)",
										min: 0
									},
									{
										key: "heatCapacity",
										label: "Specific heat capacity (kJ/kg·K)",
										min: 0
									}
								].map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: "control w-full",
										type: "number",
										min: field.min,
										value: inputs[field.key],
										onChange: (e) => update(field.key, Number(e.target.value))
									})]
								}, field.key))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-muted p-3 rounded-md flex justify-between items-center gap-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Initial water volume"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [inputs.volume, " mL"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/constants",
									className: "text-primary",
									children: "Edit constants"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "border-t border-b py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
									className: "text-xs font-medium flex items-center justify-between cursor-pointer",
									children: ["Additional experimental parameters", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-note mb-3",
									children: "Secondary operating conditions. The visible protocol inputs above are used in the experiment record; the demo uses thermal and electrical values for derived energy outputs."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [
										{
											key: "voltage",
											label: "Applied voltage (kV)"
										},
										{
											key: "vacuum",
											label: "Target vacuum (inHg)"
										},
										{
											key: "power",
											label: "Electrical power (W)"
										},
										{
											key: "salinity",
											label: "Salinity (g/L)"
										}
									].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: [f.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "control w-full",
											type: "number",
											min: 0,
											value: inputs[f.key],
											onChange: (e) => update(f.key, Number(e.target.value))
										})]
									}, f.key))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full",
							onClick: predict,
							disabled: status === "loading",
							children: [status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), status === "loading" ? "Calculating…" : "Run demo prediction"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "w-full",
							onClick: () => {
								setInputs({
									...defaultInputs,
									...settings
								});
								setModel(defaultInputs.model);
								setCompare(false);
								setResult(null);
								setOther(null);
								setStatus("empty");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Reset inputs"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Prediction results",
						note: predictionLabel,
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-end justify-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "field min-w-48",
								children: ["Water chemistry analysis", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Water chemistry analysis",
									className: "control",
									value: inputs.chemistryGroup,
									onChange: (e) => {
										const chemistryGroup = e.target.value;
										update("chemistryGroup", chemistryGroup);
										update("analyte", chemistryAnalytes[chemistryGroup][0] ?? "");
									},
									children: chemistryGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: group.key,
										children: group.label
									}, group.key))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Compare ON vs OFF",
								on: compare,
								onChange: setCompare
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6",
						"aria-live": "polite",
						children: [
							status === "empty" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-h-64 flex flex-col items-center justify-center text-center bg-muted rounded-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										size: 28,
										className: "text-teal mb-4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Awaiting a demo prediction" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "section-note",
										children: [
											model,
											" · ",
											inputs.temperature,
											" °C · ",
											inputs.time,
											" min · Plasma",
											" ",
											inputs.plasma ? "ON" : "OFF"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "section-note mt-3",
										children: "Demo prediction until backend connection"
									})
								]
							}),
							status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-h-64 flex items-center justify-center gap-3 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "animate-spin",
									size: 20
								}), "Calculating demo results…"]
							}),
							status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "info-band text-destructive",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 20 }),
									error,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: predict,
										children: "Retry prediction"
									})
								]
							}),
							status === "ready" && result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `grid gap-5 ${compare ? "sm:grid-cols-2" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PredictionResults, {
										result,
										plasma: inputs.plasma,
										target: inputs.target,
										chemistryGroup: inputs.chemistryGroup,
										chemistry
									}), compare && other && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PredictionResults, {
										result: other,
										plasma: !inputs.plasma,
										target: inputs.target,
										chemistryGroup: inputs.chemistryGroup,
										chemistry: otherChemistry
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: model === "Mean baseline" ? "The mean baseline ignores plasma and operating conditions; it cannot estimate a plasma benefit." : "At this operating point, the illustrative demo predicts increased evaporation performance with plasma compared with the corresponding plasma-OFF condition." })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "section-note mt-3",
									children: [
										"Recorded operating conditions: replicate ",
										inputs.replicate,
										" · ",
										inputs.duty,
										"% duty · ",
										inputs.frequency,
										" kHz · ",
										inputs.voltage,
										" kV · ",
										inputs.gap,
										" mm effective gap · ",
										inputs.vacuum,
										" inHg · ",
										inputs.roomTemperature,
										" °C room temperature ·",
										" ",
										inputs.heatCapacity,
										" kJ/kg·K · ",
										inputs.power,
										" W · ",
										inputs.salinity,
										" g/L. Energy outputs use the recorded thermal and electrical settings; performance remains an illustrative demo model."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-note mt-2",
									children: "This prediction was saved to your browser's run history."
								})
							] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Selected model",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "badge",
							children: "Illustrative model"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-primary mb-4",
							children: model
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 gap-5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-1",
									children: "Validation method"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Leave-one-condition-out cross-validation" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-1",
									children: "Inputs used"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: model === "Mean baseline" ? "Training-set mean only" : "Temperature, run time, plasma ON/OFF; extended operating conditions are recorded for backend integration" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-1",
									children: "Strengths"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "leading-6",
									children: selected?.strength
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-1",
									children: "Limitations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "leading-6",
									children: selected?.limitation
								})] })
							]
						})]
					})]
				})]
			})]
		})
	});
}
function OptimizeParameters() {
	const { model } = useModel();
	const [objective, setObjective] = (0, import_react.useState)("recovery");
	const [hasGenerated, setHasGenerated] = (0, import_react.useState)(false);
	const ranked = constants.temperatures.flatMap((temperature) => constants.times.flatMap((time) => [false, true].map((plasma) => {
		return {
			temperature,
			time,
			plasma,
			...calculatePrediction({
				...defaultInputs,
				model,
				temperature,
				time,
				plasma
			})
		};
	}))).sort((a, b) => {
		if (objective === "efficiency") return a.specificEnergy - b.specificEnergy;
		return b[objective] - a[objective];
	});
	const selectedObjective = {
		recovery: {
			label: "Recovery",
			unit: "%",
			digits: 2,
			direction: "Highest"
		},
		rate: {
			label: "Evaporation rate",
			unit: "g/min",
			digits: 3,
			direction: "Highest"
		},
		efficiency: {
			label: "Specific energy consumption",
			unit: "kWh/kg",
			digits: 2,
			direction: "Lowest"
		}
	}[objective];
	const valueFor = (condition) => objective === "efficiency" ? condition.specificEnergy : condition[objective];
	const best = ranked[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Optimize parameters",
		subtitle: "Rank the tested operating conditions by the optimization objective.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelSelect, {}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4 mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-64",
						children: ["Optimize for", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control",
							value: objective,
							onChange: (event) => {
								setObjective(event.target.value);
								setHasGenerated(false);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "recovery",
									children: "Highest recovery"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "rate",
									children: "Highest evaporation rate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "efficiency",
									children: "Lowest specific energy consumption"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "h-14 px-10 text-base shadow-lg",
						onClick: () => setHasGenerated(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5" }), "Generate optimal results"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "badge",
						children: [
							selectedObjective.direction,
							" ",
							selectedObjective.label
						]
					})
				]
			}),
			!hasGenerated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel p-8 text-center mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-6 text-primary mx-auto mb-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Ready to find optimal conditions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-2",
						children: "Choose an objective, then generate the top tested operating conditions and their predicted results."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [best && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel border-2 border-primary mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Rank #1 · recommended operating condition",
					note: `Best predicted ${selectedObjective.label.toLowerCase()} across the tested grid.`,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge",
						children: "Top condition"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 xl:grid-cols-5 gap-4 p-6",
					children: [
						["Target temperature", `${best.temperature} °C`],
						["Experimental duration", `${best.time} min`],
						["Plasma state", best.plasma ? "ON" : "OFF"],
						[selectedObjective.label, `${valueFor(best).toFixed(selectedObjective.digits)} ${selectedObjective.unit}`],
						["Recovery", `${best.recovery.toFixed(2)} %`]
					].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-accent p-4 rounded-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-semibold mt-2",
							children: value
						})]
					}, label))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Top optimized conditions",
					note: "All rankings are limited to the measured temperature, duration, and plasma grid."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Rank" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Temperature" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Duration" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Plasma" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: selectedObjective.label }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Recovery" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Evaporation rate" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Specific energy" })
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ranked.slice(0, 10).map((condition, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: index === 0 ? "bg-accent font-semibold" : "",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: index === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge",
									children: "#1"
								}) : `#${index + 1}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [condition.temperature, " °C"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [condition.time, " min"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: condition.plasma ? "ON" : "OFF" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
									valueFor(condition).toFixed(selectedObjective.digits),
									" ",
									selectedObjective.unit
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [condition.recovery.toFixed(2), "%"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [condition.rate.toFixed(3), " g/min"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [condition.specificEnergy.toFixed(2), " kWh/kg"] })
							]
						}, `${condition.temperature}-${condition.time}-${condition.plasma}`)) })]
					})
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Rankings are illustrative demo predictions. They do not extrapolate beyond the tested 65–75 °C and 60–120 minute operating grid." })
			})
		]
	});
}
var waterProperties = [
	{
		key: "ph",
		label: "pH",
		unit: "",
		decimals: 2
	},
	{
		key: "orp",
		label: "ORP",
		unit: "mV",
		decimals: 1
	},
	{
		key: "conductivity",
		label: "Conductivity",
		unit: "mS/cm",
		decimals: 2
	},
	{
		key: "tension",
		label: "Surface tension",
		unit: "mN/m",
		decimals: 2
	}
];
var chemistryValue = (value) => {
	if (!value) return void 0;
	const numeric = Number.parseFloat(value.replace(/[^\d.-]/g, ""));
	return Number.isFinite(numeric) ? numeric : void 0;
};
var standardDeviation = (values) => {
	if (values.length < 2) return 0;
	const average = values.reduce((sum, value) => sum + value, 0) / values.length;
	return Math.sqrt(values.reduce((sum, value) => sum + (value - average) ** 2, 0) / (values.length - 1));
};
var waterAnalysisOutcomes = [
	{
		key: "ph",
		label: "pH",
		relevantLabels: ["Nitrate (NO₃⁻)", "Nitrite (NO₂⁻)"],
		context: "Derived H⁺ is shown separately because pH itself is a measure of hydrogen-ion activity."
	},
	{
		key: "orp",
		label: "ORP",
		relevantLabels: ["Nitrate (NO₃⁻)", "Nitrite (NO₂⁻)"],
		context: "pH/H⁺ influences electrode potential; nitrate and nitrite are the measured redox-active nitrogen species available in this dataset."
	},
	{
		key: "conductivity",
		label: "Conductivity",
		relevantLabels: [
			"Sodium (Na)",
			"Chloride (Cl⁻)",
			"Sulfate (SO₄²⁻)",
			"Calcium (Ca)",
			"Magnesium (Mg)",
			"Potassium (K)",
			"Nitrate (NO₃⁻)",
			"Nitrite (NO₂⁻)"
		],
		context: "Only charged dissolved species with plausible conductivity effects are included."
	}
];
var pearsonCorrelation = (pairs) => {
	if (pairs.length < 3) return void 0;
	const averageX = pairs.reduce((sum, pair) => sum + pair.x, 0) / pairs.length;
	const averageY = pairs.reduce((sum, pair) => sum + pair.y, 0) / pairs.length;
	const numerator = pairs.reduce((sum, pair) => sum + (pair.x - averageX) * (pair.y - averageY), 0);
	const xSpread = Math.sqrt(pairs.reduce((sum, pair) => sum + (pair.x - averageX) ** 2, 0));
	const ySpread = Math.sqrt(pairs.reduce((sum, pair) => sum + (pair.y - averageY) ** 2, 0));
	return xSpread && ySpread ? numerator / (xSpread * ySpread) : void 0;
};
var getIonAssociations = (runs, outcome) => {
	const associations = outcome.relevantLabels.flatMap((label) => {
		const pairs = runs.flatMap((run) => {
			const ionValue = chemistryValue([...run.chemistry?.anions ?? [], ...run.chemistry?.elements ?? []].find((item) => item.label === label)?.value);
			const outcomeValue = run[outcome.key];
			return ionValue === void 0 || !Number.isFinite(outcomeValue) ? [] : [{
				x: ionValue,
				y: outcomeValue
			}];
		});
		const correlation = pearsonCorrelation(pairs);
		return correlation === void 0 ? [] : [{
			label,
			correlation,
			relativeShare: 0,
			observations: pairs.length
		}];
	});
	const totalStrength = associations.reduce((sum, association) => sum + Math.abs(association.correlation), 0);
	return associations.map((association) => ({
		...association,
		relativeShare: totalStrength ? Math.abs(association.correlation) / totalStrength * 100 : 0
	})).sort((a, b) => b.relativeShare - a.relativeShare);
};
var getHydrogenIonSummary = (runs) => {
	const valuesFor = (plasma) => runs.filter((run) => run.plasma === plasma && run.ph > 0).map((run) => 10 ** -run.ph * 1e6);
	const average = (values) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : void 0;
	const offValues = valuesFor("OFF");
	const onValues = valuesFor("ON");
	return {
		off: average(offValues),
		on: average(onValues),
		offCount: offValues.length,
		onCount: onValues.length
	};
};
function WaterProperties() {
	const [runs, setRuns] = (0, import_react.useState)([]);
	const [status, setStatus] = (0, import_react.useState)("loading");
	const [temperature, setTemperature] = (0, import_react.useState)(70);
	const [time, setTime] = (0, import_react.useState)(90);
	const [propertyGroup, setPropertyGroup] = (0, import_react.useState)("water");
	const [visualization, setVisualization] = (0, import_react.useState)("bar");
	(0, import_react.useEffect)(() => {
		let active = true;
		getDatasetRuns().then((data) => {
			if (active) {
				setRuns(data);
				setStatus("ready");
			}
		}).catch(() => {
			if (active) setStatus("error");
		});
		return () => {
			active = false;
		};
	}, []);
	const selectedRuns = runs.filter((run) => run.temperature === temperature && run.time === time);
	const mean = (values) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
	const coreComparisons = waterProperties.map((property) => {
		const offValues = selectedRuns.filter((run) => run.plasma === "OFF").map((run) => run[property.key]);
		const onValues = selectedRuns.filter((run) => run.plasma === "ON").map((run) => run[property.key]);
		const off = mean(offValues);
		const on = mean(onValues);
		return {
			...property,
			off,
			on,
			offSd: standardDeviation(offValues),
			onSd: standardDeviation(onValues),
			change: on - off
		};
	});
	const chemistryGroup = propertyGroup === "water" ? void 0 : propertyGroup;
	const chemistryComparisons = chemistryGroup ? Array.from(new Set(selectedRuns.flatMap((run) => run.chemistry?.[chemistryGroup].map((reading) => reading.label) ?? []))).flatMap((label) => {
		const readingsFor = (plasma) => selectedRuns.filter((run) => run.plasma === plasma).flatMap((run) => run.chemistry?.[chemistryGroup].filter((reading) => reading.label === label).map((reading) => chemistryValue(reading.value)) ?? []).filter((value) => value !== void 0);
		const sourceValuesFor = (plasma) => selectedRuns.filter((run) => run.plasma === plasma).flatMap((run) => run.chemistry?.[chemistryGroup].filter((reading) => reading.label === label).map((reading) => reading.value) ?? []);
		const offValues = readingsFor("OFF");
		const onValues = readingsFor("ON");
		if ([...sourceValuesFor("OFF"), ...sourceValuesFor("ON")].some((value) => chemistryValue(value) === void 0) || !offValues.length || !onValues.length) return [{
			key: label,
			label,
			unit: "mg/L",
			decimals: 2,
			off: 0,
			on: 0,
			offSd: 0,
			onSd: 0,
			change: 0,
			unavailable: true
		}];
		const off = mean(offValues);
		const on = mean(onValues);
		return [{
			key: label,
			label,
			unit: "mg/L",
			decimals: 2,
			off,
			on,
			offSd: standardDeviation(offValues),
			onSd: standardDeviation(onValues),
			change: on - off
		}];
	}) : [];
	const comparisons = propertyGroup === "water" ? coreComparisons : chemistryComparisons;
	const groupTitle = propertyGroup === "water" ? "Observed plasma effect profile" : propertyGroup === "anions" ? "IC–anion effect profile" : "ICP-OES element effect profile";
	const largestDifference = comparisons.filter((property) => !property.unavailable).slice().sort((a, b) => Math.abs(b.change) - Math.abs(a.change))[0];
	const offCount = selectedRuns.filter((run) => run.plasma === "OFF").length;
	const onCount = selectedRuns.filter((run) => run.plasma === "ON").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Water properties",
		subtitle: "Compare measured distillate water properties with plasma OFF and ON.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "badge",
			children: "Measurement Dataset"
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-4 mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-36",
						children: ["Target temperature", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "control",
							value: temperature,
							onChange: (event) => setTemperature(Number(event.target.value)),
							children: constants.temperatures.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value,
								children: [value, " °C"]
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-36",
						children: ["Experimental duration", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "control",
							value: time,
							onChange: (event) => setTime(Number(event.target.value)),
							children: constants.times.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value,
								children: [value, " min"]
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-52",
						children: ["Measurement group", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control",
							value: propertyGroup,
							onChange: (event) => setPropertyGroup(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "water",
									children: "Core water properties"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "anions",
									children: "IC – anions (mg/L)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "elements",
									children: "ICP-OES – elements (mg/L)"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-40",
						children: ["Visualization", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control",
							value: visualization,
							onChange: (event) => setVisualization(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "bar",
								children: "Bar chart"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "pie",
								children: "Pie chart"
							})]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "badge",
				children: [
					offCount,
					" OFF and ",
					onCount,
					" ON replicates"
				]
			})]
		}), status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-12 flex gap-3 justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Loading measured water properties…"]
		}) : status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "The Measurement Dataset could not be loaded." }) : !selectedRuns.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "No measured water-property records match this operating condition." }) : !comparisons.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [
			"No comparable ",
			propertyGroup === "anions" ? "anion" : "element",
			" measurements are available at this condition."
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: groupTitle,
					note: "Mean ± sample SD of all available replicates at the selected operating condition."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 xl:grid-cols-4 gap-4 p-6",
					children: comparisons.map((property) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-muted p-4 rounded-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: property.label
							}),
							property.unavailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium mt-3",
								children: "Not available"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 mt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md border p-2",
									style: {
										backgroundColor: "color-mix(in srgb, var(--blue) 10%, transparent)",
										borderColor: "var(--blue)"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-semibold",
											style: { color: "var(--blue)" },
											children: "PLASMA OFF"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-semibold mt-1",
											children: [property.off.toFixed(property.decimals), property.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal ml-1",
												children: property.unit
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-muted-foreground mt-1",
											children: ["mean ± SD: ±", property.offSd.toFixed(property.decimals)]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md border p-2",
									style: {
										backgroundColor: "color-mix(in srgb, var(--teal) 12%, transparent)",
										borderColor: "var(--teal)"
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-semibold",
											style: { color: "var(--teal)" },
											children: "PLASMA ON"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-semibold mt-1",
											children: [property.on.toFixed(property.decimals), property.unit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-normal ml-1",
												children: property.unit
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-muted-foreground mt-1",
											children: ["mean ± SD: ±", property.onSd.toFixed(property.decimals)]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: [
									"Change (ON − OFF): ",
									property.change >= 0 ? "+" : "",
									property.change.toFixed(property.decimals),
									" ",
									property.unit
								]
							})] }),
							property.unavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-1",
								children: "One or more dataset values are N/A."
							})
						]
					}, property.key))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid xl:grid-cols-2 gap-6",
				children: comparisons.map((property) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: `${property.label}: Plasma OFF vs ON`,
						note: `Mean measured value · ${property.unit || "unitless"}`
					}), property.unavailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chart-box flex items-center justify-center p-6 text-sm text-muted-foreground",
						children: "Not available: this measurement contains an N/A dataset value."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaterPropertyChart, {
						...property,
						visualization,
						showPercentage: property.key !== "ph"
					})]
				}, property.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-6 mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Research interpretation",
						note: "Condition-specific comparison, not a causal claim."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 text-sm leading-7 text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"At ",
							temperature,
							" °C for ",
							time,
							" minutes, the selected comparison uses ",
							offCount,
							" ",
							"plasma-OFF and ",
							onCount,
							" plasma-ON replicate records. The largest displayed difference is",
							" ",
							largestDifference ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								largestDifference.label,
								" (",
								largestDifference.change >= 0 ? "+" : "",
								largestDifference.change.toFixed(largestDifference.decimals),
								" ",
								largestDifference.unit || "units",
								") versus plasma OFF."
							] }) : "not available because the selected measurements contain N/A values."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: "Use the charts to assess direction and magnitude alongside replicate counts. Additional replicates and uncertainty analysis are needed before attributing a change to plasma treatment."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-medium",
					children: "How to read this page."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-muted-foreground",
					children: [
						"Each blue/teal pair compares the same temperature and duration. The displayed values are directly averaged from the workbook's measured records, not model predictions.",
						propertyGroup === "water" && " pH is reported as an absolute ΔpH because pH is logarithmic; other linear measures use percentage change.",
						propertyGroup !== "water" && " Values reported as <x are plotted as x, so they should be treated as detection-limit bounds."
					]
				})] })]
			})
		] })]
	});
}
function WaterAnalysis() {
	const [analysisRuns, setAnalysisRuns] = (0, import_react.useState)([]);
	const [analysisStatus, setAnalysisStatus] = (0, import_react.useState)("loading");
	(0, import_react.useEffect)(() => {
		let active = true;
		getDatasetRuns().then((data) => {
			if (!active) return;
			setAnalysisRuns(data);
			setAnalysisStatus("ready");
		}).catch(() => {
			if (active) setAnalysisStatus("error");
		});
		return () => {
			active = false;
		};
	}, []);
	const hydrogenIon = getHydrogenIonSummary(analysisRuns);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Water analysis",
		subtitle: "Research interpretation of how plasma ON changes measured distillate properties.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "badge",
			children: "Evidence-led interpretation"
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Derived hydrogen-ion concentration (H⁺)",
					note: "Calculated per replicate from measured pH, then averaged; H⁺ was not independently measured."
				}), analysisStatus === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8 flex gap-3 justify-center text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin size-4" }), "Calculating H⁺ from pH…"]
				}) : analysisStatus === "error" || hydrogenIon.off === void 0 || hydrogenIon.on === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Hydrogen-ion concentration could not be calculated from the available pH records." })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-4 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md border p-5",
							style: {
								backgroundColor: "color-mix(in srgb, var(--blue) 10%, transparent)",
								borderColor: "var(--blue)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold",
									style: { color: "var(--blue)" },
									children: "PLASMA OFF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-2xl font-semibold mt-2",
									children: [
										hydrogenIon.off.toFixed(2),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-normal",
											children: "µmol/L"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-2",
									children: [
										(hydrogenIon.off * .001008).toFixed(4),
										" mg/L · n = ",
										hydrogenIon.offCount
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md border p-5",
							style: {
								backgroundColor: "color-mix(in srgb, var(--teal) 12%, transparent)",
								borderColor: "var(--teal)"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold",
									style: { color: "var(--teal)" },
									children: "PLASMA ON"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-2xl font-semibold mt-2",
									children: [
										hydrogenIon.on.toFixed(2),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-normal",
											children: "µmol/L"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-2",
									children: [
										(hydrogenIon.on * .001008).toFixed(4),
										" mg/L · n = ",
										hydrogenIon.onCount
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-muted p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "ON VS OFF"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-2xl font-semibold mt-2",
									children: [
										hydrogenIon.on >= hydrogenIon.off ? "+" : "",
										((hydrogenIon.on - hydrogenIon.off) / hydrogenIon.off * 100).toFixed(1),
										"%"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-2",
									children: "Relative change in pH-derived H⁺ concentration"
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Measured-ion association screening",
						note: "Relative shares compare the strength of measured ion-property associations across distillate records; they are not causal contributions."
					}),
					analysisStatus === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 flex gap-3 justify-center text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin size-4" }), "Calculating associations from distillate records…"]
					}) : analysisStatus === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Measured-ion associations could not be loaded from the dataset." })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid xl:grid-cols-3 gap-4 p-6",
						children: waterAnalysisOutcomes.map((outcome) => {
							const associations = getIonAssociations(analysisRuns, outcome);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-md border overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-3 bg-muted border-b",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold",
											children: outcome.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-1",
											children: "Relevant measured species only"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-4 py-3 text-xs leading-5 text-muted-foreground border-b",
										children: outcome.context
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y",
										children: associations.map((association) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm",
													children: association.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm font-semibold",
													children: [association.relativeShare.toFixed(1), "%"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-xs text-muted-foreground mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"r = ",
													association.correlation >= 0 ? "+" : "",
													association.correlation.toFixed(2)
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["n = ", association.observations] })]
											})]
										}, association.label))
									})
								]
							}, outcome.key);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-6 pb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "font-medium",
							children: "How to interpret the percentages."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-muted-foreground",
							children: "For each water property, the percentages distribute the total absolute correlation strength across only the scientifically relevant measured ions listed above, so they always sum to 100% within that shortlist. They do not show how much an ion chemically caused the result, because plasma state, operating condition, and mist carryover can affect several measurements at the same time."
						})] })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Three pathways to interpret together",
					note: "These pathways are hypotheses informed by observed water chemistry, not direct proof of individual chemical species."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid lg:grid-cols-3 gap-4 p-6",
					children: [
						{
							title: "Acidification pathway",
							flow: "Plasma → reactive nitrogen species → H⁺ → lower pH",
							detail: "Nitrate and nitrite can be consistent with nitric/nitrous acid chemistry, but do not prove it caused the pH change."
						},
						{
							title: "Oxidation pathway",
							flow: "Plasma → H₂O₂ / O₃ / RONS → higher ORP",
							detail: "Hydrogen peroxide and ozone are plausible contributors, but were not measured in this dataset."
						},
						{
							title: "Salt-carryover pathway",
							flow: "Plasma → stronger evaporation / mist droplets → Na⁺, Cl⁻, sulfate → higher conductivity",
							detail: "Seawater ions indicate physical brine droplet carryover rather than the direct cause of acidification."
						}
					].map((pathway) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "bg-muted rounded-md p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: pathway.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary font-medium leading-6 mt-3",
								children: pathway.flow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-6 text-muted-foreground mt-3",
								children: pathway.detail
							})
						]
					}, pathway.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, { title: "How to read the ion results" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 text-sm leading-7 text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Hydrogen ions directly lower pH. Nitrate and nitrite may provide supporting evidence for nitric/nitrous-acid chemistry, while sodium, chloride, sulfate, magnesium, calcium, potassium, and strontium principally indicate brine carryover into the distillate." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: "These seawater ions do not themselves explain the acidic pH. Their co-occurrence with high conductivity is most useful as evidence of dissolved salt transfer."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-medium",
					children: "Interpretation boundary."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "The dataset measures pH, ORP, conductivity, and selected ions. It does not directly measure hydrogen peroxide, ozone, alkalinity, bicarbonate, or carbonate. Those mechanisms remain plausible explanations to test in follow-up measurements."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Research conclusion",
					note: "A concise working interpretation of the measured trends."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-7",
						children: "Plasma ON appears to produce two simultaneous effects: chemical activation of the distillate, reflected by lower pH and higher ORP, and physical brine carryover, reflected by higher conductivity and seawater-ion measurements."
					})
				})]
			})
		]
	});
}
function Comparison() {
	const { model } = useModel();
	const [view, setView] = (0, import_react.useState)("New condition");
	const [metric, setMetric] = (0, import_react.useState)("r2");
	const factor = view === "New condition" ? 1 : view === "Unseen temperature" ? .84 : .91;
	const data = modelData.map((d) => ({
		...d,
		recoveryR2: d.recoveryR2 * factor,
		rateR2: d.rateR2 * factor,
		recoveryMae: d.recoveryMae / factor,
		rateMae: d.rateMae / factor
	}));
	const selected = modelData.find((d) => d.name === model);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Model comparison",
		subtitle: "Compare predictive performance across validation scenarios.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelSelect, {}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap justify-between gap-4 mb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "toggle",
					children: [
						"New condition",
						"Unseen temperature",
						"Unseen run time"
					].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						className: v === view ? "chosen" : "",
						onClick: () => setView(v),
						children: v
					}, v))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "badge",
					children: "Illustrative metrics · Not validated results"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "panel overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "data-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
						"Model",
						"Recovery R²",
						"Recovery MAE (pp)",
						"Evaporation-rate R²",
						"Evaporation-rate MAE (g/min)"
					].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: h }, h)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: d.name === model ? "selected" : "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "font-medium",
								children: [d.name, d.name === model && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									size: 13,
									className: "inline ml-3 text-primary"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: d.recoveryR2.toFixed(3) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: d.recoveryMae.toFixed(2) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: d.rateR2.toFixed(3) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: d.rateMae.toFixed(3) })
						]
					}, d.name)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid xl:grid-cols-[1.6fr_1fr] gap-6 mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
							title: "Performance by model",
							note: `${view} · demo cross-validation metrics`,
							action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "toggle",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: metric === "r2" ? "chosen" : "",
									onClick: () => setMetric("r2"),
									children: "R²"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: metric === "mae" ? "chosen" : "",
									onClick: () => setMetric("mae"),
									children: "MAE"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricChart, {
							data,
							metric,
							selected: model
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note px-6 pb-5",
							children: metric === "r2" ? "Higher R² indicates better fit." : "Lower MAE is better. Targets have different units; compare models within each target, not the two targets with each other."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Validation without replicate leakage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: view === "New condition" ? "Each test fold holds out one full operating condition and all three of its replicates." : view === "Unseen temperature" ? "Each fold holds out all conditions and replicates at one temperature." : "Each fold holds out all conditions and replicates at one run time."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: model }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-note mt-3",
								children: selected?.strength
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4",
								children: "Limitations"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-note",
								children: selected?.limitation
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								asChild: true,
								className: "mt-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/run-prediction",
									children: ["Predict with this model", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							})
						]
					})]
				})]
			})
		]
	});
}
var historyMetrics = [
	{
		key: "recovery",
		label: "Recovery (%)"
	},
	{
		key: "mass",
		label: "Condensate mass (g)"
	},
	{
		key: "rate",
		label: "Evaporation rate (g/min)"
	},
	{
		key: "ph",
		label: "pH"
	},
	{
		key: "orp",
		label: "ORP (mV)"
	},
	{
		key: "conductivity",
		label: "Conductivity (mS/cm)"
	},
	{
		key: "tension",
		label: "Surface tension (mN/m)"
	}
];
function formatPredictionRunDate(value) {
	return new Intl.DateTimeFormat(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(new Date(value));
}
function RunHistory() {
	const [runs, setRuns] = (0, import_react.useState)([]);
	const [selectedIds, setSelectedIds] = (0, import_react.useState)([]);
	const [metric, setMetric] = (0, import_react.useState)("recovery");
	const [chart, setChart] = (0, import_react.useState)("bar");
	(0, import_react.useEffect)(() => {
		const storedRuns = getPredictionHistory();
		setRuns(storedRuns);
		setSelectedIds(storedRuns.slice(0, 5).map((run) => run.id));
	}, []);
	const selectedRuns = runs.filter((run) => selectedIds.includes(run.id));
	const comparisonReference = selectedRuns[0];
	const toggleRun = (id) => {
		setSelectedIds((current) => current.includes(id) ? current.filter((selected) => selected !== id) : [...current, id]);
	};
	const selectAll = () => setSelectedIds(runs.map((run) => run.id));
	const clearAll = () => setSelectedIds([]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Run history",
		subtitle: "Review predictions saved in this browser and compare the runs you select.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/run-prediction",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), "Run prediction"]
			})
		}),
		children: runs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {
					size: 28,
					className: "text-teal mx-auto mb-4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No saved predictions yet" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-note mt-2",
					children: "Run a prediction to save its inputs and results here for later comparison."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-5",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/run-prediction",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), "Run prediction"]
					})
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Compare selected predictions",
					note: `${selectedRuns.length} of ${runs.length} saved runs selected`,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: selectAll,
							children: "Select all"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: clearAll,
							children: "Clear selection"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 pb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-4 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field min-w-56",
							children: ["Chart measure", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "control",
								value: metric,
								onChange: (event) => setMetric(event.target.value),
								children: historyMetrics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.key,
									children: item.label
								}, item.key))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field min-w-40",
							children: ["Display as", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "control",
								value: chart,
								onChange: (event) => setChart(event.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "bar",
										children: "Bar chart"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "line",
										children: "Line chart"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pie",
										children: "Pie chart"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "scatter",
										children: "Scatter plot"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "radar",
										children: "Radar chart"
									})
								]
							})]
						})]
					}), selectedRuns.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PredictionHistoryChart, {
						runs: selectedRuns,
						metric,
						chart
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-note mt-3",
						children: chart === "radar" ? "Radar charts compare the full output profile of each selected prediction. Values are normalized to the highest selected value for each metric." : chart === "scatter" ? "Scatter plots show the selected metric against run time, grouped by plasma state." : chart === "pie" ? "Pie charts show each selected prediction's share of the selected metric." : "Each point represents one selected prediction. The x-axis shows temperature, run time, and plasma state; selected predictions are ordered by when they were saved."
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Select at least one prediction from the table to view a chart." })]
				})]
			}),
			selectedRuns.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-hidden mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Selected-run comparison",
					note: "Differences use the first selected run as the reference."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Saved",
							"Model",
							"Operating point",
							"Recovery",
							"Δ Recovery",
							"Mass",
							"Rate",
							"pH",
							"ORP",
							"Conductivity",
							"Surface tension"
						].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: heading }, heading)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: selectedRuns.map((run) => {
							const recoveryDifference = run.result.recovery - (comparisonReference?.result.recovery ?? 0);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "whitespace-nowrap text-muted-foreground",
									children: formatPredictionRunDate(run.createdAt)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: run.inputs.model }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "whitespace-nowrap",
									children: [
										run.inputs.temperature,
										" °C · ",
										run.inputs.time,
										" min · Plasma",
										" ",
										run.inputs.plasma ? "ON" : "OFF"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.recovery.toFixed(2), "%"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: recoveryDifference > 0 ? "text-teal font-medium" : recoveryDifference < 0 ? "text-destructive font-medium" : "text-muted-foreground",
									children: recoveryDifference === 0 ? "Reference" : `${recoveryDifference > 0 ? "+" : ""}${recoveryDifference.toFixed(2)} pp`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.mass.toFixed(1), " g"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.rate.toFixed(3), " g/min"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: run.result.ph.toFixed(2) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.orp.toFixed(0), " mV"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.conductivity.toFixed(2), " mS/cm"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.tension.toFixed(1), " mN/m"] })
							] }, run.id);
						}) })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Saved predictions",
					note: "Stored only in this browser. You can select any saved runs for the chart above.",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						className: "text-destructive",
						onClick: () => {
							clearPredictionHistory();
							setRuns([]);
							setSelectedIds([]);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), "Clear history"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Select",
							"Saved",
							"Model",
							"Temperature",
							"Time",
							"Plasma",
							"Recovery",
							"Mass",
							"Rate"
						].map((heading) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: heading }, heading)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: runs.map((run) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: selectedIds.includes(run.id) ? "selected" : "",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									"aria-label": `Select prediction from ${formatPredictionRunDate(run.createdAt)}`,
									checked: selectedIds.includes(run.id),
									onChange: () => toggleRun(run.id)
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "whitespace-nowrap text-muted-foreground",
									children: formatPredictionRunDate(run.createdAt)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: run.inputs.model }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.inputs.temperature, " °C"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.inputs.time, " min"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: run.inputs.plasma ? "badge" : "text-muted-foreground",
									children: run.inputs.plasma ? "ON" : "OFF"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.recovery.toFixed(2), "%"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.mass.toFixed(1), " g"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [run.result.rate.toFixed(3), " g/min"] })
							]
						}, run.id)) })]
					})
				})]
			})
		] })
	});
}
function Benefit() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Plasma benefit map",
		subtitle: "Measured plasma effects across the experimental operating grid.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Each cell equals mean plasma-ON result minus mean plasma-OFF result, across three replicates per condition. Values are supplied research summaries; model predictions elsewhere are illustrative." })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Plasma increase in recovery",
						note: "Absolute change · percentage points"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, {})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
						title: "Plasma increase in evaporation rate",
						note: "Absolute change · g/min"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, { rate: true })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 p-6 bg-muted border-y flex gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
					size: 23,
					className: "text-teal shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Shorter runs, greater plasma benefit" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-2 leading-7",
						children: "Plasma gives its largest measured benefit at 60 minutes. The benefit decreases at longer run times."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-note mt-2",
						children: "Recovery gains reach +10.69 percentage points at 65 °C and 60 min. Evaporation-rate gains reach +0.912 g/min at the same condition."
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				className: "mt-6",
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/run-prediction",
					children: ["Explore an operating point", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			})
		]
	});
}
var axisKeys = Object.keys(axisLabels);
function AxisSelect({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			className: "control",
			value,
			onChange: (e) => {
				const found = axisKeys.find((k) => k === e.target.value);
				if (found) onChange(found);
			},
			children: axisKeys.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: k,
				children: axisLabels[k]
			}, k))
		})]
	});
}
function Dataset() {
	const [runs, setRuns] = (0, import_react.useState)([]);
	const [status, setStatus] = (0, import_react.useState)("loading");
	const [temperature, setTemperature] = (0, import_react.useState)("All");
	const [time, setTime] = (0, import_react.useState)("All");
	const [plasma, setPlasma] = (0, import_react.useState)("All");
	const [variable, setVariable] = (0, import_react.useState)("recovery");
	const [x, setX] = (0, import_react.useState)("time");
	const [y, setY] = (0, import_react.useState)("recovery");
	const [page, setPage] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let active = true;
		getDatasetRuns().then((data) => {
			if (active) {
				setRuns(data);
				setStatus("ready");
			}
		}).catch(() => {
			if (active) setStatus("error");
		});
		return () => {
			active = false;
		};
	}, []);
	const filtered = runs.filter((r) => (temperature === "All" || r.temperature === Number(temperature)) && (time === "All" || r.time === Number(time)) && (plasma === "All" || r.plasma === plasma));
	function reset() {
		setTemperature("All");
		setTime("All");
		setPlasma("All");
		setVariable("recovery");
		setX("time");
		setY("recovery");
		setPage(0);
	}
	function download() {
		const csv = [[
			"Run ID",
			"Condition ID",
			"Plasma",
			"Replicate",
			"Temperature (C)",
			"Time (min)",
			"Mass (g)",
			"Recovery (%)",
			"Rate (g/min)",
			"pH",
			"ORP (mV)",
			"Conductivity (mS/cm)",
			"Surface tension (mN/m)",
			"Duty cycle (%)",
			"Frequency (kHz)",
			"Effective gap (mm)",
			"Room temperature (°C)",
			"Specific heat capacity (kJ/kg·K)",
			"Latent heat (kJ/kg)",
			"Theoretical energy (kJ)",
			"Theoretical power (W)",
			"Energy from bath (kWh)",
			"Plasma energy (kWh)",
			"Electrical power (W)",
			"Total energy (kWh)",
			"Specific energy (kWh/kg)"
		].join(","), ...filtered.map((r) => [
			r.id,
			r.condition,
			r.plasma,
			r.replicate,
			r.temperature,
			r.time,
			r.mass.toFixed(2),
			r.recovery.toFixed(2),
			r.rate.toFixed(3),
			r.ph.toFixed(2),
			r.orp,
			r.conductivity.toFixed(2),
			r.tension.toFixed(2),
			r.duty.toFixed(1),
			r.frequency.toFixed(2),
			r.gap.toFixed(2),
			r.roomTemperature.toFixed(1),
			r.heatCapacity.toFixed(2),
			r.latentHeat.toFixed(1),
			r.theoreticalEnergy.toFixed(1),
			r.theoreticalPower.toFixed(1),
			r.energyFromBath.toFixed(3),
			r.plasmaEnergy.toFixed(3),
			r.electricalPower.toFixed(1),
			r.totalEnergy.toFixed(3),
			r.specificEnergy.toFixed(2)
		].join(","))].join("\n");
		const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = "plasma-measurement-dataset.csv";
		a.click();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Dataset explorer",
		subtitle: "Inspect the 54 distillate records from the Measurement Dataset worksheet.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			disabled: !filtered.length,
			onClick: download,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Export CSV"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-4 items-end mb-6",
				children: [
					[
						{
							label: "Temperature",
							value: temperature,
							values: [
								"All",
								"65",
								"70",
								"75"
							],
							set: setTemperature,
							unit: " °C"
						},
						{
							label: "Run time",
							value: time,
							values: [
								"All",
								"60",
								"90",
								"120"
							],
							set: setTime,
							unit: " min"
						},
						{
							label: "Plasma state",
							value: plasma,
							values: [
								"All",
								"OFF",
								"ON"
							],
							set: setPlasma,
							unit: ""
						}
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field min-w-32",
						children: [f.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": f.label,
							className: "control",
							value: f.value,
							onChange: (e) => {
								f.set(e.target.value);
								setPage(0);
							},
							children: f.values.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: v,
								children: v === "All" ? "All conditions" : v + f.unit
							}, v))
						})]
					}, f.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: ["Output variable", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control",
							value: variable,
							onChange: (e) => {
								const v = e.target.value === "rate" ? "rate" : "recovery";
								setVariable(v);
								setY(v);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "recovery",
								children: "Recovery (%)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "rate",
								children: "Evaporation rate (g/min)"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: reset,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Reset filters"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "badge mb-1",
						children: [filtered.length, " / 54 runs · Measurement Dataset"]
					})
				]
			}),
			status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-12 flex gap-3 justify-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Loading Measurement Dataset…"]
			}) : status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: ["Measurement Dataset could not be loaded.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => {
					setRuns(dataset);
					setStatus("ready");
				},
				children: "Retry"
			})] }) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Note, { children: ["No runs match these filters.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: reset,
				children: "Clear filters"
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "data-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Run ID",
							"Condition ID",
							"Plasma",
							"Replicate",
							"Temperature",
							"Time",
							"Condensate mass",
							"Recovery",
							"Evaporation rate",
							"pH",
							"ORP",
							"Conductivity",
							"Surface tension",
							"Duty cycle",
							"Effective gap",
							"Theoretical energy",
							"Total energy",
							"Specific energy"
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: h }, h)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.slice(page * 9, page * 9 + 9).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "font-mono text-primary",
								children: r.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.condition }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: r.plasma === "ON" ? "badge" : "text-muted-foreground",
								children: r.plasma
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.replicate }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.temperature, " °C"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.time, " min"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.mass.toFixed(1), " g"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: variable === "recovery" ? "font-semibold text-primary" : "",
								children: [r.recovery.toFixed(2), "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: variable === "rate" ? "font-semibold text-primary" : "",
								children: [r.rate.toFixed(3), " g/min"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.ph.toFixed(2) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.orp, " mV"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.conductivity.toFixed(1), " mS/cm"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.tension.toFixed(1), " mN/m"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.duty.toFixed(0), "%"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.gap.toFixed(1), " mm"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.theoreticalEnergy.toFixed(1), " kJ"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.totalEnergy.toFixed(3), " kWh"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.specificEnergy.toFixed(2), " kWh/kg"] })
						] }, r.id)) })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between items-center p-4 border-t text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Showing ",
						page * 9 + 1,
						"–",
						Math.min(filtered.length, page * 9 + 9),
						" of",
						" ",
						filtered.length
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: page === 0,
							onClick: () => setPage(page - 1),
							children: "Previous"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: (page + 1) * 9 >= filtered.length,
							onClick: () => setPage(page + 1),
							children: "Next"
						})]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid xl:grid-cols-2 gap-6 mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, { title: "Operating relationships" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 px-6 pt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AxisSelect, {
								label: "X-axis",
								value: x,
								onChange: setX
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AxisSelect, {
								label: "Y-axis",
								value: y,
								onChange: setY
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatasetScatter, {
							runs: filtered,
							x,
							y
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
							title: "Replicate spread",
							note: axisLabels[variable]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplicateChart, {
							runs: filtered,
							variable
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note px-6 pb-6",
							children: "Each point is a run, ordered by condition and replicate. Three replicates quantify experimental variability; connecting lines are a visual guide, not a time series."
						})
					]
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "This explorer loads the bundled Measurement Dataset, including the expanded operating and energy fields. Three replicates per operating condition quantify experimental variability." })
			})
		]
	});
}
function Importance() {
	const { model } = useModel();
	const selected = modelData.find((d) => d.name === model);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Feature importance",
		subtitle: "Understand the relative contribution of experimental inputs.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelSelect, {}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid lg:grid-cols-[1.6fr_1fr] gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: `${model} · input contributions`,
					note: "Illustrative relative importance (%)",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge",
						children: "Demo values"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportanceChart, { values: selected?.importance ?? [
					0,
					0,
					0
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Feature importance describes how strongly each input contributed to the model’s predictions. It does not prove causation." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Model interpretation" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note mt-3",
							children: model === "Mean baseline" ? "The mean baseline uses no input features. All feature contributions are zero." : `For this illustrative ${model} model, ${selected?.importance[1] && selected.importance[1] > (selected.importance[0] ?? 0) ? "run time" : "temperature"} is the strongest contributor.`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note mt-4",
							children: "Values are illustrative and not computed from a fitted model. The current demo model uses temperature, run time, and plasma state; the expanded operating inputs are retained for backend integration and energy calculations."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "mt-5",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/model-comparison",
								children: ["Compare models", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						})
					]
				})]
			})]
		})
	});
}
function Constants() {
	const { settings, saveSettings, resetSettings } = useResearchSettings();
	const [draft, setDraft] = (0, import_react.useState)(settings);
	const [saved, setSaved] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setDraft(settings), [settings]);
	const rows = [
		[
			"Temperatures tested",
			"65, 70, 75 °C",
			"Three discrete set points"
		],
		[
			"Run times tested",
			"60, 90, 120 min",
			"Three discrete durations"
		],
		[
			"Plasma state",
			"OFF / ON",
			"Paired operating conditions"
		],
		[
			"Replicates per condition",
			"3",
			"Experimental variability"
		],
		[
			"Operating conditions",
			"18",
			"3 temperatures × 3 times × 2 plasma states"
		],
		[
			"Total measurements",
			"54",
			"18 conditions × 3 replicates"
		],
		[
			"Validation approach",
			"Leave-one-condition-out",
			"Hold out one condition and all three replicates"
		]
	];
	const generalFields = [
		{
			key: "volume",
			label: "Initial water volume",
			unit: "mL",
			min: 1,
			step: 1
		},
		{
			key: "roomTemperature",
			label: "Room temperature",
			unit: "°C",
			min: 1,
			step: .1
		},
		{
			key: "heatCapacity",
			label: "Specific heat capacity",
			unit: "kJ/kg·K",
			min: .1,
			step: .01
		},
		{
			key: "duty",
			label: "Duty cycle",
			unit: "%",
			min: 1,
			step: 1,
			max: 100
		},
		{
			key: "replicate",
			label: "Replicate",
			unit: "number",
			min: 1,
			step: 1,
			max: 3
		},
		{
			key: "power",
			label: "Electrical power",
			unit: "W",
			min: 1,
			step: 1
		},
		{
			key: "salinity",
			label: "Salinity",
			unit: "g/L",
			min: .1,
			step: .1
		}
	];
	const plasmaFields = [
		{
			key: "frequency",
			label: "Frequency",
			unit: "kHz",
			min: 0,
			step: .1
		},
		{
			key: "voltage",
			label: "Applied voltage",
			unit: "kV",
			min: 1,
			step: 1
		},
		{
			key: "gap",
			label: "Effective gap",
			unit: "mm",
			min: .1,
			step: .1
		},
		{
			key: "vacuum",
			label: "Target vacuum",
			unit: "inHg",
			min: .1,
			step: .01
		}
	];
	const update = (key, value) => {
		setDraft((current) => ({
			...current,
			[key]: value
		}));
		setSaved(false);
	};
	const renderFields = (fields) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid sm:grid-cols-2 gap-4 mt-4",
		children: fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "field",
			children: [
				field.label,
				" (",
				field.unit,
				")",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control w-full",
					type: "number",
					required: true,
					min: field.min,
					max: field.max,
					step: field.step,
					value: draft[field.key],
					onChange: (e) => update(field.key, Number(e.target.value))
				})
			]
		}, field.key))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Constants and assumptions",
		subtitle: "Scientific context and boundaries for interpreting the prototype.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Editable setup constants",
					note: "Saved in this browser and applied as defaults to new predictions.",
					action: saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge",
						children: "Saved"
					}) : void 0
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						saveSettings(draft);
						setSaved(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid lg:grid-cols-2 gap-8 p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "General setup" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-note mt-1",
								children: "Water, energy, and operating defaults."
							}),
							renderFields(generalFields)
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "border-t lg:border-t-0 lg:border-l pt-6 lg:pt-0 lg:pl-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Plasma setup" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-note mt-1",
									children: "Electrical and plasma-to-liquid distance defaults."
								}),
								renderFields(plasmaFields)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 border-t px-6 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), "Save constants"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								onClick: () => {
									setDraft(defaultResearchSettings);
									resetSettings();
									setSaved(false);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "Reset defaults"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "section-note",
								children: "Voltage: 12,000 V · Gap: 5 mm by default."
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel overflow-x-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Fixed experimental design",
					note: "These values describe the existing 54-run demo dataset and are not editable."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "data-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Project constant" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Value" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Interpretation" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: r.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: i === 1 ? "font-medium text-primary" : "",
						children: v
					}, i)) }, r[0])) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "The current model is valid only inside the tested operating grid unless future data expand the range. The demo does not establish real-world predictive validity." })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Calculation assumptions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-6 mt-5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Recovery" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "section-note",
							children: [
								"Condensate mass / initial water mass × 100. The demo assumes 1 g/mL water density; the current default volume is ",
								settings.volume,
								" mL."
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Evaporation rate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note",
							children: "Condensate mass divided by run time. Collection losses and time-varying evaporation are not modeled."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Prediction uncertainty" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note",
							children: "All displayed uncertainty ranges are placeholders, not calibrated confidence or prediction intervals."
						})] })
					]
				})]
			})
		]
	});
}
function Project() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title: "Project information",
		subtitle: "Energy-Smart Solar-Assisted Plasma Technology for Sustainable Water Desalination and Brine Valorization",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "border-y py-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "eyebrow mb-3",
					children: "Research objective"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl leading-9 max-w-4xl font-medium",
					children: "Develop and validate a plasma-assisted thermal desalination system that improves water recovery and evaporation efficiency while supporting lower-energy, solar-assisted operation."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-8 mb-5",
				children: "Research work packages"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					{
						name: "Plasma-water characterization",
						icon: Microscope,
						note: "Characterize plasma-induced changes in water properties."
					},
					{
						name: "Lab-scale evaporation and disinfection validation",
						icon: FlaskConical,
						note: "Evaluate water recovery, evaporation and treatment outcomes."
					},
					{
						name: "Solar-assisted pilot-scale deployment",
						icon: Sun,
						note: "Explore integration with renewable thermal energy."
					},
					{
						name: "Life-cycle and economic assessment",
						icon: Leaf,
						note: "Assess environmental impact and economic feasibility."
					}
				].map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center mb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, {
								size: 24,
								className: "text-teal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "eyebrow",
								children: ["WP 0", i + 1]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "leading-6",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-note mt-3",
							children: p.note
						})
					]
				}, p.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Research partners" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-note",
						children: "Partner placeholders · no official logos or affiliation endorsements"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-x-12 gap-y-6 py-8 text-lg font-semibold text-muted-foreground",
						children: [
							"QEERI",
							"QCRI",
							"CSE",
							"Université de Montréal",
							"QEWC"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p }, p))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "This frontend prototype is for researchers at QEERI, QCRI and HBKU. It is not connected to a live plant or database; all model predictions remain demo outputs until backend connection." })
		]
	});
}
//#endregion
export { Importance as a, Prediction as c, WaterAnalysis as d, WaterProperties as f, Dataset as i, Project as l, Comparison as n, OptimizeParameters as o, Constants as r, Overview as s, Benefit as t, RunHistory as u };
