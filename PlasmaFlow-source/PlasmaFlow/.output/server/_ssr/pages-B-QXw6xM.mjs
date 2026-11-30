import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as Beaker, D as Check, E as ChevronDown, M as ArrowRight, O as ChartNoAxesCombined, S as Download, _ as Layers, a as Sun, b as FlaskConical, c as RotateCcw, f as Microscope, h as Leaf, i as Thermometer, j as ArrowUpRight, l as Play, n as TriangleAlert, o as Sparkles, p as LoaderCircle, r as Timer, s as SlidersHorizontal, t as Zap, v as Info, x as Droplets } from "../_libs/lucide-react.mjs";
import { _ as predictionTimes, a as calculatePrediction, b as useModel, c as defaultInputs, d as getDatasetRuns, f as getPrediction, g as predictionLabel, h as performance, i as Page, l as defaultResearchSettings, o as constants, p as modelData, r as ModelSelect, s as dataset, t as Button, u as evaporationEffects, v as recoveryEffects, x as useResearchSettings, y as targets } from "./shell-CtZUngXU.mjs";
import { a as XAxis, c as CartesianGrid, d as Cell, f as ResponsiveContainer, i as YAxis, l as ReferenceLine, m as Legend, n as BarChart, o as Scatter, p as Tooltip, r as LineChart, s as Line, t as ScatterChart, u as Bar } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pages-B-QXw6xM.js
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
function PredictionResults({ result, plasma, target }) {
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-[11px] text-muted-foreground mt-4",
			children: [
				"Placeholder uncertainty: ±",
				result.uncertainty.toFixed(2),
				" pp recovery. Not a calibrated interval."
			]
		})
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
			setStatus("ready");
		} catch (e) {
			setError(e instanceof Error ? e.message : "Prediction unavailable. Please try again.");
			setStatus("error");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: "Run prediction",
		subtitle: "Explore an operating point and compare plasma-assisted performance.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "badge",
			children: "Demo mode · No live connection"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid lg:grid-cols-[350px_1fr] gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelTitle, {
					title: "Operating inputs",
					note: "Within the tested experimental range"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 space-y-5",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Plasma state" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								label: "Plasma",
								on: inputs.plasma,
								onChange: (v) => update("plasma", v)
							})]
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
									children: ["Advanced settings", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-note mb-3",
									children: "Recorded assumptions only; not inputs to the three-feature demo model."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [
										{
											key: "duty",
											label: "Duty cycle (%)"
										},
										{
											key: "voltage",
											label: "Voltage (V)"
										},
										{
											key: "gap",
											label: "Plasma-to-liquid gap (mm)"
										},
										{
											key: "power",
											label: "Power (W)"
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
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Compare ON vs OFF",
							on: compare,
							onChange: setCompare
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
										target: inputs.target
									}), compare && other && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PredictionResults, {
										result: other,
										plasma: !inputs.plasma,
										target: inputs.target
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: model === "Mean baseline" ? "The mean baseline ignores plasma and operating conditions; it cannot estimate a plasma benefit." : "At this operating point, the illustrative demo predicts increased evaporation performance with plasma compared with the corresponding plasma-OFF condition." })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "section-note mt-3",
									children: [
										"Advanced settings recorded: ",
										inputs.duty,
										"% duty · ",
										inputs.voltage,
										" V ·",
										" ",
										inputs.gap,
										" mm gap · ",
										inputs.power,
										" W · ",
										inputs.salinity,
										" g/L. These plasma settings are not used by the three-feature demo model."
									]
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
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: model === "Mean baseline" ? "Training-set mean only" : "Temperature, run time, plasma ON/OFF" })] }),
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
			"Surface tension (mN/m)"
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
			r.tension.toFixed(2)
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
							"Surface tension"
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [r.tension.toFixed(1), " mN/m"] })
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "This table contains synthetic demo values, not the original experimental measurements. Three replicates per operating condition quantify experimental variability." })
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
							children: "Values are synthetic and are not computed from a fitted model. The three-feature demo includes temperature, run time and plasma state only."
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
			key: "duty",
			label: "Duty cycle",
			unit: "%",
			min: 1,
			step: 1,
			max: 100
		},
		{
			key: "power",
			label: "Power",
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
	const plasmaFields = [{
		key: "voltage",
		label: "Voltage",
		unit: "V",
		min: 1,
		step: 1
	}, {
		key: "gap",
		label: "Plasma-to-liquid gap",
		unit: "mm",
		min: .1,
		step: .1
	}];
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
export { Importance as a, Project as c, Dataset as i, Comparison as n, Overview as o, Constants as r, Prediction as s, Benefit as t };
