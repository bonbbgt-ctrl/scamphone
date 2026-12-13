import { describe, expect, it } from "vitest";
import { riskLevel } from "@/lib/risk/score";

describe("riskLevel", () => {
  it("phân mức theo ngưỡng", () => {
    expect(riskLevel(92)).toBe("danger");
    expect(riskLevel(40)).toBe("warn");
    expect(riskLevel(5)).toBe("safe");
  });
});
