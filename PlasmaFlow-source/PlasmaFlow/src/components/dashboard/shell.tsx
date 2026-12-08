import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  SlidersHorizontal,
  ChartNoAxesCombined,
  Grid2X2,
  Database,
  ChartBar,
  History,
  Trophy,
  ListChecks,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  CircleHelp,
  ArrowUpRight,
  Droplets,
  Beaker,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { models, type Model } from "@/lib/mock-data";
import { ResearchSettingsProvider } from "./settings";
const ModelContext = createContext<{ model: Model; setModel: (model: Model) => void }>({
  model: "XGBoost",
  setModel: () => {},
});
export const useModel = () => useContext(ModelContext);
const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/run-prediction", label: "Run prediction", icon: SlidersHorizontal },
  { to: "/run-history", label: "Run history", icon: History },
  { to: "/optimize-parameters", label: "Optimize parameters", icon: Trophy },
  { to: "/water-properties", label: "Water properties", icon: Droplets },
  { to: "/water-analysis", label: "Water analysis", icon: Beaker },
  { to: "/model-comparison", label: "Model comparison", icon: ChartNoAxesCombined },
  { to: "/plasma-benefit-map", label: "Plasma benefit map", icon: Grid2X2 },
  { to: "/dataset-explorer", label: "Dataset explorer", icon: Database },
  { to: "/feature-importance", label: "Feature importance", icon: ChartBar },
  { to: "/constants", label: "Constants & assumptions", icon: ListChecks },
  { to: "/project-information", label: "Project information", icon: Info },
] as const;
export function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [model, setModel] = useState<Model>("XGBoost");
  const path = useRouterState({ select: (state) => state.location.pathname });
  const current = navigation.find((item) => item.to === path);
  return (
    <ResearchSettingsProvider>
      <ModelContext.Provider value={{ model, setModel }}>
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
          <Link to="/" className="flex items-center gap-3 border-b px-5 h-[78px] no-underline">
            <div className="bg-primary text-primary-foreground rounded-md p-2">
              <Droplets size={22} />
            </div>
            {!collapsed && (
              <div className="sidebar-label">
                <div className="font-semibold text-base">
                  Plasma<span className="text-primary">Flow</span>
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  DESALINATION RESEARCH
                </div>
              </div>
            )}
          </Link>
          <div className="px-4 pt-7 pb-3">
            <span className="eyebrow sidebar-label">Research workspace</span>
          </div>
          <nav className="px-3">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                title={item.label}
                className={`nav-item ${path === item.to ? "active" : ""}`}
              >
                <item.icon size={18} />
                {!collapsed && <span className="sidebar-label text-[13px]">{item.label}</span>}
              </Link>
            ))}
          </nav>
          <div className="mt-auto p-4">
            <div className="flex items-center gap-3 border-t pt-4">
              <div className="text-primary bg-accent rounded-full w-8 h-8 flex items-center justify-center font-semibold text-xs">
                HB
              </div>
              {!collapsed && (
                <div className="sidebar-label">
                  <div className="text-xs font-medium">HBKU Research</div>
                  <div className="text-[10px] text-muted-foreground">QEERI · QCRI</div>
                </div>
              )}
            </div>
          </div>
        </aside>
        <div className={`app-main ${collapsed ? "collapsed" : ""}`}>
          <header className="h-[78px] border-b flex items-center justify-between px-5 md:px-9 gap-3">
            <div className="flex items-center gap-3 text-xs">
              <Button
                variant="ghost"
                size="icon"
                title={collapsed ? "Expand navigation" : "Collapse navigation"}
                aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>
              <span className="text-muted-foreground hidden sm:block">Workspace</span>
              <ChevronRight size={13} className="text-muted-foreground hidden sm:block" />
              <span>{current?.label}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="badge">
                <span className="status-dot" />
                Demo mode
              </span>
              <Button variant="ghost" size="icon" asChild title="Project information">
                <Link to="/project-information" aria-label="Project information">
                  <CircleHelp />
                </Link>
              </Button>
            </div>
          </header>
          {children}
        </div>
      </ModelContext.Provider>
    </ResearchSettingsProvider>
  );
}
export function ModelSelect() {
  const { model, setModel } = useModel();
  return (
    <select
      aria-label="Selected model"
      className="control text-xs"
      value={model}
      onChange={(e) => {
        const selected = models.find((m) => m === e.target.value);
        if (selected) setModel(selected);
      }}
    >
      {models.map((m) => (
        <option key={m}>{m}</option>
      ))}
    </select>
  );
}
export function Page({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <main className="page-wrap">
      <div className="mb-7 flex flex-wrap justify-between items-start gap-4">
        <div>
          <div className="eyebrow mb-2">SOLAR-ASSISTED · PLASMA-ENHANCED</div>
          <h1>{title}</h1>
          <p className="text-muted-foreground mt-2 text-sm">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
      <footer className="footer">
        <span>
          Energy-Smart Solar-Assisted Plasma Technology{" "}
          <span className="hidden lg:inline">
            for Sustainable Water Desalination and Brine Valorization
          </span>
        </span>
        <Link to="/project-information" className="flex items-center gap-1 text-primary">
          Project information
          <ArrowUpRight size={12} />
        </Link>
      </footer>
    </main>
  );
}
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | PlasmaFlow Research` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | PlasmaFlow Research` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
