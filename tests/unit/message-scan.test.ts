import { describe, expect, it } from "vitest";
import { scanMessage } from "@/lib/risk/message-scan";

describe("scanMessage", () => {
  it("bắt tin nhắn giả công an + OTP + link rút gọn", () => {
    const r = scanMessage("Công an thông báo: gấp, đọc mã OTP và chuyển khoản tại bit.ly/abc123");
    expect(r.score).toBeGreaterThanOrEqual(70);
    expect(r.reasons.length).toBeGreaterThan(2);
  });
  it("tin nhắn bình thường điểm thấp", () => {
    expect(scanMessage("Chiều nay 5h đi ăn tối nhé").score).toBe(0);
  });
});
