export const publicNav = [
  { href: "/", label: "Tra cứu", icon: "search" },
  { href: "/alerts", label: "Cảnh báo", icon: "flame" },
  { href: "/history", label: "Lịch sử", icon: "history" },
  { href: "/account", label: "Tài khoản", icon: "user" },
] as const;

export const adminNav = [
  { href: "/admin", label: "Tổng quan", icon: "layout-dashboard" },
  { href: "/admin/reports", label: "Báo cáo", icon: "inbox" },
  { href: "/admin/unlist", label: "Gỡ số", icon: "undo-2" },
  { href: "/admin/numbers", label: "Số điện thoại", icon: "phone" },
  { href: "/admin/comments", label: "Bình luận", icon: "messages-square" },
  { href: "/admin/users", label: "Người dùng", icon: "badge-check" },
  { href: "/admin/settings", label: "Cấu hình", icon: "sliders-horizontal" },
  { href: "/admin/audit-log", label: "Nhật ký", icon: "history" },
] as const;
