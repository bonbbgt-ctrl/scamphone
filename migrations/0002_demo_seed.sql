-- DEMO DATA ONLY: fictional placeholder numbers, not real allegations.
-- All records are explicitly labelled as illustrative examples.
INSERT OR IGNORE INTO reports
(id,phone,category,content,amount,lost,channel,happened_when,evidence_count,anonymous,status,rejection_reason,reviewed_at,created_at)
VALUES
('DEMO-REPORT-001','0000000001','police','[DỮ LIỆU MINH HỌA] Tin nhắn giả danh cơ quan chức năng, yêu cầu cung cấp OTP hoặc chuyển tiền để “xác minh”. Đây là tình huống giả lập để trình bày giao diện, không phải tố cáo người thật.',0,0,'Tin nhắn giả lập','2026-12-10',0,1,'ok','','2026-12-15T08:00:00.000Z','2026-12-15T07:30:00.000Z'),
('DEMO-REPORT-002','0000000002','bank','[DỮ LIỆU MINH HỌA] Cuộc gọi giả danh nhân viên ngân hàng, yêu cầu bấm liên kết lạ và nhập thông tin đăng nhập. Ví dụ cảnh báo an toàn, không phải phản ánh đã xác minh.',0,0,'Cuộc gọi giả lập','2026-12-09',0,1,'ok','','2026-12-15T08:00:00.000Z','2026-12-15T06:30:00.000Z'),
('DEMO-REPORT-003','0000000003','ship','[DỮ LIỆU MINH HỌA] Tin nhắn giả giao hàng, yêu cầu thanh toán khoản phí nhỏ qua đường dẫn không rõ nguồn gốc.',0,0,'Tin nhắn giả lập','2026-12-08',0,1,'ok','','2026-12-15T08:00:00.000Z','2026-12-14T10:00:00.000Z'),
('DEMO-REPORT-004','0000000004','job','[DỮ LIỆU MINH HỌA] Lời mời làm nhiệm vụ trực tuyến, yêu cầu nạp tiền trước để mở khóa hoa hồng. Tình huống giả lập phục vụ demo.',0,0,'Mạng xã hội giả lập','2026-12-07',0,1,'ok','','2026-12-15T08:00:00.000Z','2026-12-13T09:00:00.000Z');

INSERT OR IGNORE INTO comments(id,phone,content,category,lost,flagged,hidden,created_at)
VALUES
('DEMO-COMMENT-001','0000000001','[MINH HỌA] Không cung cấp OTP hoặc chuyển tiền theo yêu cầu từ cuộc gọi/tin nhắn bất thường.','police',0,0,0,'2026-12-15T07:45:00.000Z'),
('DEMO-COMMENT-002','0000000002','[MINH HỌA] Hãy tự gọi số tổng đài in trên thẻ hoặc website chính thức của ngân hàng để kiểm tra.','bank',0,0,0,'2026-12-15T07:00:00.000Z'),
('DEMO-COMMENT-003','0000000003','[MINH HỌA] Không mở liên kết lạ để thanh toán phí giao hàng.','ship',0,0,0,'2026-12-14T10:15:00.000Z');
