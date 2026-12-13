# Ma trận quyền

| Hành động | Khách | Người dùng | Moderator | Editor | Super admin |
|---|:-:|:-:|:-:|:-:|:-:|
| Tra cứu | ✓ | ✓ | ✓ | ✓ | ✓ |
| Gửi báo cáo | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bình luận / yêu cầu gỡ số | | ✓ | ✓ | ✓ | ✓ |
| Duyệt / từ chối báo cáo | | | ✓ | ✓ | ✓ |
| Ẩn bình luận | | | ✓ | ✓ | ✓ |
| Sửa điểm, ghim, danh sách trắng | | | | ✓ | ✓ |
| **Xoá số / báo cáo / bình luận** | | | | | ✓ |
| Đổi vai trò, cấu hình hệ thống | | | | | ✓ |

Tài khoản `super_admin` đầu tiên được cấp thủ công bằng SQL (xem README). Mọi thao tác quản trị ghi vào `audit_log`.
