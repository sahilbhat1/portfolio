import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  CATEGORIES,
  MONTHS,
  REGIONS,
  SALES_ROWS,
  YEARS,
  filterRows,
  formatCount,
  formatInr,
  totals,
  type Category,
  type Region,
  type Year,
} from "@/lib/sales-data";

const CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  color: "var(--popover-foreground)",
  fontSize: 12,
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-muted text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Kpi({ label, value, delta }: { label: string; value: string; delta: number | null }) {
  return (
    <div className="rounded-lg border border-border bg-background/60 p-4">
      <p className="text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold text-foreground">{value}</p>
      <p
        className={cn(
          "mt-1 font-mono text-xs",
          delta === null
            ? "text-muted-foreground"
            : delta >= 0
              ? "text-teal"
              : "text-destructive",
        )}
      >
        {delta === null
          ? "Base year"
          : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta * 100).toFixed(1)}% vs last year`}
      </p>
    </div>
  );
}

function Panel({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-lg border border-border bg-background/60 p-4", className)}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function BiDashboard() {
  const [year, setYear] = useState<Year>(2024);
  const [region, setRegion] = useState<Region | "All">("All");
  const [category, setCategory] = useState<Category | "All">("All");

  const view = useMemo(() => {
    const rows = filterRows(SALES_ROWS, { year, region, category });
    const now = totals(rows);
    const prev =
      year === 2024 ? totals(filterRows(SALES_ROWS, { year: 2023, region, category })) : null;
    const pct = (a: number, b: number | undefined) => (b ? (a - b) / b : null);

    const monthly = MONTHS.map((name, m) => {
      const t = totals(rows.filter((r) => r.month === m));
      return { name, revenue: t.revenue, profit: t.profit };
    });
    // The category split ignores the category slicer so the donut stays a full picture.
    const yearRegionRows = filterRows(SALES_ROWS, { year, region, category: "All" });
    const byCategory = CATEGORIES.map((name) => ({
      name,
      value: totals(yearRegionRows.filter((r) => r.category === name)).revenue,
    }));
    const yearCategoryRows = filterRows(SALES_ROWS, { year, region: "All", category });
    const byRegion = REGIONS.map((name) => ({
      name,
      revenue: totals(yearCategoryRows.filter((r) => r.region === name)).revenue,
    }));

    return {
      now,
      deltas: {
        revenue: prev ? pct(now.revenue, prev.revenue) : null,
        profit: prev ? pct(now.profit, prev.profit) : null,
        orders: prev ? pct(now.orders, prev.orders) : null,
        margin: prev ? now.margin - prev.margin : null,
      },
      monthly,
      byCategory,
      byRegion,
    };
  }, [year, region, category]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1.5 rounded-full bg-primary" />
          <p className="font-display text-sm font-semibold">Retail Sales Overview</p>
          <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            Sample data
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Year">
          {YEARS.map((y) => (
            <Chip key={y} active={year === y} onClick={() => setYear(y)}>
              {y}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border px-5 py-3">
        <span className="mr-1 text-xs text-muted-foreground">Region</span>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Region">
          {(["All", ...REGIONS] as const).map((r) => (
            <Chip key={r} active={region === r} onClick={() => setRegion(r)}>
              {r}
            </Chip>
          ))}
        </div>
        {category !== "All" && (
          <button
            type="button"
            onClick={() => setCategory("All")}
            className="ml-auto text-xs text-primary underline-offset-4 hover:underline"
          >
            Clear category: {category}
          </button>
        )}
      </div>

      <div className="grid gap-4 p-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi label="Revenue" value={formatInr(view.now.revenue)} delta={view.deltas.revenue} />
          <Kpi label="Profit" value={formatInr(view.now.profit)} delta={view.deltas.profit} />
          <Kpi label="Orders" value={formatCount(view.now.orders)} delta={view.deltas.orders} />
          <Kpi
            label="Profit margin"
            value={`${(view.now.margin * 100).toFixed(1)}%`}
            delta={view.deltas.margin}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Panel title="Revenue and profit by month" className="lg:col-span-2">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={view.monthly} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pro" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width={56}
                    tickFormatter={(v: number) => formatInr(v)}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatInr(v)} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="var(--chart-1)"
                    strokeWidth={2}
                    fill="url(#rev)"
                  />
                  <Area
                    type="monotone"
                    dataKey="profit"
                    name="Profit"
                    stroke="var(--chart-2)"
                    strokeWidth={2}
                    fill="url(#pro)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel title="Revenue by category">
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={view.byCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {view.byCategory.map((c, i) => (
                      <Cell
                        key={c.name}
                        fill={CHART_COLORS[i] ?? "var(--chart-5)"}
                        opacity={category === "All" || category === c.name ? 1 : 0.25}
                      />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatInr(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 grid gap-1">
              {view.byCategory.map((c, i) => (
                <li key={c.name}>
                  <button
                    type="button"
                    aria-pressed={category === c.name}
                    onClick={() => setCategory(category === c.name ? "All" : c.name)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2 py-1 text-xs transition-colors hover:bg-accent",
                      category === c.name && "bg-accent",
                    )}
                  >
                    <span className="flex items-center gap-2 text-foreground">
                      <span
                        className="size-2.5 rounded-sm"
                        style={{ background: CHART_COLORS[i] ?? "var(--chart-5)" }}
                      />
                      {c.name}
                    </span>
                    <span className="font-mono text-muted-foreground">{formatInr(c.value)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel title="Revenue by region">
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={view.byRegion}
                layout="vertical"
                margin={{ left: 0, right: 16, top: 0, bottom: 0 }}
              >
                <CartesianGrid stroke="var(--border)" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(v: number) => formatInr(v)}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={48}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--accent)" }}
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => formatInr(v)}
                />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  radius={[0, 6, 6, 0]}
                  barSize={18}
                  onClick={(d: { name?: string }) => {
                    const hit = REGIONS.find((r) => r === d.name);
                    if (hit) setRegion(region === hit ? "All" : hit);
                  }}
                  className="cursor-pointer"
                >
                  {view.byRegion.map((r) => (
                    <Cell
                      key={r.name}
                      fill="var(--chart-2)"
                      opacity={region === "All" || region === r.name ? 1 : 0.25}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
}
