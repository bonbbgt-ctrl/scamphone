import { describe, expect, it } from "vitest";
import { normalizePhone } from "@/lib/phone/normalize";

describe("normalizePhone", () => {
  it("chuẩn hóa số VN", () => {
    expect(normalizePhone("0912 345 678")).toBe("+84912345678");
    expect(normalizePhone("84912345678")).toBe("+84912345678");
    expect(normalizePhone("+84912345678")).toBe("+84912345678");
  });
  it("nhận số quốc tế", () => {
    expect(normalizePhone("00855123456789")).toBe("+855123456789");
  });
  it("từ chối chuỗi sai", () => {
    expect(normalizePhone("abc")).toBeNull();
  });
});
