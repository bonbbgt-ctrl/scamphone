export interface QuizQ { q: string; options: string[]; answer: number; why: string }

export const QUIZ: QuizQ[] = [
  { q: "Người tự xưng công an gọi điện yêu cầu chuyển tiền vào tài khoản \"an toàn\" để điều tra. Bạn nên làm gì?",
    options: ["Chuyển tiền ngay cho nhanh", "Cúp máy, tự gọi lại đồn công an gần nhất để xác minh", "Đọc số CCCD để họ kiểm tra"], answer: 1,
    why: "Cơ quan công an không làm việc, không yêu cầu chuyển tiền qua điện thoại. Hãy tự liên hệ trực tiếp để xác minh." },
  { q: "Ngân hàng nhắn tin kèm link yêu cầu cập nhật thông tin để tránh bị khoá. Bạn nên:",
    options: ["Bấm vào link và nhập thông tin", "Mở app ngân hàng chính thức hoặc gọi số in trên thẻ", "Chuyển tiếp cho bạn bè"], answer: 1,
    why: "Link lạ thường dẫn tới trang giả mạo. Luôn dùng app hoặc số hotline chính thức." },
  { q: "Ai có quyền yêu cầu bạn đọc mã OTP?",
    options: ["Nhân viên ngân hàng", "Cán bộ công an", "Không ai cả"], answer: 2,
    why: "OTP chỉ dành cho riêng bạn. Không một tổ chức chính thống nào yêu cầu bạn đọc OTP." },
];
