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
  History,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, ModelSelect, useModel } from "./shell";
import { useResearchSettings } from "./settings";
import {
  Heatmap,
  PerformanceChart,
  EnergyChart,
  WaterPropertyChart,
  MetricChart,
  ImportanceChart,
  DatasetScatter,
  ReplicateChart,
  PredictionHistoryChart,
  type PredictionHistoryMetric,
  axisLabels,
  type AxisKey,
} from "./charts";
import {
  constants,
  performance,
  energyPerformance,
  getEnergyPerformance,
  modelData,
  defaultInputs,
  calculatePrediction,
  getChemistryResults,
  getPrediction,
  getDatasetRuns,
  dataset,
  predictionLabel,
  predictionTimes,
  targets,
  chemistryGroups,
  chemistryAnalytes,
  defaultResearchSettings,
  type Inputs,
  type ChemistryReading,
  type ResearchSettings,
  type Run,
} from "@/lib/mock-data";
import {
  clearPredictionHistory,
  getPredictionHistory,
  savePredictionRun,
  type PredictionRun,
} from "@/lib/run-history";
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
  const [dashboardEnergy, setDashboardEnergy] = useState(energyPerformance);
  const [energyTemperature, setEnergyTemperature] = useState(70);
  useEffect(() => {
    let active = true;
    getEnergyPerformance(energyTemperature).then((data) => {
      if (active) setDashboardEnergy(data);
    });
    return () => {
      active = false;
    };
  }, [energyTemperature]);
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
      <section className="panel mt-6">
        <PanelTitle
          title="Energy use with plasma ON vs OFF"
          note={`Mean recorded theoretical energy at ${energyTemperature} °C · three replicates per condition`}
          action={
            <label className="field min-w-28">
              Temperature
              <select
                className="control"
                value={energyTemperature}
                onChange={(event) => setEnergyTemperature(Number(event.target.value))}
              >
                {constants.temperatures.map((temperature) => (
                  <option key={temperature} value={temperature}>
                    {temperature} °C
                  </option>
                ))}
              </select>
            </label>
          }
        />
        <EnergyChart data={dashboardEnergy} />
        <div className="px-6 py-4 border-t text-[11px] text-muted-foreground">
          Every bar is the average of its three workbook replicates; labels show the mean energy in
          kJ.
        </div>
      </section>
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
  chemistryGroup,
  chemistry,
}: {
  result: ReturnType<typeof calculatePrediction>;
  plasma: boolean;
  target: string;
  chemistryGroup: Inputs["chemistryGroup"];
  chemistry: ChemistryReading[];
}) {
  return (
    <div>
      <div className="flex justify-between mb-4">
        <span className="badge">
          <Zap size={12} />
          Plasma {plasma ? "ON" : "OFF"}
        </span>
      </div>
      {chemistryGroup !== "none" && (
        <div className="mb-5">
          <p className="text-xs font-medium mb-3">
            {chemistryGroup === "anions" ? "IC – anions" : "ICP-OES – elements"} · recorded dataset
            values (mg/L)
          </p>
          {chemistry.length ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {chemistry.map((reading) => (
                <div key={reading.label} className="bg-muted p-3 rounded-md">
                  <p className="text-[11px] text-muted-foreground">{reading.label}</p>
                  <p className="font-semibold mt-1">{reading.value} mg/L</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="section-note">No matching chemistry record for this operating point.</p>
          )}
        </div>
      )}
      {chemistryGroup === "none" && (
        <>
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
                    <span className="text-sm text-muted-foreground font-normal ml-2">
                      {item.unit}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground mt-4">
            Placeholder uncertainty: ±{result.uncertainty.toFixed(2)} pp recovery. Not a calibrated
            interval.
          </p>
        </>
      )}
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
  const [chemistry, setChemistry] = useState<ChemistryReading[]>([]);
  const [otherChemistry, setOtherChemistry] = useState<ChemistryReading[]>([]);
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
  useEffect(() => {
    if (status !== "ready" || inputs.chemistryGroup === "none") {
      setChemistry([]);
      setOtherChemistry([]);
      return;
    }
    let active = true;
    const point = { ...inputs, model };
    Promise.all([
      getChemistryResults(point),
      getChemistryResults({ ...point, plasma: !point.plasma }),
    ]).then(([current, comparison]) => {
      if (active) {
        setChemistry(current);
        setOtherChemistry(comparison);
      }
    });
    return () => {
      active = false;
    };
  }, [inputs, model, status]);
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
      savePredictionRun(point, a);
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
      action={
        <div className="flex items-center gap-3">
          <span className="badge">Demo mode · No live connection</span>
          <Button variant="outline" asChild>
            <Link to="/run-history">
              <History />
              Run history
            </Link>
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <section className="panel">
          <PanelTitle
            title="Operating inputs"
            note="Within the tested experimental range"
            action={
              <div className="flex flex-col items-start gap-2 text-xs font-medium">
                <span>Plasma state</span>
                <Toggle label="Plasma" on={inputs.plasma} onChange={(v) => update("plasma", v)} />
              </div>
            }
          />
          <div className="p-6 space-y-5">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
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
              {(
                [
                  { key: "duty", label: "Duty cycle (%)", min: 0 },
                  { key: "frequency", label: "Frequency (kHz)", min: 0 },
                  { key: "replicate", label: "Replicate", min: 1 },
                ] as const
              ).map((field) => (
                <label className="field" key={field.key}>
                  {field.label}
                  <input
                    className="control w-full"
                    type="number"
                    min={field.min}
                    value={inputs[field.key]}
                    onChange={(e) => update(field.key, Number(e.target.value))}
                  />
                </label>
              ))}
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
              {(
                [
                  { key: "gap", label: "Effective gap (mm)", min: 0 },
                  { key: "roomTemperature", label: "Room temperature (°C)", min: 0 },
                  { key: "heatCapacity", label: "Specific heat capacity (kJ/kg·K)", min: 0 },
                ] as const
              ).map((field) => (
                <label className="field" key={field.key}>
                  {field.label}
                  <input
                    className="control w-full"
                    type="number"
                    min={field.min}
                    value={inputs[field.key]}
                    onChange={(e) => update(field.key, Number(e.target.value))}
                  />
                </label>
              ))}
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
                Additional experimental parameters
                <ChevronDown size={15} />
              </summary>
              <p className="section-note mb-3">
                Secondary operating conditions. The visible protocol inputs above are used in the
                experiment record; the demo uses thermal and electrical values for derived energy
                outputs.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { key: "voltage", label: "Applied voltage (kV)" },
                    { key: "vacuum", label: "Target vacuum (inHg)" },
                    { key: "power", label: "Electrical power (W)" },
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
              action={
                <div className="flex flex-wrap items-end justify-end gap-3">
                  <label className="field min-w-48">
                    Water chemistry analysis
                    <select
                      aria-label="Water chemistry analysis"
                      className="control"
                      value={inputs.chemistryGroup}
                      onChange={(e) => {
                        const chemistryGroup = e.target.value as Inputs["chemistryGroup"];
                        update("chemistryGroup", chemistryGroup);
                        update("analyte", chemistryAnalytes[chemistryGroup][0] ?? "");
                      }}
                    >
                      {chemistryGroups.map((group) => (
                        <option key={group.key} value={group.key}>
                          {group.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Toggle label="Compare ON vs OFF" on={compare} onChange={setCompare} />
                </div>
              }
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
                      chemistryGroup={inputs.chemistryGroup}
                      chemistry={chemistry}
                    />
                    {compare && other && (
                      <PredictionResults
                        result={other}
                        plasma={!inputs.plasma}
                        target={inputs.target}
                        chemistryGroup={inputs.chemistryGroup}
                        chemistry={otherChemistry}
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
                    Recorded operating conditions: replicate {inputs.replicate} · {inputs.duty}%
                    duty · {inputs.frequency} kHz · {inputs.voltage} kV · {inputs.gap} mm effective
                    gap · {inputs.vacuum} inHg · {inputs.roomTemperature} °C room temperature ·{" "}
                    {inputs.heatCapacity} kJ/kg·K · {inputs.power} W · {inputs.salinity} g/L. Energy
                    outputs use the recorded thermal and electrical settings; performance remains an
                    illustrative demo model.
                  </p>
                  <p className="section-note mt-2">
                    This prediction was saved to your browser&apos;s run history.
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
                      : "Temperature, run time, plasma ON/OFF; extended operating conditions are recorded for backend integration"}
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
export function OptimizeParameters() {
  const { model } = useModel();
  const [objective, setObjective] = useState<"recovery" | "rate" | "efficiency">("recovery");
  const [hasGenerated, setHasGenerated] = useState(false);
  const ranked = constants.temperatures
    .flatMap((temperature) =>
      constants.times.flatMap((time) =>
        [false, true].map((plasma) => {
          const result = calculatePrediction({
            ...defaultInputs,
            model,
            temperature,
            time,
            plasma,
          });
          return { temperature, time, plasma, ...result };
        }),
      ),
    )
    .sort((a, b) => {
      if (objective === "efficiency") return a.specificEnergy - b.specificEnergy;
      return b[objective] - a[objective];
    });
  const objectiveCopy = {
    recovery: { label: "Recovery", unit: "%", digits: 2, direction: "Highest" },
    rate: { label: "Evaporation rate", unit: "g/min", digits: 3, direction: "Highest" },
    efficiency: {
      label: "Specific energy consumption",
      unit: "kWh/kg",
      digits: 2,
      direction: "Lowest",
    },
  } as const;
  const selectedObjective = objectiveCopy[objective];
  const valueFor = (condition: (typeof ranked)[number]) =>
    objective === "efficiency" ? condition.specificEnergy : condition[objective];
  const best = ranked[0];
  return (
    <Page
      title="Optimize parameters"
      subtitle="Rank the tested operating conditions by the optimization objective."
      action={<ModelSelect />}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <label className="field min-w-64">
          Optimize for
          <select
            className="control"
            value={objective}
            onChange={(event) => {
              setObjective(event.target.value as "recovery" | "rate" | "efficiency");
              setHasGenerated(false);
            }}
          >
            <option value="recovery">Highest recovery</option>
            <option value="rate">Highest evaporation rate</option>
            <option value="efficiency">Lowest specific energy consumption</option>
          </select>
        </label>
        <Button
          size="lg"
          className="h-14 px-10 text-base shadow-lg"
          onClick={() => setHasGenerated(true)}
        >
          <Sparkles className="size-5" />
          Generate optimal results
        </Button>
        <span className="badge">
          {selectedObjective.direction} {selectedObjective.label}
        </span>
      </div>
      {!hasGenerated ? (
        <section className="panel p-8 text-center mb-6">
          <Sparkles className="size-6 text-primary mx-auto mb-3" />
          <h2 className="font-semibold">Ready to find optimal conditions</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Choose an objective, then generate the top tested operating conditions and their
            predicted results.
          </p>
        </section>
      ) : (
        <>
          {best && (
            <section className="panel border-2 border-primary mb-6">
              <PanelTitle
                title="Rank #1 · recommended operating condition"
                note={`Best predicted ${selectedObjective.label.toLowerCase()} across the tested grid.`}
                action={<span className="badge">Top condition</span>}
              />
              <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4 p-6">
                {[
                  ["Target temperature", `${best.temperature} °C`],
                  ["Experimental duration", `${best.time} min`],
                  ["Plasma state", best.plasma ? "ON" : "OFF"],
                  [
                    selectedObjective.label,
                    `${valueFor(best).toFixed(selectedObjective.digits)} ${selectedObjective.unit}`,
                  ],
                  ["Recovery", `${best.recovery.toFixed(2)} %`],
                ].map(([label, value]) => (
                  <div key={label} className="bg-accent p-4 rounded-md">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-xl font-semibold mt-2">{value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          <section className="panel overflow-hidden">
            <PanelTitle
              title="Top optimized conditions"
              note="All rankings are limited to the measured temperature, duration, and plasma grid."
            />
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Temperature</th>
                    <th>Duration</th>
                    <th>Plasma</th>
                    <th>{selectedObjective.label}</th>
                    <th>Recovery</th>
                    <th>Evaporation rate</th>
                    <th>Specific energy</th>
                  </tr>
                </thead>
                <tbody>
                  {ranked.slice(0, 10).map((condition, index) => (
                    <tr
                      key={`${condition.temperature}-${condition.time}-${condition.plasma}`}
                      className={index === 0 ? "bg-accent font-semibold" : ""}
                    >
                      <td>{index === 0 ? <span className="badge">#1</span> : `#${index + 1}`}</td>
                      <td>{condition.temperature} °C</td>
                      <td>{condition.time} min</td>
                      <td>{condition.plasma ? "ON" : "OFF"}</td>
                      <td>
                        {valueFor(condition).toFixed(selectedObjective.digits)}{" "}
                        {selectedObjective.unit}
                      </td>
                      <td>{condition.recovery.toFixed(2)}%</td>
                      <td>{condition.rate.toFixed(3)} g/min</td>
                      <td>{condition.specificEnergy.toFixed(2)} kWh/kg</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
      <div className="mt-6">
        <Note>
          Rankings are illustrative demo predictions. They do not extrapolate beyond the tested
          65–75 °C and 60–120 minute operating grid.
        </Note>
      </div>
    </Page>
  );
}
const waterProperties = [
  { key: "ph", label: "pH", unit: "", decimals: 2 },
  { key: "orp", label: "ORP", unit: "mV", decimals: 1 },
  { key: "conductivity", label: "Conductivity", unit: "mS/cm", decimals: 2 },
  { key: "tension", label: "Surface tension", unit: "mN/m", decimals: 2 },
] as const;

type WaterPropertyGroup = "water" | "anions" | "elements";
type WaterComparison = {
  key: string;
  label: string;
  unit: string;
  decimals: number;
  off: number;
  on: number;
  offSd: number;
  onSd: number;
  change: number;
  unavailable?: boolean;
};

const chemistryValue = (value: string | undefined) => {
  if (!value) return undefined;
  const numeric = Number.parseFloat(value.replace(/[^\d.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : undefined;
};

const standardDeviation = (values: number[]) => {
  if (values.length < 2) return 0;
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  return Math.sqrt(
    values.reduce((sum, value) => sum + (value - average) ** 2, 0) / (values.length - 1),
  );
};

const waterAnalysisOutcomes = [
  {
    key: "ph" as const,
    label: "pH",
    relevantLabels: ["Nitrate (NO₃⁻)", "Nitrite (NO₂⁻)"],
    context:
      "Derived H⁺ is shown separately because pH itself is a measure of hydrogen-ion activity.",
  },
  {
    key: "orp" as const,
    label: "ORP",
    relevantLabels: ["Nitrate (NO₃⁻)", "Nitrite (NO₂⁻)"],
    context:
      "pH/H⁺ influences electrode potential; nitrate and nitrite are the measured redox-active nitrogen species available in this dataset.",
  },
  {
    key: "conductivity" as const,
    label: "Conductivity",
    relevantLabels: [
      "Sodium (Na)",
      "Chloride (Cl⁻)",
      "Sulfate (SO₄²⁻)",
      "Calcium (Ca)",
      "Magnesium (Mg)",
      "Potassium (K)",
      "Nitrate (NO₃⁻)",
      "Nitrite (NO₂⁻)",
    ],
    context: "Only charged dissolved species with plausible conductivity effects are included.",
  },
];

type IonAssociation = {
  label: string;
  correlation: number;
  relativeShare: number;
  observations: number;
};

const pearsonCorrelation = (pairs: Array<{ x: number; y: number }>) => {
  if (pairs.length < 3) return undefined;
  const averageX = pairs.reduce((sum, pair) => sum + pair.x, 0) / pairs.length;
  const averageY = pairs.reduce((sum, pair) => sum + pair.y, 0) / pairs.length;
  const numerator = pairs.reduce((sum, pair) => sum + (pair.x - averageX) * (pair.y - averageY), 0);
  const xSpread = Math.sqrt(pairs.reduce((sum, pair) => sum + (pair.x - averageX) ** 2, 0));
  const ySpread = Math.sqrt(pairs.reduce((sum, pair) => sum + (pair.y - averageY) ** 2, 0));
  return xSpread && ySpread ? numerator / (xSpread * ySpread) : undefined;
};

const getIonAssociations = (runs: Run[], outcome: (typeof waterAnalysisOutcomes)[number]) => {
  const associations = outcome.relevantLabels.flatMap((label) => {
    const pairs = runs.flatMap((run) => {
      const reading = [...(run.chemistry?.anions ?? []), ...(run.chemistry?.elements ?? [])].find(
        (item) => item.label === label,
      );
      const ionValue = chemistryValue(reading?.value);
      const outcomeValue = run[outcome.key];
      return ionValue === undefined || !Number.isFinite(outcomeValue)
        ? []
        : [{ x: ionValue, y: outcomeValue }];
    });
    const correlation = pearsonCorrelation(pairs);
    return correlation === undefined
      ? []
      : [{ label, correlation, relativeShare: 0, observations: pairs.length }];
  });
  const totalStrength = associations.reduce(
    (sum, association) => sum + Math.abs(association.correlation),
    0,
  );
  return associations
    .map((association) => ({
      ...association,
      relativeShare: totalStrength ? (Math.abs(association.correlation) / totalStrength) * 100 : 0,
    }))
    .sort((a, b) => b.relativeShare - a.relativeShare);
};

const getHydrogenIonSummary = (runs: Run[]) => {
  const valuesFor = (plasma: "ON" | "OFF") =>
    runs
      .filter((run) => run.plasma === plasma && run.ph > 0)
      .map((run) => 10 ** -run.ph * 1_000_000);
  const average = (values: number[]) =>
    values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : undefined;
  const offValues = valuesFor("OFF");
  const onValues = valuesFor("ON");
  return {
    off: average(offValues),
    on: average(onValues),
    offCount: offValues.length,
    onCount: onValues.length,
  };
};

export function WaterProperties() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [temperature, setTemperature] = useState(70);
  const [time, setTime] = useState(90);
  const [propertyGroup, setPropertyGroup] = useState<WaterPropertyGroup>("water");
  const [visualization, setVisualization] = useState<"bar" | "pie">("bar");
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

  const selectedRuns = runs.filter((run) => run.temperature === temperature && run.time === time);
  const mean = (values: number[]) =>
    values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
  const coreComparisons: WaterComparison[] = waterProperties.map((property) => {
    const offValues = selectedRuns
      .filter((run) => run.plasma === "OFF")
      .map((run) => run[property.key]);
    const onValues = selectedRuns
      .filter((run) => run.plasma === "ON")
      .map((run) => run[property.key]);
    const off = mean(offValues);
    const on = mean(onValues);
    return {
      ...property,
      off,
      on,
      offSd: standardDeviation(offValues),
      onSd: standardDeviation(onValues),
      change: on - off,
    };
  });
  const chemistryGroup = propertyGroup === "water" ? undefined : propertyGroup;
  const chemistryComparisons: WaterComparison[] = chemistryGroup
    ? Array.from(
        new Set(
          selectedRuns.flatMap(
            (run) => run.chemistry?.[chemistryGroup].map((reading) => reading.label) ?? [],
          ),
        ),
      ).flatMap((label) => {
        const readingsFor = (plasma: "ON" | "OFF") =>
          selectedRuns
            .filter((run) => run.plasma === plasma)
            .flatMap(
              (run) =>
                run.chemistry?.[chemistryGroup]
                  .filter((reading) => reading.label === label)
                  .map((reading) => chemistryValue(reading.value)) ?? [],
            )
            .filter((value): value is number => value !== undefined);
        const sourceValuesFor = (plasma: "ON" | "OFF") =>
          selectedRuns
            .filter((run) => run.plasma === plasma)
            .flatMap(
              (run) =>
                run.chemistry?.[chemistryGroup]
                  .filter((reading) => reading.label === label)
                  .map((reading) => reading.value) ?? [],
            );
        const offValues = readingsFor("OFF");
        const onValues = readingsFor("ON");
        const hasUnavailableValue = [...sourceValuesFor("OFF"), ...sourceValuesFor("ON")].some(
          (value) => chemistryValue(value) === undefined,
        );
        if (hasUnavailableValue || !offValues.length || !onValues.length) {
          return [
            {
              key: label,
              label,
              unit: "mg/L",
              decimals: 2,
              off: 0,
              on: 0,
              offSd: 0,
              onSd: 0,
              change: 0,
              unavailable: true,
            },
          ];
        }
        const off = mean(offValues);
        const on = mean(onValues);
        return [
          {
            key: label,
            label,
            unit: "mg/L",
            decimals: 2,
            off,
            on,
            offSd: standardDeviation(offValues),
            onSd: standardDeviation(onValues),
            change: on - off,
          },
        ];
      })
    : [];
  const comparisons = propertyGroup === "water" ? coreComparisons : chemistryComparisons;
  const groupTitle =
    propertyGroup === "water"
      ? "Observed plasma effect profile"
      : propertyGroup === "anions"
        ? "IC–anion effect profile"
        : "ICP-OES element effect profile";
  const largestDifference = comparisons
    .filter((property) => !property.unavailable)
    .slice()
    .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))[0];
  const offCount = selectedRuns.filter((run) => run.plasma === "OFF").length;
  const onCount = selectedRuns.filter((run) => run.plasma === "ON").length;

  return (
    <Page
      title="Water properties"
      subtitle="Compare measured distillate water properties with plasma OFF and ON."
      action={<span className="badge">Measurement Dataset</span>}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-4">
          <label className="field min-w-36">
            Target temperature
            <select
              className="control"
              value={temperature}
              onChange={(event) => setTemperature(Number(event.target.value))}
            >
              {constants.temperatures.map((value) => (
                <option key={value} value={value}>
                  {value} °C
                </option>
              ))}
            </select>
          </label>
          <label className="field min-w-36">
            Experimental duration
            <select
              className="control"
              value={time}
              onChange={(event) => setTime(Number(event.target.value))}
            >
              {constants.times.map((value) => (
                <option key={value} value={value}>
                  {value} min
                </option>
              ))}
            </select>
          </label>
          <label className="field min-w-52">
            Measurement group
            <select
              className="control"
              value={propertyGroup}
              onChange={(event) => setPropertyGroup(event.target.value as WaterPropertyGroup)}
            >
              <option value="water">Core water properties</option>
              <option value="anions">IC – anions (mg/L)</option>
              <option value="elements">ICP-OES – elements (mg/L)</option>
            </select>
          </label>
          <label className="field min-w-40">
            Visualization
            <select
              className="control"
              value={visualization}
              onChange={(event) => setVisualization(event.target.value as "bar" | "pie")}
            >
              <option value="bar">Bar chart</option>
              <option value="pie">Pie chart</option>
            </select>
          </label>
        </div>
        <span className="badge">
          {offCount} OFF and {onCount} ON replicates
        </span>
      </div>
      {status === "loading" ? (
        <div className="p-12 flex gap-3 justify-center">
          <LoaderCircle className="animate-spin" />
          Loading measured water properties…
        </div>
      ) : status === "error" ? (
        <Note>The Measurement Dataset could not be loaded.</Note>
      ) : !selectedRuns.length ? (
        <Note>No measured water-property records match this operating condition.</Note>
      ) : !comparisons.length ? (
        <Note>
          No comparable {propertyGroup === "anions" ? "anion" : "element"} measurements are
          available at this condition.
        </Note>
      ) : (
        <>
          <section className="panel mb-6">
            <PanelTitle
              title={groupTitle}
              note="Mean ± sample SD of all available replicates at the selected operating condition."
            />
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 p-6">
              {comparisons.map((property) => (
                <div key={property.key} className="bg-muted p-4 rounded-md">
                  <p className="text-xs text-muted-foreground">{property.label}</p>
                  {property.unavailable ? (
                    <p className="text-sm font-medium mt-3">Not available</p>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div
                          className="rounded-md border p-2"
                          style={{
                            backgroundColor: "color-mix(in srgb, var(--blue) 10%, transparent)",
                            borderColor: "var(--blue)",
                          }}
                        >
                          <p className="text-[10px] font-semibold" style={{ color: "var(--blue)" }}>
                            PLASMA OFF
                          </p>
                          <p className="text-lg font-semibold mt-1">
                            {property.off.toFixed(property.decimals)}
                            {property.unit && (
                              <span className="text-xs font-normal ml-1">{property.unit}</span>
                            )}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-1">
                            mean ± SD: ±{property.offSd.toFixed(property.decimals)}
                          </p>
                        </div>
                        <div
                          className="rounded-md border p-2"
                          style={{
                            backgroundColor: "color-mix(in srgb, var(--teal) 12%, transparent)",
                            borderColor: "var(--teal)",
                          }}
                        >
                          <p className="text-[10px] font-semibold" style={{ color: "var(--teal)" }}>
                            PLASMA ON
                          </p>
                          <p className="text-lg font-semibold mt-1">
                            {property.on.toFixed(property.decimals)}
                            {property.unit && (
                              <span className="text-xs font-normal ml-1">{property.unit}</span>
                            )}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-1">
                            mean ± SD: ±{property.onSd.toFixed(property.decimals)}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        Change (ON − OFF): {property.change >= 0 ? "+" : ""}
                        {property.change.toFixed(property.decimals)} {property.unit}
                      </p>
                    </>
                  )}
                  {property.unavailable && (
                    <p className="text-xs text-muted-foreground mt-1">
                      One or more dataset values are N/A.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
          <div className="grid xl:grid-cols-2 gap-6">
            {comparisons.map((property) => (
              <section className="panel" key={property.key}>
                <PanelTitle
                  title={`${property.label}: Plasma OFF vs ON`}
                  note={`Mean measured value · ${property.unit || "unitless"}`}
                />
                {property.unavailable ? (
                  <div className="chart-box flex items-center justify-center p-6 text-sm text-muted-foreground">
                    Not available: this measurement contains an N/A dataset value.
                  </div>
                ) : (
                  <WaterPropertyChart
                    {...property}
                    visualization={visualization}
                    showPercentage={property.key !== "ph"}
                  />
                )}
              </section>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <section className="panel">
              <PanelTitle
                title="Research interpretation"
                note="Condition-specific comparison, not a causal claim."
              />
              <div className="p-6 text-sm leading-7 text-muted-foreground">
                <p>
                  At {temperature} °C for {time} minutes, the selected comparison uses {offCount}{" "}
                  plasma-OFF and {onCount} plasma-ON replicate records. The largest displayed
                  difference is{" "}
                  {largestDifference ? (
                    <>
                      {largestDifference.label} ({largestDifference.change >= 0 ? "+" : ""}
                      {largestDifference.change.toFixed(largestDifference.decimals)}{" "}
                      {largestDifference.unit || "units"}) versus plasma OFF.
                    </>
                  ) : (
                    "not available because the selected measurements contain N/A values."
                  )}
                </p>
                <p className="mt-3">
                  Use the charts to assess direction and magnitude alongside replicate counts.
                  Additional replicates and uncertainty analysis are needed before attributing a
                  change to plasma treatment.
                </p>
              </div>
            </section>
            <Note>
              <strong className="font-medium">How to read this page.</strong>
              <p className="mt-1 text-muted-foreground">
                Each blue/teal pair compares the same temperature and duration. The displayed values
                are directly averaged from the workbook&apos;s measured records, not model
                predictions.
                {propertyGroup === "water" &&
                  " pH is reported as an absolute ΔpH because pH is logarithmic; other linear measures use percentage change."}
                {propertyGroup !== "water" &&
                  " Values reported as <x are plotted as x, so they should be treated as detection-limit bounds."}
              </p>
            </Note>
          </div>
        </>
      )}
    </Page>
  );
}

export function WaterAnalysis() {
  const [analysisRuns, setAnalysisRuns] = useState<Run[]>([]);
  const [analysisStatus, setAnalysisStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let active = true;
    getDatasetRuns()
      .then((data) => {
        if (!active) return;
        setAnalysisRuns(data);
        setAnalysisStatus("ready");
      })
      .catch(() => {
        if (active) setAnalysisStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);
  const hydrogenIon = getHydrogenIonSummary(analysisRuns);
  const pathways = [
    {
      title: "Acidification pathway",
      flow: "Plasma → reactive nitrogen species → H⁺ → lower pH",
      detail:
        "Nitrate and nitrite can be consistent with nitric/nitrous acid chemistry, but do not prove it caused the pH change.",
    },
    {
      title: "Oxidation pathway",
      flow: "Plasma → H₂O₂ / O₃ / RONS → higher ORP",
      detail:
        "Hydrogen peroxide and ozone are plausible contributors, but were not measured in this dataset.",
    },
    {
      title: "Salt-carryover pathway",
      flow: "Plasma → stronger evaporation / mist droplets → Na⁺, Cl⁻, sulfate → higher conductivity",
      detail:
        "Seawater ions indicate physical brine droplet carryover rather than the direct cause of acidification.",
    },
  ];
  return (
    <Page
      title="Water analysis"
      subtitle="Research interpretation of how plasma ON changes measured distillate properties."
      action={<span className="badge">Evidence-led interpretation</span>}
    >
      <section className="panel mb-6">
        <PanelTitle
          title="Derived hydrogen-ion concentration (H⁺)"
          note="Calculated per replicate from measured pH, then averaged; H⁺ was not independently measured."
        />
        {analysisStatus === "loading" ? (
          <div className="p-8 flex gap-3 justify-center text-sm text-muted-foreground">
            <LoaderCircle className="animate-spin size-4" />
            Calculating H⁺ from pH…
          </div>
        ) : analysisStatus === "error" ||
          hydrogenIon.off === undefined ||
          hydrogenIon.on === undefined ? (
          <div className="p-6">
            <Note>
              Hydrogen-ion concentration could not be calculated from the available pH records.
            </Note>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 p-6">
            <div
              className="rounded-md border p-5"
              style={{
                backgroundColor: "color-mix(in srgb, var(--blue) 10%, transparent)",
                borderColor: "var(--blue)",
              }}
            >
              <p className="text-xs font-semibold" style={{ color: "var(--blue)" }}>
                PLASMA OFF
              </p>
              <p className="text-2xl font-semibold mt-2">
                {hydrogenIon.off.toFixed(2)} <span className="text-sm font-normal">µmol/L</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {(hydrogenIon.off * 0.001008).toFixed(4)} mg/L · n = {hydrogenIon.offCount}
              </p>
            </div>
            <div
              className="rounded-md border p-5"
              style={{
                backgroundColor: "color-mix(in srgb, var(--teal) 12%, transparent)",
                borderColor: "var(--teal)",
              }}
            >
              <p className="text-xs font-semibold" style={{ color: "var(--teal)" }}>
                PLASMA ON
              </p>
              <p className="text-2xl font-semibold mt-2">
                {hydrogenIon.on.toFixed(2)} <span className="text-sm font-normal">µmol/L</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {(hydrogenIon.on * 0.001008).toFixed(4)} mg/L · n = {hydrogenIon.onCount}
              </p>
            </div>
            <div className="rounded-md bg-muted p-5">
              <p className="text-xs font-semibold text-muted-foreground">ON VS OFF</p>
              <p className="text-2xl font-semibold mt-2">
                {hydrogenIon.on >= hydrogenIon.off ? "+" : ""}
                {(((hydrogenIon.on - hydrogenIon.off) / hydrogenIon.off) * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Relative change in pH-derived H⁺ concentration
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="panel mb-6">
        <PanelTitle
          title="Measured-ion association screening"
          note="Relative shares compare the strength of measured ion-property associations across distillate records; they are not causal contributions."
        />
        {analysisStatus === "loading" ? (
          <div className="p-8 flex gap-3 justify-center text-sm text-muted-foreground">
            <LoaderCircle className="animate-spin size-4" />
            Calculating associations from distillate records…
          </div>
        ) : analysisStatus === "error" ? (
          <div className="p-6">
            <Note>Measured-ion associations could not be loaded from the dataset.</Note>
          </div>
        ) : (
          <div className="grid xl:grid-cols-3 gap-4 p-6">
            {waterAnalysisOutcomes.map((outcome) => {
              const associations = getIonAssociations(analysisRuns, outcome);
              return (
                <article key={outcome.key} className="rounded-md border overflow-hidden">
                  <div className="px-4 py-3 bg-muted border-b">
                    <p className="font-semibold">{outcome.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Relevant measured species only
                    </p>
                  </div>
                  <p className="px-4 py-3 text-xs leading-5 text-muted-foreground border-b">
                    {outcome.context}
                  </p>
                  <div className="divide-y">
                    {associations.map((association) => (
                      <div key={association.label} className="px-4 py-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm">{association.label}</span>
                          <span className="text-sm font-semibold">
                            {association.relativeShare.toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                          <span>
                            r = {association.correlation >= 0 ? "+" : ""}
                            {association.correlation.toFixed(2)}
                          </span>
                          <span>n = {association.observations}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <div className="px-6 pb-6">
          <Note>
            <strong className="font-medium">How to interpret the percentages.</strong>
            <p className="mt-1 text-muted-foreground">
              For each water property, the percentages distribute the total absolute correlation
              strength across only the scientifically relevant measured ions listed above, so they
              always sum to 100% within that shortlist. They do not show how much an ion chemically
              caused the result, because plasma state, operating condition, and mist carryover can
              affect several measurements at the same time.
            </p>
          </Note>
        </div>
      </section>

      <section className="panel mb-6">
        <PanelTitle
          title="Three pathways to interpret together"
          note="These pathways are hypotheses informed by observed water chemistry, not direct proof of individual chemical species."
        />
        <div className="grid lg:grid-cols-3 gap-4 p-6">
          {pathways.map((pathway) => (
            <article key={pathway.title} className="bg-muted rounded-md p-5">
              <p className="font-semibold">{pathway.title}</p>
              <p className="text-primary font-medium leading-6 mt-3">{pathway.flow}</p>
              <p className="text-sm leading-6 text-muted-foreground mt-3">{pathway.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="panel">
          <PanelTitle title="How to read the ion results" />
          <div className="p-6 text-sm leading-7 text-muted-foreground">
            <p>
              Hydrogen ions directly lower pH. Nitrate and nitrite may provide supporting evidence
              for nitric/nitrous-acid chemistry, while sodium, chloride, sulfate, magnesium,
              calcium, potassium, and strontium principally indicate brine carryover into the
              distillate.
            </p>
            <p className="mt-3">
              These seawater ions do not themselves explain the acidic pH. Their co-occurrence with
              high conductivity is most useful as evidence of dissolved salt transfer.
            </p>
          </div>
        </section>
        <Note>
          <strong className="font-medium">Interpretation boundary.</strong>
          <p className="mt-1 text-muted-foreground">
            The dataset measures pH, ORP, conductivity, and selected ions. It does not directly
            measure hydrogen peroxide, ozone, alkalinity, bicarbonate, or carbonate. Those
            mechanisms remain plausible explanations to test in follow-up measurements.
          </p>
        </Note>
      </div>

      <section className="panel mt-6">
        <PanelTitle
          title="Research conclusion"
          note="A concise working interpretation of the measured trends."
        />
        <div className="p-6">
          <p className="text-base leading-7">
            Plasma ON appears to produce two simultaneous effects: chemical activation of the
            distillate, reflected by lower pH and higher ORP, and physical brine carryover,
            reflected by higher conductivity and seawater-ion measurements.
          </p>
        </div>
      </section>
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
const historyMetrics: { key: PredictionHistoryMetric; label: string }[] = [
  { key: "recovery", label: "Recovery (%)" },
  { key: "mass", label: "Condensate mass (g)" },
  { key: "rate", label: "Evaporation rate (g/min)" },
  { key: "ph", label: "pH" },
  { key: "orp", label: "ORP (mV)" },
  { key: "conductivity", label: "Conductivity (mS/cm)" },
  { key: "tension", label: "Surface tension (mN/m)" },
];

function formatPredictionRunDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function RunHistory() {
  const [runs, setRuns] = useState<PredictionRun[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [metric, setMetric] = useState<PredictionHistoryMetric>("recovery");
  const [chart, setChart] = useState<"bar" | "line" | "pie" | "scatter" | "radar">("bar");

  useEffect(() => {
    const storedRuns = getPredictionHistory();
    setRuns(storedRuns);
    setSelectedIds(storedRuns.slice(0, 5).map((run) => run.id));
  }, []);

  const selectedRuns = runs.filter((run) => selectedIds.includes(run.id));
  const comparisonReference = selectedRuns[0];
  const toggleRun = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selected) => selected !== id) : [...current, id],
    );
  };
  const selectAll = () => setSelectedIds(runs.map((run) => run.id));
  const clearAll = () => setSelectedIds([]);

  return (
    <Page
      title="Run history"
      subtitle="Review predictions saved in this browser and compare the runs you select."
      action={
        <Button asChild>
          <Link to="/run-prediction">
            <Play />
            Run prediction
          </Link>
        </Button>
      }
    >
      {runs.length === 0 ? (
        <section className="panel p-10 text-center">
          <History size={28} className="text-teal mx-auto mb-4" />
          <h2>No saved predictions yet</h2>
          <p className="section-note mt-2">
            Run a prediction to save its inputs and results here for later comparison.
          </p>
          <Button className="mt-5" asChild>
            <Link to="/run-prediction">
              <Play />
              Run prediction
            </Link>
          </Button>
        </section>
      ) : (
        <>
          <section className="panel mb-6">
            <PanelTitle
              title="Compare selected predictions"
              note={`${selectedRuns.length} of ${runs.length} saved runs selected`}
              action={
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={selectAll}>
                    Select all
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearAll}>
                    Clear selection
                  </Button>
                </div>
              }
            />
            <div className="px-6 pb-6">
              <div className="flex flex-wrap gap-4 mb-5">
                <label className="field min-w-56">
                  Chart measure
                  <select
                    className="control"
                    value={metric}
                    onChange={(event) => setMetric(event.target.value as PredictionHistoryMetric)}
                  >
                    {historyMetrics.map((item) => (
                      <option value={item.key} key={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field min-w-40">
                  Display as
                  <select
                    className="control"
                    value={chart}
                    onChange={(event) =>
                      setChart(event.target.value as "bar" | "line" | "pie" | "scatter" | "radar")
                    }
                  >
                    <option value="bar">Bar chart</option>
                    <option value="line">Line chart</option>
                    <option value="pie">Pie chart</option>
                    <option value="scatter">Scatter plot</option>
                    <option value="radar">Radar chart</option>
                  </select>
                </label>
              </div>
              {selectedRuns.length ? (
                <>
                  <PredictionHistoryChart runs={selectedRuns} metric={metric} chart={chart} />
                  <p className="section-note mt-3">
                    {chart === "radar"
                      ? "Radar charts compare the full output profile of each selected prediction. Values are normalized to the highest selected value for each metric."
                      : chart === "scatter"
                        ? "Scatter plots show the selected metric against run time, grouped by plasma state."
                        : chart === "pie"
                          ? "Pie charts show each selected prediction's share of the selected metric."
                          : "Each point represents one selected prediction. The x-axis shows temperature, run time, and plasma state; selected predictions are ordered by when they were saved."}
                  </p>
                </>
              ) : (
                <Note>Select at least one prediction from the table to view a chart.</Note>
              )}
            </div>
          </section>
          {selectedRuns.length > 0 && (
            <section className="panel overflow-hidden mb-6">
              <PanelTitle
                title="Selected-run comparison"
                note="Differences use the first selected run as the reference."
              />
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      {[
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
                        "Surface tension",
                      ].map((heading) => (
                        <th key={heading}>{heading}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selectedRuns.map((run) => {
                      const recoveryDifference =
                        run.result.recovery - (comparisonReference?.result.recovery ?? 0);
                      return (
                        <tr key={run.id}>
                          <td className="whitespace-nowrap text-muted-foreground">
                            {formatPredictionRunDate(run.createdAt)}
                          </td>
                          <td>{run.inputs.model}</td>
                          <td className="whitespace-nowrap">
                            {run.inputs.temperature} °C · {run.inputs.time} min · Plasma{" "}
                            {run.inputs.plasma ? "ON" : "OFF"}
                          </td>
                          <td>{run.result.recovery.toFixed(2)}%</td>
                          <td
                            className={
                              recoveryDifference > 0
                                ? "text-teal font-medium"
                                : recoveryDifference < 0
                                  ? "text-destructive font-medium"
                                  : "text-muted-foreground"
                            }
                          >
                            {recoveryDifference === 0
                              ? "Reference"
                              : `${recoveryDifference > 0 ? "+" : ""}${recoveryDifference.toFixed(2)} pp`}
                          </td>
                          <td>{run.result.mass.toFixed(1)} g</td>
                          <td>{run.result.rate.toFixed(3)} g/min</td>
                          <td>{run.result.ph.toFixed(2)}</td>
                          <td>{run.result.orp.toFixed(0)} mV</td>
                          <td>{run.result.conductivity.toFixed(2)} mS/cm</td>
                          <td>{run.result.tension.toFixed(1)} mN/m</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          <section className="panel overflow-hidden">
            <PanelTitle
              title="Saved predictions"
              note="Stored only in this browser. You can select any saved runs for the chart above."
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => {
                    clearPredictionHistory();
                    setRuns([]);
                    setSelectedIds([]);
                  }}
                >
                  <Trash2 />
                  Clear history
                </Button>
              }
            />
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    {[
                      "Select",
                      "Saved",
                      "Model",
                      "Temperature",
                      "Time",
                      "Plasma",
                      "Recovery",
                      "Mass",
                      "Rate",
                    ].map((heading) => (
                      <th key={heading}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {runs.map((run) => (
                    <tr key={run.id} className={selectedIds.includes(run.id) ? "selected" : ""}>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`Select prediction from ${formatPredictionRunDate(run.createdAt)}`}
                          checked={selectedIds.includes(run.id)}
                          onChange={() => toggleRun(run.id)}
                        />
                      </td>
                      <td className="whitespace-nowrap text-muted-foreground">
                        {formatPredictionRunDate(run.createdAt)}
                      </td>
                      <td>{run.inputs.model}</td>
                      <td>{run.inputs.temperature} °C</td>
                      <td>{run.inputs.time} min</td>
                      <td>
                        <span className={run.inputs.plasma ? "badge" : "text-muted-foreground"}>
                          {run.inputs.plasma ? "ON" : "OFF"}
                        </span>
                      </td>
                      <td>{run.result.recovery.toFixed(2)}%</td>
                      <td>{run.result.mass.toFixed(1)} g</td>
                      <td>{run.result.rate.toFixed(3)} g/min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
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
      "Specific energy (kWh/kg)",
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
          r.specificEnergy.toFixed(2),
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
                      "Duty cycle",
                      "Effective gap",
                      "Theoretical energy",
                      "Total energy",
                      "Specific energy",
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
                      <td>{r.duty.toFixed(0)}%</td>
                      <td>{r.gap.toFixed(1)} mm</td>
                      <td>{r.theoreticalEnergy.toFixed(1)} kJ</td>
                      <td>{r.totalEnergy.toFixed(3)} kWh</td>
                      <td>{r.specificEnergy.toFixed(2)} kWh/kg</td>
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
          This explorer loads the bundled Measurement Dataset, including the expanded operating and
          energy fields. Three replicates per operating condition quantify experimental variability.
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
              Values are illustrative and not computed from a fitted model. The current demo model
              uses temperature, run time, and plasma state; the expanded operating inputs are
              retained for backend integration and energy calculations.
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
    { key: "roomTemperature", label: "Room temperature", unit: "°C", min: 1, step: 0.1 },
    { key: "heatCapacity", label: "Specific heat capacity", unit: "kJ/kg·K", min: 0.1, step: 0.01 },
    { key: "duty", label: "Duty cycle", unit: "%", min: 1, step: 1, max: 100 },
    { key: "replicate", label: "Replicate", unit: "number", min: 1, step: 1, max: 3 },
    { key: "power", label: "Electrical power", unit: "W", min: 1, step: 1 },
    { key: "salinity", label: "Salinity", unit: "g/L", min: 0.1, step: 0.1 },
  ] as const;
  const plasmaFields = [
    { key: "frequency", label: "Frequency", unit: "kHz", min: 0, step: 0.1 },
    { key: "voltage", label: "Applied voltage", unit: "kV", min: 1, step: 1 },
    { key: "gap", label: "Effective gap", unit: "mm", min: 0.1, step: 0.1 },
    { key: "vacuum", label: "Target vacuum", unit: "inHg", min: 0.1, step: 0.01 },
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
              <p className="section-note mt-1">
                Electrical and plasma-to-liquid distance defaults.
              </p>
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
              Condensate mass / initial water mass × 100. The demo assumes 1 g/mL water density; the
              current default volume is {settings.volume} mL.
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
