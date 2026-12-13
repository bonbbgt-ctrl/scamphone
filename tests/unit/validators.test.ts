import { describe, expect, it } from "vitest";
import { commentSchema } from "@/lib/validators/comment";
import { effectiveScore } from "@/lib/risk/score";

describe("commentSchema", () => {
  it("từ chối số tài khoản / OTP dài", () => {
    expect(commentSchema.safeParse({ phone: "+84912345678", category: "bank", body: "stk 1234567890123" }).success).toBe(false);
  });
  it("chấp nhận bình luận hợp lệ", () => {
    expect(commentSchema.safeParse({ phone: "+84912345678", category: "bank", body: "Gọi hỏi OTP, tôi đã cúp máy" }).success).toBe(true);
  });
});

describe("effectiveScore", () => {
  it("danh sách trắng luôn về 0", () => {
    expect(effectiveScore({ risk_score: 90, whitelisted: true })).toBe(0);
    expect(effectiveScore({ risk_score: 90, whitelisted: false })).toBe(90);
    expect(effectiveScore(null)).toBe(0);
  });
});
