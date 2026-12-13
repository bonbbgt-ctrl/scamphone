insert into scam_categories (key, label, icon, sort_order) values
  ('police',   'Giả công an',          'badge-alert', 1),
  ('job',      'Việc nhẹ lương cao',   'briefcase',   2),
  ('loan',     'Vay tiền / tín dụng',  'banknote',    3),
  ('bank',     'Giả ngân hàng',        'landmark',    4),
  ('delivery', 'Giả giao hàng',        'package',     5),
  ('invest',   'Đầu tư / tiền ảo',     'trending-up', 6),
  ('romance',  'Lừa tình cảm',         'heart-crack', 7),
  ('other',    'Khác',                 'circle-help', 99)
on conflict (key) do nothing;

insert into site_settings (key, value) values
  ('risk_thresholds', '{"danger": 70, "warn": 30}'),
  ('banner', '{"on": false, "message": ""}')
on conflict (key) do nothing;

-- Dữ liệu mẫu để xem giao diện ngay (xoá khi chạy thật)
insert into phone_numbers (phone, pinned) values
  ('+84912345678', true), ('+842435550123', false), ('+84988111222', false),
  ('+84868777999', true), ('+84901234567', false), ('+84377888000', false), ('+84977000111', false)
on conflict do nothing;

insert into reports (phone, category, description, status)
select v.p, v.c, 'Báo cáo mẫu: ' || v.d, 'approved'
from (values
  ('+84912345678', 'police',   'tự xưng công an, yêu cầu chuyển tiền để xác minh tài khoản', 14),
  ('+842435550123','bank',     'giả nhân viên ngân hàng, hỏi mã OTP', 9),
  ('+84988111222', 'job',      'mời làm việc nhẹ lương cao, yêu cầu nạp tiền đặt cọc', 6),
  ('+84868777999', 'delivery', 'giả shipper, gửi đường link nhận hàng', 7),
  ('+84901234567', 'loan',     'mời vay không thế chấp, thu phí giải ngân trước', 3),
  ('+84377888000', 'invest',   'mời đầu tư tiền ảo cam kết lãi cao', 2)
) as v(p, c, d, n) cross join lateral generate_series(1, v.n);

insert into reports (phone, category, description, status) values
  ('+84912345678', 'police', 'Báo cáo mới đang chờ duyệt: gọi điện doạ bắt giữ.', 'pending'),
  ('+84977000111', 'bank',   'Tin nhắn giả ngân hàng kèm link lạ, chờ duyệt.', 'pending');

select recompute_phone(phone) from phone_numbers;

insert into comments (phone, category, body, likes) values
  ('+84912345678', 'police', 'Có tin nhắn kèm link "cập nhật định danh", tôi không bấm và đã chặn số.', 21),
  ('+84912345678', 'police', 'Gọi lúc 8h sáng, nói tôi liên quan đường dây rửa tiền. Cúp máy ngay.', 12),
  ('+842435550123', 'bank',  'Hỏi mã OTP ngân hàng, rất đáng ngờ.', 5);
