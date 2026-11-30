import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Beaker,
  Thermometer,
  Timer,
  Layers3,
  SlidersHorizontal,
  ChartNoAxesCombined,
  Sparkles,
  Zap,
  Info,
  RotateCcw,
  Play,
  Download,
  Check,
  Droplets,
  Sun,
  Microscope,
  Leaf,
  FlaskConical,
  ChevronDown,
  TriangleAlert,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, ModelSelect, useModel } from "./shell";
import { useResearchSettings } from "./settings";
import {
  Heatmap,
  PerformanceChart,
  MetricChart,
  ImportanceChart,
  DatasetScatter,
  ReplicateChart,
  axisLabels,
  type AxisKey,
} from "./charts";
import {
  constants,
  performance,
  modelData,
  defaultInputs,
  calculatePrediction,
  getPrediction,
  getDatasetRuns,
  dataset,
  predictionLabel,
  predictionTimes,
  targets,
  defaultResearchSettings,
  type Inputs,
  type ResearchSettings,
  type Run,
} from "@/lib/mock-data";
const Note = ({ children }: { children: React.ReactNode }) => (
  <div className="info-band flex gap-3">
    <Info size={16} className="shrink-0 mt-0.5" />
    <div>{children}</div>
  </div>
);
const PanelTitle = ({
  title,
  note,
  action,
}: {
  title: string;
  note?: string;
  action?: React.ReactNode;
}) => (
  <div className="panel-head">
    <div>
      <h2>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
    {action}
  </div>
);
export function Overview() {
  return (
    <Page
      title="Plasma-Assisted Desalination Decision Dashboard"
      subtitle="Experimental analysis and ML-assisted process optimization"
      action={
        <Button asChild>
          <Link to="/run-prediction">
            <Play size={14} />
            Run prediction
          </Link>
        </Button>
      }
    >
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Experimental runs",
            value: "54",
            detail: "Across the complete operating grid",
            icon: Beaker,
          },
          {
            label: "Operating conditions",
            value: "18",
            detail: "Temperature × time × plasma state",
            icon: Layers3,
          },
          {
            label: "Temperature range",
            value: "65–75",
            unit: "°C",
            detail: "65, 70 and 75 °C",
            icon: Thermometer,
          },
          {
            label: "Run time range",
            value: "60–120",
            unit: "min",
            detail: "60, 90 and 120 minutes",
            icon: Timer,
          },
        ].map((s) => (
          <div className="stat" key={s.label}>
            <s.icon size={18} className="stat-icon" />
            <div className="text-xs text-muted-foreground pr-5">{s.label}</div>
            <div className="stat-value">
              {s.value}
              <span className="text-sm text-muted-foreground font-normal ml-2">{s.unit}</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-muted-foreground mb-7 px-1">
        <span className="flex items-center gap-2">
          <Check size={13} className="text-teal" />3 replicates per condition
        </span>
        <span className="flex items-center gap-2">
          <Droplets size={13} className="text-teal" />
          500 mL initial water volume
        </span>
        <span className="flex items-center gap-2">
          <Zap size={13} className="text-teal" />
          Plasma OFF / ON
        </span>
        <span className="flex items-center gap-2">
          <FlaskConical size={13} className="text-teal" />
          Lab-scale experimental grid
        </span>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-6">
        <section className="panel">
          <PanelTitle
            title="Recovery across run times"
            note="Illustrative condition means at 70 °C"
            action={<span className="badge">Demo data</span>}
          />
          <div className="flex gap-5 px-6 mt-4 text-[11px] text-muted-foreground">
            <span className="flex gap-2 items-center">
              <span className="size-2.5 bg-blue rounded-sm" />
              Plasma OFF
            </span>
            <span className="flex gap-2 items-center">
              <span className="size-2.5 bg-teal rounded-sm" />
              Plasma ON
            </span>
          </div>
          <PerformanceChart data={performance} />
          <div className="px-6 py-4 border-t text-[11px] text-muted-foreground">
            Recovery = condensate mass / initial water mass × 100
          </div>
        </section>
        <section className="panel">
          <PanelTitle
            title="Where plasma makes a difference"
            note="Plasma increase in recovery · percentage points"
            action={
              <Link
                to="/plasma-benefit-map"
                title="Open plasma benefit map"
                aria-label="Open plasma benefit map"
                className="text-primary"
              >
                <ArrowUpRight size={18} />
              </Link>
            }
          />
          <Heatmap compact />
          <div className="mx-5 mb-5 bg-muted rounded-md p-3 flex gap-3">
            <Zap size={17} className="text-teal shrink-0" />
            <p className="text-xs leading-relaxed">
              <strong className="font-medium">Largest benefit at 60 minutes.</strong>
              <br />
              <span className="text-muted-foreground">
                The measured plasma effect decreases at longer run times.
              </span>
            </p>
          </div>
        </section>
      </div>
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2>From experiment to decision</h2>
          <span className="text-[11px] text-muted-foreground hidden sm:block">
            Experimental workflow
          </span>
        </div>
        <div className="workflow flex items-center gap-3">
          {[
            {
              title: "Operating inputs",
              note: "Temperature, time, plasma",
              icon: SlidersHorizontal,
            },
            {
              title: "Model selection",
              note: "Seven prediction approaches",
              icon: ChartNoAxesCombined,
            },
            { title: "Prediction", note: "Recovery & evaporation", icon: Sparkles },
            {
              title: "Performance & effects",
              note: "Compare ON vs OFF",
              icon: ChartNoAxesCombined,
            },
          ].map((item, i) => (
            <div className="contents" key={item.title}>
              {i > 0 && (
                <ArrowRight size={16} className="workflow-arrow text-muted-foreground shrink-0" />
              )}
              <div className="workflow-node">
                <div className="workflow-icon">
                  <item.icon size={18} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <span className="text-[11px] text-muted-foreground">{item.note}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 mt-8">
        <div>
          <h2 className="mb-3">A research-led approach to water recovery</h2>
          <p className="text-muted-foreground text-sm leading-7 max-w-3xl">
            Exploring the intersection of plasma technology, thermal desalination and machine
            learning to support energy-smart water treatment and brine valorization.
          </p>
          <div className="flex flex-wrap gap-6 mt-4 font-semibold text-muted-foreground text-sm">
            <span>QEERI</span>
            <span>QCRI</span>
            <span>HBKU</span>
            <span className="text-[10px] font-normal self-center">RESEARCH COLLABORATION</span>
          </div>
        </div>
        <Note>
          <strong className="font-medium">Research prototype, not a live system.</strong>
          <p className="mt-1 text-muted-foreground">
            All model outputs are demo predictions until backend connection. No live plant or
            database is connected.
          </p>
        </Note>
      </div>
    </Page>
  );
}
function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  label: string;
}) {
  return (
    <Button
      variant={on ? "default" : "outline"}
      size="sm"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
    >
      <span
        className={`size-2 rounded-full ${on ? "bg-primary-foreground" : "bg-muted-foreground"}`}
      />
      {label}: {on ? "ON" : "OFF"}
    </Button>
  );
}
function PredictionResults({
  result,
  plasma,
  target,
}: {
  result: ReturnType<typeof calculatePrediction>;
  plasma: boolean;
  target: string;
}) {
  return (
    <div>
      <div className="flex justify-between mb-4">
        <span className="badge">
          <Zap size={12} />
          Plasma {plasma ? "ON" : "OFF"}
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {targets.map((item) => (
          <div
            key={item.key}
            className={`p-4 rounded-md ${target === item.label ? "bg-accent" : "bg-muted"}`}
          >
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <div className="text-2xl font-semibold mt-2">
              {result[item.key].toFixed(item.decimals)}
              {item.unit && (
                <span className="text-sm text-muted-foreground font-normal ml-2">{item.unit}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground mt-4">
        Placeholder uncertainty: ±{result.uncertainty.toFixed(2)} pp recovery. Not a calibrated
        interval.
      </p>
    </div>
  );
}
export function Prediction() {
  const { model, setModel } = useModel();
  const { settings } = useResearchSettings();
  const [inputs, setInputs] = useState<Inputs>({ ...defaultInputs, ...settings });
  const [compare, setCompare] = useState(false);
  const [status, setStatus] = useState<"empty" | "loading" | "ready" | "error">("empty");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReturnType<typeof calculatePrediction> | null>(null);
  const [other, setOther] = useState<ReturnType<typeof calculatePrediction> | null>(null);
  const selected = modelData.find((m) => m.name === model) ?? modelData[0];
  useEffect(() => {
    setInputs((current) => ({ ...current, ...settings }));
  }, [settings]);
  useEffect(() => {
    const point = { ...inputs, model };
    setResult((previous) => (previous ? calculatePrediction(point) : null));
    setOther((previous) =>
      previous ? calculatePrediction({ ...point, plasma: !point.plasma }) : null,
    );
    setStatus((previous) => (previous === "ready" ? "ready" : "empty"));
  }, [inputs, model]);
  const update = <K extends keyof Inputs>(key: K, value: Inputs[K]) =>
    setInputs((prev) => ({ ...prev, [key]: value }));
  async function predict() {
    setStatus("loading");
    try {
      const point = { ...inputs, model };
      const [a, b] = await Promise.all([
        getPrediction(point),
        getPrediction({ ...point, plasma: !point.plasma }),
      ]);
      setResult(a);
      setOther(b);
      setStatus("ready");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Prediction unavailable. Please try again.");
      setStatus("error");
    }
  }
  return (
    <Page
      title="Run prediction"
      subtitle="Explore an operating point and compare plasma-assisted performance."
      action={<span className="badge">Demo mode · No live connection</span>}
    >
      <div className="grid lg:grid-cols-[350px_1fr] gap-6">
        <section className="panel">
          <PanelTitle title="Operating inputs" note="Within the tested experimental range" />
          <div className="p-6 space-y-5">
            <label className="field">
              Prediction model
              <ModelSelect />
            </label>
            <label className="field">
              Target
              <select
                aria-label="Target"
                className="control"
                value={inputs.target}
                onChange={(e) => {
                  const selectedTarget = targets.find((item) => item.label === e.target.value);
                  if (selectedTarget) update("target", selectedTarget.label);
                }}
              >
                {targets.map((item) => (
                  <option key={item.key} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Target temperature
              <select
                aria-label="Target temperature"
                className="control"
                value={inputs.temperature}
                onChange={(e) => update("temperature", Number(e.target.value))}
              >
                {constants.temperatures.map((temperature) => (
                  <option key={temperature} value={temperature}>
                    {temperature} °C
                  </option>
                ))}
              </select>
              <span className="section-note">Choose one of the three tested set points.</span>
            </label>
            <label className="field">
              Run time
              <select
                aria-label="Run time"
                className="control"
                value={inputs.time}
                onChange={(e) => update("time", Number(e.target.value))}
              >
                {predictionTimes.map((time) => (
                  <option key={time} value={time}>
                    {time} min
                  </option>
                ))}
              </select>
              <span className="section-note">
                Every 5 min. Tested: 60, 90, 120; other choices are interpolated demo points.
              </span>
            </label>
            <div className="flex items-center justify-between text-xs font-medium">
              <span>Plasma state</span>
              <Toggle label="Plasma" on={inputs.plasma} onChange={(v) => update("plasma", v)} />
            </div>
            <div className="bg-muted p-3 rounded-md flex justify-between items-center gap-3 text-xs">
              <span className="text-muted-foreground">Initial water volume</span>
              <strong>{inputs.volume} mL</strong>
              <Link to="/constants" className="text-primary">
                Edit constants
              </Link>
            </div>
            <details className="border-t border-b py-3">
              <summary className="text-xs font-medium flex items-center justify-between cursor-pointer">
                Advanced settings
                <ChevronDown size={15} />
              </summary>
              <p className="section-note mb-3">
                Recorded assumptions only; not inputs to the three-feature demo model.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { key: "duty", label: "Duty cycle (%)" },
                    { key: "voltage", label: "Voltage (V)" },
                    { key: "gap", label: "Plasma-to-liquid gap (mm)" },
                    { key: "power", label: "Power (W)" },
                    { key: "salinity", label: "Salinity (g/L)" },
                  ] as const
                ).map((f) => (
                  <label className="field" key={f.key}>
                    {f.label}
                    <input
                      className="control w-full"
                      type="number"
                      min={0}
                      value={inputs[f.key]}
                      onChange={(e) => update(f.key, Number(e.target.value))}
                    />
                  </label>
                ))}
              </div>
            </details>
            <Button className="w-full" onClick={predict} disabled={status === "loading"}>
              {status === "loading" ? <LoaderCircle className="animate-spin" /> : <Play />}
              {status === "loading" ? "Calculating…" : "Run demo prediction"}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => {
                setInputs({ ...defaultInputs, ...settings });
                setModel(defaultInputs.model);
                setCompare(false);
                setResult(null);
                setOther(null);
                setStatus("empty");
              }}
            >
              <RotateCcw />
              Reset inputs
            </Button>
          </div>
        </section>
        <div className="space-y-6">
          <section className="panel">
            <PanelTitle
              title="Prediction results"
              note={predictionLabel}
              action={<Toggle label="Compare ON vs OFF" on={compare} onChange={setCompare} />}
            />
            <div className="p-6" aria-live="polite">
              {status === "empty" && (
                <div className="min-h-64 flex flex-col items-center justify-center text-center bg-muted rounded-md">
                  <Sparkles size={28} className="text-teal mb-4" />
                  <h3>Awaiting a demo prediction</h3>
                  <p className="section-note">
                    {model} · {inputs.temperature} °C · {inputs.time} min · Plasma{" "}
                    {inputs.plasma ? "ON" : "OFF"}
                  </p>
                  <p className="section-note mt-3">{predictionLabel}</p>
                </div>
              )}
              {status === "loading" && (
                <div className="min-h-64 flex items-center justify-center gap-3 text-muted-foreground">
                  <LoaderCircle className="animate-spin" size={20} />
                  Calculating demo results…
                </div>
              )}
              {status === "error" && (
                <div className="info-band text-destructive">
                  <TriangleAlert size={20} />
                  {error}
                  <Button variant="outline" onClick={predict}>
                    Retry prediction
                  </Button>
                </div>
              )}
              {status === "ready" && result && (
                <>
                  <div className={`grid gap-5 ${compare ? "sm:grid-cols-2" : ""}`}>
                    <PredictionResults
                      result={result}
                      plasma={inputs.plasma}
                      target={inputs.target}
                    />
                    {compare && other && (
                      <PredictionResults
                        result={other}
                        plasma={!inputs.plasma}
                        target={inputs.target}
                      />
                    )}
                  </div>
                  <div className="mt-5">
                    <Note>
                      {model === "Mean baseline"
                        ? "The mean baseline ignores plasma and operating conditions; it cannot estimate a plasma benefit."
                        : "At this operating point, the illustrative demo predicts increased evaporation performance with plasma compared with the corresponding plasma-OFF condition."}
                    </Note>
                  </div>
                  <p className="section-note mt-3">
                    Advanced settings recorded: {inputs.duty}% duty · {inputs.voltage} V ·{" "}
                    {inputs.gap} mm gap · {inputs.power} W · {inputs.salinity} g/L. These plasma
                    settings are not used by the three-feature demo model.
                  </p>
                </>
              )}
            </div>
          </section>
          <section className="panel">
            <PanelTitle
              title="Selected model"
              action={<span className="badge">Illustrative model</span>}
            />
            <div className="p-6">
              <h2 className="text-primary mb-4">{model}</h2>
              <div className="grid sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <p className="text-muted-foreground mb-1">Validation method</p>
                  <p>Leave-one-condition-out cross-validation</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Inputs used</p>
                  <p>
                    {model === "Mean baseline"
                      ? "Training-set mean only"
                      : "Temperature, run time, plasma ON/OFF"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Strengths</p>
                  <p className="leading-6">{selected?.strength}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Limitations</p>
                  <p className="leading-6">{selected?.limitation}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Page>
  );
}
export function Comparison() {
  const { model } = useModel();
  const [view, setView] = useState("New condition");
  const [metric, setMetric] = useState<"r2" | "mae">("r2");
  const factor = view === "New condition" ? 1 : view === "Unseen temperature" ? 0.84 : 0.91;
  const data = modelData.map((d) => ({
    ...d,
    recoveryR2: d.recoveryR2 * factor,
    rateR2: d.rateR2 * factor,
    recoveryMae: d.recoveryMae / factor,
    rateMae: d.rateMae / factor,
  }));
  const selected = modelData.find((d) => d.name === model);
  return (
    <Page
      title="Model comparison"
      subtitle="Compare predictive performance across validation scenarios."
      action={<ModelSelect />}
    >
      <div className="flex flex-wrap justify-between gap-4 mb-5">
        <div className="toggle">
          {["New condition", "Unseen temperature", "Unseen run time"].map((v) => (
            <Button
              variant="ghost"
              size="sm"
              key={v}
              className={v === view ? "chosen" : ""}
              onClick={() => setView(v)}
            >
              {v}
            </Button>
          ))}
        </div>
        <span className="badge">Illustrative metrics · Not validated results</span>
      </div>
      <section className="panel overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {[
                "Model",
                "Recovery R²",
                "Recovery MAE (pp)",
                "Evaporation-rate R²",
                "Evaporation-rate MAE (g/min)",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.name} className={d.name === model ? "selected" : ""}>
                <td className="font-medium">
                  {d.name}
                  {d.name === model && <Check size={13} className="inline ml-3 text-primary" />}
                </td>
                <td>{d.recoveryR2.toFixed(3)}</td>
                <td>{d.recoveryMae.toFixed(2)}</td>
                <td>{d.rateR2.toFixed(3)}</td>
                <td>{d.rateMae.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <div className="grid xl:grid-cols-[1.6fr_1fr] gap-6 mt-6">
        <section className="panel">
          <PanelTitle
            title="Performance by model"
            note={`${view} · demo cross-validation metrics`}
            action={
              <div className="toggle">
                <Button
                  variant="ghost"
                  size="sm"
                  className={metric === "r2" ? "chosen" : ""}
                  onClick={() => setMetric("r2")}
                >
                  R²
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={metric === "mae" ? "chosen" : ""}
                  onClick={() => setMetric("mae")}
                >
                  MAE
                </Button>
              </div>
            }
          />
          <MetricChart data={data} metric={metric} selected={model} />
          <p className="section-note px-6 pb-5">
            {metric === "r2"
              ? "Higher R² indicates better fit."
              : "Lower MAE is better. Targets have different units; compare models within each target, not the two targets with each other."}
          </p>
        </section>
        <section className="space-y-5">
          <Note>
            <strong>Validation without replicate leakage</strong>
            <p className="mt-2">
              {view === "New condition"
                ? "Each test fold holds out one full operating condition and all three of its replicates."
                : view === "Unseen temperature"
                  ? "Each fold holds out all conditions and replicates at one temperature."
                  : "Each fold holds out all conditions and replicates at one run time."}
            </p>
          </Note>
          <div className="panel p-6">
            <h2>{model}</h2>
            <p className="section-note mt-3">{selected?.strength}</p>
            <h3 className="mt-4">Limitations</h3>
            <p className="section-note">{selected?.limitation}</p>
            <Button variant="outline" asChild className="mt-5">
              <Link to="/run-prediction">
                Predict with this model
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </Page>
  );
}
export function Benefit() {
  return (
    <Page
      title="Plasma benefit map"
      subtitle="Measured plasma effects across the experimental operating grid."
    >
      <div className="mb-6">
        <Note>
          Each cell equals mean plasma-ON result minus mean plasma-OFF result, across three
          replicates per condition. Values are supplied research summaries; model predictions
          elsewhere are illustrative.
        </Note>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="panel">
          <PanelTitle
            title="Plasma increase in recovery"
            note="Absolute change · percentage points"
          />
          <Heatmap />
        </section>
        <section className="panel">
          <PanelTitle title="Plasma increase in evaporation rate" note="Absolute change · g/min" />
          <Heatmap rate />
        </section>
      </div>
      <div className="mt-6 p-6 bg-muted border-y flex gap-4">
        <Zap size={23} className="text-teal shrink-0" />
        <div>
          <h2>Shorter runs, greater plasma benefit</h2>
          <p className="text-sm text-muted-foreground mt-2 leading-7">
            Plasma gives its largest measured benefit at 60 minutes. The benefit decreases at longer
            run times.
          </p>
          <p className="section-note mt-2">
            Recovery gains reach +10.69 percentage points at 65 °C and 60 min. Evaporation-rate
            gains reach +0.912 g/min at the same condition.
          </p>
        </div>
      </div>
      <Button variant="outline" className="mt-6" asChild>
        <Link to="/run-prediction">
          Explore an operating point
          <ArrowRight />
        </Link>
      </Button>
    </Page>
  );
}
const axisKeys = Object.keys(axisLabels) as AxisKey[];
function AxisSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: AxisKey;
  onChange: (key: AxisKey) => void;
}) {
  return (
    <label className="field">
      {label}
      <select
        className="control"
        value={value}
        onChange={(e) => {
          const found = axisKeys.find((k) => k === e.target.value);
          if (found) onChange(found);
        }}
      >
        {axisKeys.map((k) => (
          <option key={k} value={k}>
            {axisLabels[k]}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Dataset() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [status, setStatus] = useState("loading");
  const [temperature, setTemperature] = useState("All");
  const [time, setTime] = useState("All");
  const [plasma, setPlasma] = useState("All");
  const [variable, setVariable] = useState<"recovery" | "rate">("recovery");
  const [x, setX] = useState<AxisKey>("time");
  const [y, setY] = useState<AxisKey>("recovery");
  const [page, setPage] = useState(0);
  useEffect(() => {
    let active = true;
    getDatasetRuns()
      .then((data) => {
        if (active) {
          setRuns(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);
  const filtered = runs.filter(
    (r) =>
      (temperature === "All" || r.temperature === Number(temperature)) &&
      (time === "All" || r.time === Number(time)) &&
      (plasma === "All" || r.plasma === plasma),
  );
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
    const headers = [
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
    ];
    const csv = [
      headers.join(","),
      ...filtered.map((r) =>
        [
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
        ].join(","),
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "plasma-measurement-dataset.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <Page
      title="Dataset explorer"
      subtitle="Inspect the 54 distillate records from the Measurement Dataset worksheet."
      action={
        <Button variant="outline" disabled={!filtered.length} onClick={download}>
          <Download />
          Export CSV
        </Button>
      }
    >
      <div className="flex flex-wrap gap-4 items-end mb-6">
        {[
          {
            label: "Temperature",
            value: temperature,
            values: ["All", "65", "70", "75"],
            set: setTemperature,
            unit: " °C",
          },
          {
            label: "Run time",
            value: time,
            values: ["All", "60", "90", "120"],
            set: setTime,
            unit: " min",
          },
          {
            label: "Plasma state",
            value: plasma,
            values: ["All", "OFF", "ON"],
            set: setPlasma,
            unit: "",
          },
        ].map((f) => (
          <label key={f.label} className="field min-w-32">
            {f.label}
            <select
              aria-label={f.label}
              className="control"
              value={f.value}
              onChange={(e) => {
                f.set(e.target.value);
                setPage(0);
              }}
            >
              {f.values.map((v) => (
                <option key={v} value={v}>
                  {v === "All" ? "All conditions" : v + f.unit}
                </option>
              ))}
            </select>
          </label>
        ))}
        <label className="field">
          Output variable
          <select
            className="control"
            value={variable}
            onChange={(e) => {
              const v = e.target.value === "rate" ? "rate" : "recovery";
              setVariable(v);
              setY(v);
            }}
          >
            <option value="recovery">Recovery (%)</option>
            <option value="rate">Evaporation rate (g/min)</option>
          </select>
        </label>
        <Button variant="ghost" onClick={reset}>
          <RotateCcw />
          Reset filters
        </Button>
        <span className="badge mb-1">{filtered.length} / 54 runs · Measurement Dataset</span>
      </div>
      {status === "loading" ? (
        <div className="p-12 flex gap-3 justify-center">
          <LoaderCircle className="animate-spin" />
          Loading Measurement Dataset…
        </div>
      ) : status === "error" ? (
        <Note>
          Measurement Dataset could not be loaded.
          <Button
            variant="outline"
            onClick={() => {
              setRuns(dataset);
              setStatus("ready");
            }}
          >
            Retry
          </Button>
        </Note>
      ) : filtered.length === 0 ? (
        <Note>
          No runs match these filters.
          <Button variant="outline" onClick={reset}>
            Clear filters
          </Button>
        </Note>
      ) : (
        <>
          <section className="panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    {[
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
                    ].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(page * 9, page * 9 + 9).map((r) => (
                    <tr key={r.id}>
                      <td className="font-mono text-primary">{r.id}</td>
                      <td>{r.condition}</td>
                      <td>
                        <span className={r.plasma === "ON" ? "badge" : "text-muted-foreground"}>
                          {r.plasma}
                        </span>
                      </td>
                      <td>{r.replicate}</td>
                      <td>{r.temperature} °C</td>
                      <td>{r.time} min</td>
                      <td>{r.mass.toFixed(1)} g</td>
                      <td className={variable === "recovery" ? "font-semibold text-primary" : ""}>
                        {r.recovery.toFixed(2)}%
                      </td>
                      <td className={variable === "rate" ? "font-semibold text-primary" : ""}>
                        {r.rate.toFixed(3)} g/min
                      </td>
                      <td>{r.ph.toFixed(2)}</td>
                      <td>{r.orp} mV</td>
                      <td>{r.conductivity.toFixed(1)} mS/cm</td>
                      <td>{r.tension.toFixed(1)} mN/m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between items-center p-4 border-t text-xs text-muted-foreground">
              <span>
                Showing {page * 9 + 1}–{Math.min(filtered.length, page * 9 + 9)} of{" "}
                {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={(page + 1) * 9 >= filtered.length}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </section>
          <div className="grid xl:grid-cols-2 gap-6 mt-6">
            <section className="panel">
              <PanelTitle title="Operating relationships" />
              <div className="grid grid-cols-2 gap-3 px-6 pt-5">
                <AxisSelect label="X-axis" value={x} onChange={setX} />
                <AxisSelect label="Y-axis" value={y} onChange={setY} />
              </div>
              <DatasetScatter runs={filtered} x={x} y={y} />
            </section>
            <section className="panel">
              <PanelTitle title="Replicate spread" note={axisLabels[variable]} />
              <ReplicateChart runs={filtered} variable={variable} />
              <p className="section-note px-6 pb-6">
                Each point is a run, ordered by condition and replicate. Three replicates quantify
                experimental variability; connecting lines are a visual guide, not a time series.
              </p>
            </section>
          </div>
        </>
      )}
      <div className="mt-6">
        <Note>
          This table contains synthetic demo values, not the original experimental measurements.
          Three replicates per operating condition quantify experimental variability.
        </Note>
      </div>
    </Page>
  );
}
export function Importance() {
  const { model } = useModel();
  const selected = modelData.find((d) => d.name === model);
  return (
    <Page
      title="Feature importance"
      subtitle="Understand the relative contribution of experimental inputs."
      action={<ModelSelect />}
    >
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
        <section className="panel">
          <PanelTitle
            title={`${model} · input contributions`}
            note="Illustrative relative importance (%)"
            action={<span className="badge">Demo values</span>}
          />
          <ImportanceChart values={selected?.importance ?? [0, 0, 0]} />
        </section>
        <div className="space-y-5">
          <Note>
            Feature importance describes how strongly each input contributed to the model’s
            predictions. It does not prove causation.
          </Note>
          <div className="panel p-6">
            <h2>Model interpretation</h2>
            <p className="section-note mt-3">
              {model === "Mean baseline"
                ? "The mean baseline uses no input features. All feature contributions are zero."
                : `For this illustrative ${model} model, ${selected?.importance[1] && selected.importance[1] > (selected.importance[0] ?? 0) ? "run time" : "temperature"} is the strongest contributor.`}
            </p>
            <p className="section-note mt-4">
              Values are synthetic and are not computed from a fitted model. The three-feature demo
              includes temperature, run time and plasma state only.
            </p>
            <Button variant="outline" className="mt-5" asChild>
              <Link to="/model-comparison">
                Compare models
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Page>
  );
}
export function Constants() {
  const { settings, saveSettings, resetSettings } = useResearchSettings();
  const [draft, setDraft] = useState<ResearchSettings>(settings);
  const [saved, setSaved] = useState(false);
  useEffect(() => setDraft(settings), [settings]);
  const rows = [
    ["Temperatures tested", "65, 70, 75 °C", "Three discrete set points"],
    ["Run times tested", "60, 90, 120 min", "Three discrete durations"],
    ["Plasma state", "OFF / ON", "Paired operating conditions"],
    ["Replicates per condition", "3", "Experimental variability"],
    ["Operating conditions", "18", "3 temperatures × 3 times × 2 plasma states"],
    ["Total measurements", "54", "18 conditions × 3 replicates"],
    [
      "Validation approach",
      "Leave-one-condition-out",
      "Hold out one condition and all three replicates",
    ],
  ];
  const generalFields = [
    { key: "volume", label: "Initial water volume", unit: "mL", min: 1, step: 1 },
    { key: "duty", label: "Duty cycle", unit: "%", min: 1, step: 1, max: 100 },
    { key: "power", label: "Power", unit: "W", min: 1, step: 1 },
    { key: "salinity", label: "Salinity", unit: "g/L", min: 0.1, step: 0.1 },
  ] as const;
  const plasmaFields = [
    { key: "voltage", label: "Voltage", unit: "V", min: 1, step: 1 },
    { key: "gap", label: "Plasma-to-liquid gap", unit: "mm", min: 0.1, step: 0.1 },
  ] as const;
  const update = <K extends keyof ResearchSettings>(key: K, value: ResearchSettings[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  const renderFields = (
    fields: ReadonlyArray<{
      key: keyof ResearchSettings;
      label: string;
      unit: string;
      min: number;
      step: number;
      max?: number;
    }>,
  ) => (
    <div className="grid sm:grid-cols-2 gap-4 mt-4">
      {fields.map((field) => (
        <label className="field" key={field.key}>
          {field.label} ({field.unit})
          <input
            className="control w-full"
            type="number"
            required
            min={field.min}
            max={field.max}
            step={field.step}
            value={draft[field.key]}
            onChange={(e) => update(field.key, Number(e.target.value))}
          />
        </label>
      ))}
    </div>
  );
  return (
    <Page
      title="Constants and assumptions"
      subtitle="Scientific context and boundaries for interpreting the prototype."
    >
      <section className="panel mb-8">
        <PanelTitle
          title="Editable setup constants"
          note="Saved in this browser and applied as defaults to new predictions."
          action={saved ? <span className="badge">Saved</span> : undefined}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSettings(draft);
            setSaved(true);
          }}
        >
          <div className="grid lg:grid-cols-2 gap-8 p-6">
            <section>
              <h3>General setup</h3>
              <p className="section-note mt-1">Water, energy, and operating defaults.</p>
              {renderFields(generalFields)}
            </section>
            <section className="border-t lg:border-t-0 lg:border-l pt-6 lg:pt-0 lg:pl-8">
              <h3>Plasma setup</h3>
              <p className="section-note mt-1">Electrical and plasma-to-liquid distance defaults.</p>
              {renderFields(plasmaFields)}
            </section>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t px-6 py-4">
            <Button type="submit">
              <Check />
              Save constants
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setDraft(defaultResearchSettings);
                resetSettings();
                setSaved(false);
              }}
            >
              <RotateCcw />
              Reset defaults
            </Button>
            <span className="section-note">Voltage: 12,000 V · Gap: 5 mm by default.</span>
          </div>
        </form>
      </section>
      <section className="panel overflow-x-auto">
        <PanelTitle
          title="Fixed experimental design"
          note="These values describe the existing 54-run demo dataset and are not editable."
        />
        <table className="data-table">
          <thead>
            <tr>
              <th>Project constant</th>
              <th>Value</th>
              <th>Interpretation</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i} className={i === 1 ? "font-medium text-primary" : ""}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <div className="mt-6">
        <Note>
          The current model is valid only inside the tested operating grid unless future data expand
          the range. The demo does not establish real-world predictive validity.
        </Note>
      </div>
      <section className="mt-8">
        <h2>Calculation assumptions</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-5 text-sm">
          <div>
            <h3>Recovery</h3>
            <p className="section-note">
              Condensate mass / initial water mass × 100. The demo assumes 1 g/mL water density;
              the current default volume is {settings.volume} mL.
            </p>
          </div>
          <div>
            <h3>Evaporation rate</h3>
            <p className="section-note">
              Condensate mass divided by run time. Collection losses and time-varying evaporation
              are not modeled.
            </p>
          </div>
          <div>
            <h3>Prediction uncertainty</h3>
            <p className="section-note">
              All displayed uncertainty ranges are placeholders, not calibrated confidence or
              prediction intervals.
            </p>
          </div>
        </div>
      </section>
    </Page>
  );
}
export function Project() {
  return (
    <Page
      title="Project information"
      subtitle="Energy-Smart Solar-Assisted Plasma Technology for Sustainable Water Desalination and Brine Valorization"
    >
      <section className="border-y py-8">
        <div className="eyebrow mb-3">Research objective</div>
        <h2 className="text-xl leading-9 max-w-4xl font-medium">
          Develop and validate a plasma-assisted thermal desalination system that improves water
          recovery and evaporation efficiency while supporting lower-energy, solar-assisted
          operation.
        </h2>
      </section>
      <h2 className="mt-8 mb-5">Research work packages</h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            name: "Plasma-water characterization",
            icon: Microscope,
            note: "Characterize plasma-induced changes in water properties.",
          },
          {
            name: "Lab-scale evaporation and disinfection validation",
            icon: FlaskConical,
            note: "Evaluate water recovery, evaporation and treatment outcomes.",
          },
          {
            name: "Solar-assisted pilot-scale deployment",
            icon: Sun,
            note: "Explore integration with renewable thermal energy.",
          },
          {
            name: "Life-cycle and economic assessment",
            icon: Leaf,
            note: "Assess environmental impact and economic feasibility.",
          },
        ].map((p, i) => (
          <div className="panel p-5" key={p.name}>
            <div className="flex justify-between items-center mb-5">
              <p.icon size={24} className="text-teal" />
              <span className="eyebrow">WP 0{i + 1}</span>
            </div>
            <h3 className="leading-6">{p.name}</h3>
            <p className="section-note mt-3">{p.note}</p>
          </div>
        ))}
      </div>
      <section className="mt-9">
        <h2>Research partners</h2>
        <p className="section-note">
          Partner placeholders · no official logos or affiliation endorsements
        </p>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-6 py-8 text-lg font-semibold text-muted-foreground">
          {["QEERI", "QCRI", "CSE", "Université de Montréal", "QEWC"].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </section>
      <Note>
        This frontend prototype is for researchers at QEERI, QCRI and HBKU. It is not connected to a
        live plant or database; all model predictions remain demo outputs until backend connection.
      </Note>
    </Page>
  );
}
