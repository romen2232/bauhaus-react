import { describe, expect, it } from "vitest";
import { chartSummary } from "./summary.ts";

describe("chartSummary", () => {
  it("reads every row in order, then the footer", () => {
    const table = { headers: ["Month", "Value"], rows: [["Jan", "3"], ["Feb", "5"]], footer: ["Total", "8"] };
    expect(chartSummary("Sales", table)).toBe("Sales. Month Jan: Value 3; Month Feb: Value 5. Total 8.");
  });

  it("joins several value columns with commas", () => {
    const table = { headers: ["Month", "A", "B"], rows: [["Jan", "1", "2"]] };
    expect(chartSummary("Trend", table)).toBe("Trend. Month Jan: A 1, B 2.");
  });

  it("says so when there are no rows", () => {
    expect(chartSummary("Sales", { headers: ["Month", "Value"], rows: [] })).toBe("Sales. No data.");
  });
});
