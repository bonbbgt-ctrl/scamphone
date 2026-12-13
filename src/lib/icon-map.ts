import {
  BadgeAlert, Banknote, Briefcase, CircleHelp, HeartCrack, Landmark, Package, TrendingUp,
  Search, Flame, History, User, LayoutDashboard, Inbox, Undo2, Phone, MessagesSquare,
  BadgeCheck, SlidersHorizontal, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  "badge-alert": BadgeAlert, banknote: Banknote, briefcase: Briefcase, "circle-help": CircleHelp,
  "heart-crack": HeartCrack, landmark: Landmark, package: Package, "trending-up": TrendingUp,
  search: Search, flame: Flame, history: History, user: User, "layout-dashboard": LayoutDashboard,
  inbox: Inbox, "undo-2": Undo2, phone: Phone, "messages-square": MessagesSquare,
  "badge-check": BadgeCheck, "sliders-horizontal": SlidersHorizontal,
};
export const iconFor = (name: string | null | undefined): LucideIcon => ICONS[name ?? ""] ?? CircleHelp;
