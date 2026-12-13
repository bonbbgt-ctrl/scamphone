# CheckSố

Tra cứu số điện thoại lừa đảo. Next.js 15 + TypeScript + Tailwind + Supabase. Chạy trên máy tính và điện thoại (PWA).

## Chạy trong 3 lệnh

Cần: **Node 20+** và **Docker Desktop** (đang mở).

```bash
npm install
npm run setup     # bật Supabase local, tạo .env.local, tạo bảng + dữ liệu mẫu, tạo tài khoản admin
npm run dev       # http://localhost:3000
```

`npm run setup` in ra tài khoản quản trị tối cao (mặc định `admin@checkso.local` / `ChangeMe!2026`).
Đổi mật khẩu hoặc tạo tài khoản khác: `npm run create-admin -- --email ban@example.com --password "MatKhauManh!"`.

Sau đó thử:
- `/` trang người dùng (tra số mẫu `0912 345 678`), `/admin` trang quản trị.
- Gửi báo cáo ở `/report`, rồi mở `/admin/reports` để duyệt: báo cáo mới hiện ngay (realtime).

Kiểm tra chất lượng: `npm run typecheck && npm run lint && npm test`. E2E: `npx playwright install` rồi `npm run e2e`.

## Cấu trúc

```
checkso/
├── .github/workflows/ci.yml         CI: lint, typecheck, test
├── docs/                            kiến trúc, phân quyền, thiết kế, lộ trình, chuyển đổi
├── prototype/                       bản HTML thử nghiệm để đối chiếu giao diện
├── public/                          manifest PWA, icon, sw.js, offline.html, robots.txt
├── scripts/                         setup.mjs (cài một lệnh), create-admin.mjs
├── supabase/
│   ├── config.toml
│   ├── migrations/                  0001 bảng, 0002 phân quyền RLS, 0003 hàm nghiệp vụ + realtime + storage
│   └── seed.sql                     danh mục, cấu hình, dữ liệu mẫu
├── src/
│   ├── actions/                     user.ts, admin.ts   (Server Actions, gọi hàm SQL)
│   ├── app/
│   │   ├── (public)/                /, check/[phone], report, alerts, history, account, tools/*
│   │   ├── (auth)/                  login, register
│   │   ├── admin/                   tổng quan, reports, unlist, numbers, comments, users, settings, audit-log
│   │   ├── api/                     check, check/bulk, reports, health
│   │   └── auth/callback/
│   ├── components/
│   │   ├── ui/                      button, input, card, badge, skeleton
│   │   ├── layout/                  app-shell, side-nav, bottom-tabbar, admin-shell, page-header…
│   │   └── features/                check, home, report, tools, auth, account, admin
│   ├── lib/                         supabase/, auth/, phone/, risk/, validators/, data.ts, rate-limit.ts …
│   ├── store/                       lịch sử tra cứu, tuỳ chọn giao diện (lưu trên thiết bị)
│   └── types/ config/
├── tests/                           unit (Vitest) + e2e (Playwright)
└── middleware.ts                    làm mới phiên, chặn /admin khi chưa đăng nhập
```

## Phân quyền (4 vai trò)

`user` → `moderator` (duyệt báo cáo, ẩn bình luận) → `editor` (sửa điểm, ghim, danh sách trắng) → `super_admin` (xoá mọi thứ, đổi vai trò, cấu hình).
Quyền được ép **ở cơ sở dữ liệu**: mỗi hàm `admin_*` trong `0003_functions.sql` tự kiểm tra vai trò và tự ghi `audit_log`. Ẩn nút ở giao diện chỉ để tiện dùng.
Chi tiết: `docs/PERMISSIONS.md`.

## Ghi chú

- Mã được viết và kiểm tra cú pháp/kiểu bằng bộ stub, **chưa được build thật** vì nơi tạo ra nó không có mạng. Nếu `npm run typecheck`/`lint` báo lỗi nhỏ, hãy sửa theo thông báo (thường chỉ vài dòng).
- Dữ liệu mẫu trong `supabase/seed.sql` chỉ để xem giao diện, hãy xoá khi chạy thật.
- Mật khẩu mặc định của admin chỉ dành cho máy local.
- Ảnh minh chứng lưu ở Supabase Storage (bucket `evidence`, riêng tư). Trang admin chưa có chức năng xem ảnh.
- Chưa làm: chặn cuộc gọi native, đăng nhập mạng xã hội, đa ngôn ngữ.
