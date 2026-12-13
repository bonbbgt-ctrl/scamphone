# Chuyển từ bản HTML thử nghiệm

Bản gốc nằm ở `prototype/` (app.html, admin.html) để đối chiếu giao diện.

| Bản thử nghiệm | Dự án mới |
|---|---|
| `localStorage cs_shared` | Bảng Postgres + Realtime |
| Đăng nhập admin giả (`admin/admin123`) | Supabase Auth + vai trò trong `profiles` |
| Công cụ quản trị chèn vào app | `/admin` + RLS |
| Dữ liệu mẫu trong code | `supabase/seed.sql` |
