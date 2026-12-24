// Sample sales data behind the interactive dashboard demo. Deterministic, so it
// renders the same on the server and in the browser.

export const YEARS = [2023, 2024] as const;
export const REGIONS = ["North", "South", "East", "West"] as const;
export const CATEGORIES = ["Electronics", "Furniture", "Office Supplies", "Clothing"] as const;
export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export type Year = (typeof YEARS)[number];
export type Region = (typeof REGIONS)[number];
export type Category = (typeof CATEGORIES)[number];

export type SalesRow = {
  year: Year;
  region: Region;
  category: Category;
  month: number;
  revenue: number;
  profit: number;
  orders: number;
};

const CATEGORY_BASE = [520000, 310000, 180000, 260000];
const CATEGORY_MARGIN = [0.18, 0.11, 0.27, 0.22];
const CATEGORY_TICKET = [14500, 9800, 1200, 2100];
const REGION_FACTOR = [1.15, 0.9, 0.78, 1.05];
const YEAR_FACTOR = [1, 1.19];

function buildRows(): SalesRow[] {
  const rows: SalesRow[] = [];
  YEARS.forEach((year, yi) => {
    REGIONS.forEach((region, ri) => {
      CATEGORIES.forEach((category, ci) => {
        for (let month = 0; month < 12; month++) {
          const season = 1 + 0.22 * Math.sin((month + ci * 2 + ri) * 0.9) + month * 0.012;
          const revenue = Math.round(
            (CATEGORY_BASE[ci] ?? 0) * (REGION_FACTOR[ri] ?? 1) * (YEAR_FACTOR[yi] ?? 1) * season,
          );
          const margin = (CATEGORY_MARGIN[ci] ?? 0.15) + 0.03 * Math.cos(month * 0.7 + ri);
          rows.push({
            year,
            region,
            category,
            month,
            revenue,
            profit: Math.round(revenue * margin),
            orders: Math.round(revenue / (CATEGORY_TICKET[ci] ?? 1000)),
          });
        }
      });
    });
  });
  return rows;
}

export const SALES_ROWS = buildRows();

export type Filters = { year: Year; region: Region | "All"; category: Category | "All" };

export function filterRows(rows: SalesRow[], f: Filters): SalesRow[] {
  return rows.filter(
    (r) =>
      r.year === f.year &&
      (f.region === "All" || r.region === f.region) &&
      (f.category === "All" || r.category === f.category),
  );
}

export function totals(rows: SalesRow[]) {
  let revenue = 0;
  let profit = 0;
  let orders = 0;
  for (const r of rows) {
    revenue += r.revenue;
    profit += r.profit;
    orders += r.orders;
  }
  return { revenue, profit, orders, margin: revenue ? profit / revenue : 0 };
}

export function formatInr(value: number): string {
  if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
  if (value >= 1e5) return `₹${(value / 1e5).toFixed(1)} L`;
  return `₹${Math.round(value / 1000)}K`;
}

export function formatCount(value: number): string {
  return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : String(value);
}
