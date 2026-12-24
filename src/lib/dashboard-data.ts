import { z } from "zod";

export const MAX_DATA_SIZE = 1_000_000;
export const SAMPLE_CSV = "Month,Region,Revenue,Profit\nJan,North,12000,3200\nFeb,South,18000,5100\nMar,North,15000,4200\nApr,West,24000,7200\nMay,South,21000,6300\nJun,West,28000,8400";
export type Dataset = { headers: string[]; rows: string[][]; numeric: string[] };

export function numericValue(value: string): number | null {
  const clean = value.trim().replace(/[$₹€£,]/g, "");
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(clean)) return null;
  const number = Number(clean);
  return Number.isFinite(number) && Math.abs(number) <= 1e15 ? number : null;
}

export function parseDataset(input: string): Dataset {
  const text = z.string().min(1, "Add a CSV file or paste your data first.").max(MAX_DATA_SIZE, "Use a file smaller than 1 MB.").parse(input).replace(/^\uFEFF/, "");
  const delimiter = text.split(/\r?\n/)[0]?.includes("\t") ? "\t" : ",";
  const records: string[][] = [];
  let row: string[] = [], cell = "", quoted = false, closed = false;
  const pushCell = () => { row.push(cell.trim()); cell = ""; closed = false; };
  const pushRow = () => {
    pushCell();
    if (row.some((v) => v !== "")) records.push(row);
    row = [];
    if (records.length > 5001) throw new Error("Use up to 5,000 data rows.");
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') { quoted = false; closed = true; }
      else cell += c;
    } else if (c === '"') {
      if (cell.trim() || closed) throw new Error("Check the quotes in your CSV.");
      quoted = true;
    } else if (c === delimiter) pushCell();
    else if (c === "\n" || c === "\r") { pushRow(); if (c === "\r" && text[i + 1] === "\n") i++; }
    else if (closed && c?.trim()) throw new Error("Check the quotes in your CSV.");
    else cell += c;
    if (cell.length > 500) throw new Error("Keep each cell under 500 characters.");
    if (row.length > 30) throw new Error("Use up to 30 columns.");
  }
  if (quoted) throw new Error("A quoted value is missing its closing quote.");
  pushRow();
  const headers = records.shift();
  if (!headers || headers.length < 2 || headers.length > 30 || headers.some((h) => !h || h.length > 80)) throw new Error("Add 2–30 named columns, with headers under 80 characters.");
  if (new Set(headers).size !== headers.length) throw new Error("Each column needs a unique name.");
  if (!records.length) throw new Error("Add at least one row below the headers.");
  if (records.some((r) => r.length !== headers.length)) throw new Error("Every row must have the same number of columns as the header.");
  const numeric = headers.filter((_, i) => records.some((r) => r[i]?.trim()) && records.every((r) => !r[i]?.trim() || numericValue(r[i] ?? "") !== null));
  if (!numeric.length) throw new Error("Include at least one numeric column, such as Revenue or Quantity.");
  return { headers, rows: records, numeric };
}

export function summarizeDataset(data: Dataset, dimension: string, metric: string) {
  const di = data.headers.indexOf(dimension), mi = data.headers.indexOf(metric);
  if (di < 0 || !data.numeric.includes(metric)) throw new Error("Choose columns from your dataset.");
  const groups = new Map<string, number>();
  let total = 0, valid = 0;
  for (const row of data.rows) {
    const value = numericValue(row[mi] ?? "");
    if (value === null) continue;
    total += value; valid++;
    const name = row[di] || "Not specified";
    groups.set(name, (groups.get(name) ?? 0) + value);
  }
  const all = Array.from(groups, ([name, value]) => ({ name, value }));
  const ranked = [...all].sort((a, b) => b.value - a.value);
  return { total, average: valid ? total / valid : 0, valid, all, ranked, top: ranked[0] };
}