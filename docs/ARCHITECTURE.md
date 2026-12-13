# Kiến trúc

- **Next.js 15 (App Router)**: một dự án, hai khu vực: `(public)` cho người dùng và `/admin` cho quản trị.
- **Supabase**: Auth, PostgreSQL, Realtime, Storage (minh chứng báo cáo).
- **Logic nghiệp vụ ở CSDL**: `supabase/migrations/0003_functions.sql`. Server Actions (`src/actions`) chỉ gọi RPC. Nhờ vậy mọi đường vào (app, API, SQL editor) đều bị ép cùng một bộ quy tắc.
- **Phân quyền**: RLS (`0002_rls.sql`) + hàm `require_role()`. Giao diện chỉ ẩn/hiện nút.
- **Nhật ký**: hàm SQL `log_audit()` tự ghi mọi thao tác quản trị, không thể bỏ sót từ phía mã ứng dụng.
- **Dữ liệu**: số điện thoại lưu E.164. Không lưu số của người đi tra cứu; chỉ đếm lượt tra theo ngày (`daily_stats`).
- **Chống spam**: `hit_rate_limit()` theo người dùng hoặc IP cho báo cáo, bình luận, gắn cờ.
- **Realtime**: kênh `postgres_changes` trên `reports`, `unlist_requests`, `comments` để admin thấy ngay.
- **PWA**: `public/manifest.webmanifest`, `public/sw.js` (cache tài nguyên tĩnh, trang ngoại tuyến), đăng ký ở `sw-register.tsx` khi chạy production.
