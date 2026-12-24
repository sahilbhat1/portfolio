import { describe, expect, it } from "vitest";
import { parseDataset, summarizeDataset } from "@/lib/dashboard-data";

describe("Visitor dashboards", () => {
  it("sums uploaded numbers by the chosen group and updates the measure", () => {
    const data = parseDataset("Region,Revenue,Profit\nNorth,100,20\nSouth,200,40\nNorth,50,10");
    expect(summarizeDataset(data, "Region", "Revenue")).toMatchObject({ total: 350, average: 350 / 3, top: { name: "South", value: 200 } });
    expect(summarizeDataset(data, "Region", "Profit").total).toBe(70);
  });
  it("reads quoted CSV and pasted spreadsheet cells", () => {
    expect(parseDataset('Group,Sales\n"North, East","1,200"').rows).toEqual([["North, East", "1,200"]]);
    expect(parseDataset("Group\tSales\nNorth\t100").numeric).toEqual(["Sales"]);
  });
  it("does not count blank numeric cells as zero in averages", () => {
    const data = parseDataset("Group,Sales\nA,10\nB,\nC,-4");
    expect(summarizeDataset(data, "Group", "Sales")).toMatchObject({ total: 6, average: 3, valid: 2 });
  });
  it("rejects invalid files instead of generating misleading charts", () => {
    for (const text of ["Group,Sales\nA,text", "Group,Group\nA,2", "Group,Sales\nA,2,3", 'Group,Sales\n"A,2', "Group,Sales\nA,Infinity"]) expect(() => parseDataset(text)).toThrow();
    expect(() => parseDataset("Group,Sales\n" + "A,1\n".repeat(5001))).toThrow("5,000");
  });
});