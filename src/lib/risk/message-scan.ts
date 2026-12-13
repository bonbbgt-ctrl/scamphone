export interface ScanResult { score: number; reasons: string[] }

const RULES: { re: RegExp; weight: number; reason: string }[] = [
  { re: /công an|viện kiểm sát|toà án|tòa án|cơ quan điều tra|lệnh (bắt|triệu tập)/i, weight: 30, reason: "Tự xưng cơ quan nhà nước (cơ quan thật không xử lý việc qua điện thoại/tin nhắn)" },
  { re: /\botp\b|mã xác (thực|nhận)|mã (bảo mật|pin)/i, weight: 35, reason: "Hỏi mã OTP / mã xác thực" },
  { re: /chuyển (khoản|tiền)|nạp tiền|đặt cọc|phí (giải ngân|xử lý|bảo hiểm)/i, weight: 25, reason: "Yêu cầu chuyển tiền hoặc nộp phí trước" },
  { re: /trúng (thưởng|giải)|nhận quà|quà tặng miễn phí/i, weight: 25, reason: "Thông báo trúng thưởng / quà tặng" },
  { re: /khoá tài khoản|khóa tài khoản|tạm ngưng|hết hạn|cập nhật (định danh|thông tin)/i, weight: 25, reason: "Doạ khoá tài khoản hoặc bắt cập nhật thông tin" },
  { re: /việc nhẹ|lương cao|tuyển (cộng tác viên|ctv)|làm tại nhà/i, weight: 20, reason: "Mời làm việc nhẹ lương cao" },
  { re: /cam kết lãi|lãi suất cao|tiền ảo|đầu tư/i, weight: 15, reason: "Mời đầu tư, cam kết lãi" },
  { re: /(bit\.ly|tinyurl|cutt\.ly|t\.ly|rebrand\.ly|is\.gd)\/\S+/i, weight: 25, reason: "Chứa link rút gọn" },
  { re: /https?:\/\/\S+/i, weight: 10, reason: "Chứa đường link, hãy kiểm tra kỹ trước khi bấm" },
  { re: /gấp|ngay lập tức|trong vòng \d+ (phút|giờ)|không được (nói|báo)/i, weight: 15, reason: "Tạo áp lực thời gian / yêu cầu giữ bí mật" },
];

export function scanMessage(text: string): ScanResult {
  const reasons: string[] = [];
  let score = 0;
  for (const r of RULES) {
    if (r.re.test(text)) {
      score += r.weight;
      reasons.push(r.reason);
    }
  }
  return { score: Math.min(100, score), reasons };
}
