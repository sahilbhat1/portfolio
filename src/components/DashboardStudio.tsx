import { useMemo, useState } from "react";
import { Plus, Trash2, ArrowUpRight, Sparkles, Database, ShieldCheck } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SAMPLE_CSV, parseDataset, summarizeDataset, type Dataset } from "@/lib/dashboard-data";

const number = (v: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(v);
const tooltip = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--foreground)" };

export function DashboardStudio() {
  const [headers, setHeaders] = useState(["Month", "Revenue", "Profit"]);
  const [rows, setRows] = useState<string[][]>([["", "", ""], ["", "", ""], ["", "", ""]]);
  const [data, setData] = useState<Dataset | null>(null);
  const [dimension, setDimension] = useState("");
  const [metric, setMetric] = useState("");
  const [name, setName] = useState("Your dashboard");
  const [error, setError] = useState("");
  const encode = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const tableCsv = () => [headers, ...rows].map((r) => r.map(encode).join(",")).join("\n");
  function generate(value: string, label: string) {
    try {
      const next = parseDataset(value);
      setData(next); setDimension(next.headers.find((h) => !next.numeric.includes(h)) ?? next.headers[0] ?? "");
      setMetric(next.numeric[0] ?? ""); setName(label); setError("");
    } catch (e) { setError(e instanceof Error ? (e.name === "ZodError" ? "Add valid data, up to 1 MB." : e.message) : "Could not read this data."); }
  }
  const summary = useMemo(() => data ? summarizeDataset(data, dimension, metric) : null, [data, dimension, metric]);
  return (
    <div className="studio-shell overflow-hidden rounded-2xl border border-border bg-card shadow-panel">
      <div className="grid gap-8 p-6 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"><Sparkles className="size-3" /> DATA STUDIO</span>
          <h3 className="mt-5 text-2xl font-semibold">Your data. A clearer picture.</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Name your columns and type your data below. Include at least one numeric column, then create your dashboard.</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm" aria-label="Enter dashboard data">
              <thead className="bg-primary/5"><tr>{headers.map((h, ci) => <th key={ci} className="min-w-28 p-2"><input aria-label={`Column ${ci + 1} name`} maxLength={80} value={h} onChange={(e) => setHeaders(headers.map((v, i) => i === ci ? e.target.value : v))} className="w-full min-w-0 rounded border border-input bg-background p-2 text-xs text-primary focus-visible:outline-2 focus-visible:outline-primary" />{headers.length > 2 && <button type="button" aria-label={`Remove column ${ci + 1}`} onClick={() => { setHeaders(headers.filter((_, i) => i !== ci)); setRows(rows.map((r) => r.filter((_, i) => i !== ci))); }} className="mt-1 text-xs text-muted-foreground hover:text-destructive">Remove</button>}</th>)}<th className="w-8" aria-label="Actions" /></tr></thead>
              <tbody>{rows.map((r, ri) => <tr key={ri} className="border-t border-border">{r.map((value, ci) => <td key={ci} className="p-2"><input aria-label={`Row ${ri + 1}, column ${ci + 1}`} value={value} maxLength={500} onChange={(e) => setRows(rows.map((item, i) => i === ri ? item.map((v, j) => j === ci ? e.target.value : v) : item))} placeholder={ci === 0 ? "e.g. Jan" : "e.g. 1200"} className="w-full min-w-0 rounded border border-input bg-background p-2 text-xs focus-visible:outline-2 focus-visible:outline-primary" /></td>)}<td className="pr-2"><button type="button" aria-label={`Remove row ${ri + 1}`} disabled={rows.length === 1} onClick={() => setRows(rows.filter((_, i) => i !== ri))} className="rounded p-1 text-muted-foreground hover:text-destructive disabled:opacity-30"><Trash2 className="size-4" /></button></td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={rows.length >= 100} onClick={() => setRows([...rows, headers.map(() => "")])}><Plus className="size-3" /> Add row</Button>
            <Button size="sm" variant="outline" disabled={headers.length >= 8} onClick={() => { setHeaders([...headers, `Value ${headers.length + 1}`]); setRows(rows.map((r) => [...r, ""])); }}><Plus className="size-3" /> Add column</Button>
            <span className="self-center text-xs text-muted-foreground">Up to 100 rows · 8 columns</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => generate(tableCsv(), "Your dashboard")}>Create dashboard <ArrowUpRight className="size-4" /></Button>
            <Button variant="outline" onClick={() => { const sample = parseDataset(SAMPLE_CSV); setHeaders(sample.headers); setRows(sample.rows); generate(SAMPLE_CSV, "Sample business dashboard"); }}>Try sample data</Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">After editing, click Create dashboard again to update your charts.</p>
          {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><ShieldCheck className="size-4 shrink-0 text-teal" />Data stays in this page and is not uploaded or saved. Refreshing clears your dashboard.</p>
        </div>
        <div className="flex min-w-0 flex-col justify-center rounded-xl border border-border bg-background/70 p-6">
          <Database className="size-8 text-primary" />
          <h4 className="mt-5 text-xl font-semibold">From rows to revelations.</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Your dashboard includes a total, an average, a top-performing group, and two interactive charts. Choose the columns that tell your story.</p>
          <div className="mt-8 flex h-36 items-end gap-3 border-b border-border" aria-hidden="true">{[32, 50, 43, 70, 62, 88, 100].map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-primary" style={{ height: `${h}%`, opacity: 0.3 + i * 0.1 }} />)}</div>
          <p className="mt-4 font-mono text-[10px] tracking-widest text-muted-foreground">ENTER DATA → SELECT COLUMNS → EXPLORE</p>
        </div>
      </div>
      {data && summary && <div className="border-t border-border p-6 lg:p-8" role="region" aria-label="Generated dashboard">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="font-mono text-xs text-primary">{data.rows.length} rows · {data.headers.length} columns</p><h3 className="mt-2 break-all text-2xl font-semibold">{name}</h3></div>
          <div className="flex flex-wrap gap-3">
            {[{ label: "Group by", value: dimension, options: data.headers, change: setDimension }, { label: "Measure", value: metric, options: data.numeric, change: setMetric }].map((field) => <div key={field.label} className="w-44"><p className="mb-1 text-xs text-muted-foreground">{field.label}</p><Select value={field.value} onValueChange={field.change}><SelectTrigger aria-label={field.label}><SelectValue /></SelectTrigger><SelectContent>{field.options.map((h) => <SelectItem value={h} key={h}>{h}</SelectItem>)}</SelectContent></Select></div>)}
            <Button variant="ghost" onClick={() => { setData(null); setHeaders(["Month", "Revenue", "Profit"]); setRows([["", "", ""], ["", "", ""], ["", "", ""]]); setError(""); }}>Clear dashboard</Button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[{ label: `Total ${metric}`, value: number(summary.total) }, { label: `Average ${metric}`, value: number(summary.average) }, { label: "Groups", value: String(summary.all.length) }, { label: "Top group", value: summary.top?.name ?? "—" }].map((k) => <div key={k.label} className="min-w-0 rounded-xl border border-border bg-background/60 p-5"><p className="text-xs text-muted-foreground">{k.label}</p><p className="mt-3 break-words font-mono text-2xl text-primary" data-testid={k.label === `Total ${metric}` ? "studio-total" : undefined}>{k.value}</p></div>)}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Values are summed by {dimension}. Averages use {summary.valid} non-empty numeric rows. Charts show up to 20 groups; totals include every row.</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="min-w-0 rounded-xl border border-border bg-background/60 p-4"><h4 className="mb-5 text-sm font-semibold">{metric} by {dimension} · data order</h4><div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={summary.all.slice(0, 20)} margin={{ right: 10, left: 0 }}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="name" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickFormatter={(v: string) => v.slice(0, 12)} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickFormatter={(v: number) => new Intl.NumberFormat("en", { notation: "compact" }).format(v)} /><Tooltip contentStyle={tooltip} formatter={(v: number) => [number(v), metric]} /><Area dataKey="value" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.12} strokeWidth={3} /></AreaChart></ResponsiveContainer></div></div>
          <div className="min-w-0 rounded-xl border border-border bg-background/60 p-4"><h4 className="mb-5 text-sm font-semibold">Top groups · {metric}</h4><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={summary.ranked.slice(0, 20)}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="name" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickFormatter={(v: string) => v.slice(0, 12)} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickFormatter={(v: number) => new Intl.NumberFormat("en", { notation: "compact" }).format(v)} /><Tooltip contentStyle={tooltip} formatter={(v: number) => [number(v), metric]} /><Bar dataKey="value" radius={[5, 5, 0, 0]}>{summary.ranked.slice(0, 20).map((g, i) => <Cell key={g.name} fill={i === 0 ? "var(--primary)" : "var(--teal)"} />)}</Bar></BarChart></ResponsiveContainer></div></div>
        </div>
      </div>}
    </div>
  );
}