"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { eur, num } from "@/lib/studio-metrics";

const INK = "#191918";
const GRID = "#E9E5DC";
const AXIS = { fontSize: 11, fill: "#6b675f" };

export function RevenueChart({ data }: { data: { label: string; revenue: number }[] }) {
  if (!data.length || data.at(-1)!.revenue === 0) return <Empty text="No sales yet in this scenario." />;
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#927656" stopOpacity={0.3} />
              <stop offset="1" stopColor="#927656" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: GRID }} interval="preserveStartEnd" minTickGap={30} />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} tickFormatter={(v) => `€${Math.round(v / 1000)}k`} width={44} />
          <Tooltip formatter={(v) => eur(Number(v))} contentStyle={{ fontSize: 12, border: `1px solid ${GRID}`, borderRadius: 0 }} />
          <Area type="stepAfter" dataKey="revenue" name="Cumulative revenue" stroke="#927656" strokeWidth={1.5} fill="url(#rev)" isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HBars({ data, valueKey, labelKey, format = num, highlight }: { data: Record<string, string | number>[]; valueKey: string; labelKey: string; format?: (n: number) => string; highlight?: number }) {
  if (!data.length) return <Empty text="No data in this scenario." />;
  return (
    <div style={{ height: Math.max(120, data.length * 30 + 10) }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey={labelKey} tick={AXIS} tickLine={false} axisLine={false} width={130} />
          <Tooltip formatter={(v) => format(Number(v))} contentStyle={{ fontSize: 12, border: `1px solid ${GRID}`, borderRadius: 0 }} cursor={{ fill: "#f4f2ed" }} />
          <Bar dataKey={valueKey} barSize={14} isAnimationActive={false} label={{ position: "right", fontSize: 11, fill: "#6b675f", formatter: (v: unknown) => format(Number(v)) }}>
            {data.map((_, i) => (
              <Cell key={i} fill={i === highlight ? "#927656" : INK} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Funnel({ steps }: { steps: { step: string; value: number }[] }) {
  const max = steps[0]?.value || 1;
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => {
        const prev = i ? steps[i - 1].value : s.value;
        return (
          <li key={s.step} className="grid grid-cols-[9.5rem_1fr_4.5rem] items-center gap-3 text-[12px]">
            <span className="truncate text-muted">{s.step}</span>
            <span className="h-5 bg-ivory">
              <span className="block h-full bg-charcoal" style={{ width: `${Math.max(0.6, (s.value / max) * 100)}%`, opacity: 1 - i * 0.1 }} />
            </span>
            <span className="num text-right">
              {num(s.value)}
              {i > 0 && <span className="block text-[10px] text-muted">{prev ? ((s.value / prev) * 100).toFixed(1) : 0}%</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function Empty({ text }: { text: string }) {
  return <div className="flex h-40 items-center justify-center text-[12px] text-muted">{text}</div>;
}
