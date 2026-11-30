import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  Cell,
  ReferenceLine,
} from "recharts";
import { recoveryEffects, evaporationEffects, constants, type Run } from "@/lib/mock-data";
export function PerformanceChart({ data }: { data: { time: string; off: number; on: number }[] }) {
  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={6} margin={{ top: 12, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="time" axisLine={false} tickLine={false} />
          <YAxis
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            domain={[0, 70]}
            width={44}
          />
          <Tooltip
            formatter={(value: number) => `${value.toFixed(2)}%`}
            cursor={{ fill: "var(--muted)" }}
          />
          <Bar
            name="Plasma OFF"
            dataKey="off"
            fill="var(--blue)"
            radius={[3, 3, 0, 0]}
            maxBarSize={32}
          />
          <Bar
            name="Plasma ON"
            dataKey="on"
            fill="var(--teal)"
            radius={[3, 3, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export function Heatmap({ rate = false, compact = false }: { rate?: boolean; compact?: boolean }) {
  const data = rate ? evaporationEffects : recoveryEffects;
  return (
    <div className={compact ? "p-5" : "p-6"}>
      <div className="heat-grid">
        <span className="text-[10px] text-muted-foreground">°C / min</span>
        {constants.times.map((t) => (
          <span key={t} className="text-center text-[11px] text-muted-foreground pb-2">
            {t} min
          </span>
        ))}
        {data.map((row, i) => (
          <div className="contents" key={i}>
            <span className="text-xs text-muted-foreground">{constants.temperatures[i]} °C</span>
            {row.map((v, j) => (
              <div
                key={j}
                className={`heat-cell heat-${v > (rate ? 0.8 : 9) ? 5 : v > (rate ? 0.6 : 7) ? 4 : v > (rate ? 0.25 : 5) ? 3 : v > (rate ? 0.2 : 3.5) ? 2 : 1}`}
                title={`${constants.temperatures[i]} °C, ${constants.times[j]} min: +${v} ${rate ? "g/min" : "percentage points"}`}
                tabIndex={0}
              >
                +{v.toFixed(rate ? 3 : 2)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-4 text-[10px] text-muted-foreground">
        <span>{rate ? "g/min increase" : "Percentage-point increase"}</span>
        <div className="flex items-center gap-2">
          <span>Low</span>
          <div className="heat-key" />
          <span>High</span>
        </div>
      </div>
    </div>
  );
}
export function MetricChart({
  data,
  metric,
  selected,
}: {
  data: {
    name: string;
    short: string;
    recoveryR2: number;
    rateR2: number;
    recoveryMae: number;
    rateMae: number;
  }[];
  metric: "r2" | "mae";
  selected: string;
}) {
  return (
    <div className="chart-box chart-tall">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 0, right: 20, top: 10, bottom: 15 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="short" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip />
          <Legend />
          <Bar
            dataKey={metric === "r2" ? "recoveryR2" : "recoveryMae"}
            name={metric === "r2" ? "Recovery R²" : "Recovery MAE (pp)"}
            fill="var(--blue)"
            radius={[3, 3, 0, 0]}
          >
            {data.map((d) => (
              <Cell key={d.name} opacity={d.name === selected ? 1 : 0.45} />
            ))}
          </Bar>
          <Bar
            dataKey={metric === "r2" ? "rateR2" : "rateMae"}
            name={metric === "r2" ? "Evaporation-rate R²" : "Evaporation-rate MAE (g/min)"}
            fill="var(--teal)"
            radius={[3, 3, 0, 0]}
          >
            {data.map((d) => (
              <Cell key={d.name} opacity={d.name === selected ? 1 : 0.45} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export function ImportanceChart({ values }: { values: number[] }) {
  const data = ["Temperature", "Run time", "Plasma ON/OFF"].map((name, i) => ({
    name,
    value: values[i] ?? 0,
  }));
  return (
    <div className="chart-box chart-tall">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{ left: 35, right: 40, top: 25, bottom: 20 }}
        >
          <CartesianGrid horizontal={false} stroke="var(--border)" />
          <XAxis
            type="number"
            domain={[0, 60]}
            tickFormatter={(v) => `${v}%`}
            axisLine={false}
            tickLine={false}
          />
          <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={100} />
          <Tooltip formatter={(v: number) => `${v}%`} />
          <Bar
            dataKey="value"
            name="Relative importance"
            fill="var(--teal)"
            barSize={34}
            radius={[0, 4, 4, 0]}
          >
            {data.map((d, i) => (
              <Cell
                key={d.name}
                fill={i === 1 ? "var(--blue)" : i === 2 ? "var(--green)" : "var(--teal)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export type AxisKey =
  "temperature" | "time" | "mass" | "recovery" | "rate" | "ph" | "orp" | "conductivity" | "tension";
export const axisLabels: Record<AxisKey, string> = {
  temperature: "Temperature (°C)",
  time: "Run time (min)",
  mass: "Condensate mass (g)",
  recovery: "Recovery (%)",
  rate: "Evaporation rate (g/min)",
  ph: "pH",
  orp: "ORP (mV)",
  conductivity: "Conductivity (mS/cm)",
  tension: "Surface tension (mN/m)",
};
export function DatasetScatter({ runs, x, y }: { runs: Run[]; x: AxisKey; y: AxisKey }) {
  return (
    <div className="chart-box chart-tall">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ right: 25, bottom: 25, left: 8, top: 10 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis
            dataKey={x}
            type="number"
            name={axisLabels[x]}
            domain={["auto", "auto"]}
            label={{
              value: axisLabels[x],
              position: "bottom",
              offset: 4,
              fill: "var(--muted-foreground)",
              fontSize: 11,
            }}
          />
          <YAxis
            dataKey={y}
            type="number"
            name={axisLabels[y]}
            domain={["auto", "auto"]}
            width={45}
          />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Legend verticalAlign="top" height={30} />
          <Scatter
            name="Plasma OFF"
            data={runs.filter((r) => r.plasma === "OFF")}
            fill="var(--blue)"
          />
          <Scatter
            name="Plasma ON"
            data={runs.filter((r) => r.plasma === "ON")}
            fill="var(--teal)"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
export function ReplicateChart({ runs, variable }: { runs: Run[]; variable: "recovery" | "rate" }) {
  const data = runs.map((r) => ({ id: r.id, value: r[variable], condition: r.condition }));
  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: 0, right: 20, bottom: 5, top: 10 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="id" hide />
          <YAxis axisLine={false} tickLine={false} width={45} />
          <Tooltip
            labelFormatter={(_, payload) => payload[0]?.payload?.id ?? ""}
            formatter={(v: number) => v.toFixed(variable === "rate" ? 3 : 2)}
          />
          <ReferenceLine y={0} stroke="var(--border)" />
          <Line
            dataKey="value"
            name={axisLabels[variable]}
            stroke="var(--teal)"
            strokeWidth={1.5}
            dot={{ r: 3, fill: "var(--teal)" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
