import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { n as DashboardShell, y as pageHead } from "./shell-Cz4uq9c-.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-C-CSjqbp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CSuQQSOa.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "PlasmaFlow Research Dashboard" },
			{
				name: "description",
				content: "Scientific decision dashboard for plasma-assisted desalination research."
			},
			{
				property: "og:title",
				content: "PlasmaFlow Research Dashboard"
			},
			{
				property: "og:description",
				content: "Scientific decision dashboard for plasma-assisted desalination research."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var $$splitComponentImporter$11 = () => import("./routes-CKGANcRu.mjs");
var Route$11 = createFileRoute("/")({
	head: () => pageHead("Dashboard", "Experimental analysis and ML-assisted plasma desalination process optimization."),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./constants-DGsryyWs.mjs");
var Route$10 = createFileRoute("/constants")({
	head: () => pageHead("Constants and assumptions", "Review fixed scientific conditions and interpretation boundaries."),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./dataset-explorer-m_Rb4InV.mjs");
var Route$9 = createFileRoute("/dataset-explorer")({
	head: () => pageHead("Dataset explorer", "Filter and visualize 54 synthetic desalination experimental runs."),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./feature-importance-c-7yQcYi.mjs");
var Route$8 = createFileRoute("/feature-importance")({
	head: () => pageHead("Feature importance", "Inspect illustrative model-specific temperature, run-time and plasma contributions."),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./model-comparison-HvEiCsCK.mjs");
var Route$7 = createFileRoute("/model-comparison")({
	head: () => pageHead("Model comparison", "Compare seven illustrative machine-learning models using condition-aware validation."),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./optimize-parameters-IevRbXzo.mjs");
var Route$6 = createFileRoute("/optimize-parameters")({
	head: () => pageHead("Optimize parameters", "Rank tested plasma desalination operating conditions by the selected objective."),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./plasma-benefit-map-lruNDsQb.mjs");
var Route$5 = createFileRoute("/plasma-benefit-map")({
	head: () => pageHead("Plasma benefit map", "Explore supplied recovery and evaporation plasma effects across nine operating points."),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./project-information-Wtm7T7th.mjs");
var Route$4 = createFileRoute("/project-information")({
	head: () => pageHead("Project information", "Research objectives and partners for solar-assisted plasma desalination and brine valorization."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./run-history-C2acSPVk.mjs");
var Route$3 = createFileRoute("/run-history")({
	head: () => pageHead("Run history", "Review and compare predictions saved in this browser."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./run-prediction-B31TpMXC.mjs");
var Route$2 = createFileRoute("/run-prediction")({
	head: () => pageHead("Run prediction", "Explore demo predictions for plasma-assisted desalination operating conditions."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./water-analysis-1yTMv80f.mjs");
var Route$1 = createFileRoute("/water-analysis")({
	head: () => pageHead("Water analysis", "Evidence-led interpretation of water-property changes with plasma ON."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./water-properties-ChWWMxvh.mjs");
var Route = createFileRoute("/water-properties")({
	head: () => pageHead("Water properties", "Compare measured distillate water properties with plasma ON and OFF."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$11.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$12
	}),
	ConstantsRoute: Route$10.update({
		id: "/constants",
		path: "/constants",
		getParentRoute: () => Route$12
	}),
	DatasetExplorerRoute: Route$9.update({
		id: "/dataset-explorer",
		path: "/dataset-explorer",
		getParentRoute: () => Route$12
	}),
	FeatureImportanceRoute: Route$8.update({
		id: "/feature-importance",
		path: "/feature-importance",
		getParentRoute: () => Route$12
	}),
	ModelComparisonRoute: Route$7.update({
		id: "/model-comparison",
		path: "/model-comparison",
		getParentRoute: () => Route$12
	}),
	OptimizeParametersRoute: Route$6.update({
		id: "/optimize-parameters",
		path: "/optimize-parameters",
		getParentRoute: () => Route$12
	}),
	PlasmaBenefitMapRoute: Route$5.update({
		id: "/plasma-benefit-map",
		path: "/plasma-benefit-map",
		getParentRoute: () => Route$12
	}),
	ProjectInformationRoute: Route$4.update({
		id: "/project-information",
		path: "/project-information",
		getParentRoute: () => Route$12
	}),
	RunHistoryRoute: Route$3.update({
		id: "/run-history",
		path: "/run-history",
		getParentRoute: () => Route$12
	}),
	RunPredictionRoute: Route$2.update({
		id: "/run-prediction",
		path: "/run-prediction",
		getParentRoute: () => Route$12
	}),
	WaterAnalysisRoute: Route$1.update({
		id: "/water-analysis",
		path: "/water-analysis",
		getParentRoute: () => Route$12
	}),
	WaterPropertiesRoute: Route.update({
		id: "/water-properties",
		path: "/water-properties",
		getParentRoute: () => Route$12
	})
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
