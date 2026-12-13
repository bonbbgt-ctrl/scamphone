"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

/** Lắng nghe báo cáo / bình luận / yêu cầu gỡ số mới và làm mới trang ngay. */
export function RealtimeListener() {
  const router = useRouter();
  useEffect(() => {
    const sb = createClient();
    const ch = sb
      .channel("admin-live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "reports" }, () => { toast.info("Có báo cáo mới chờ duyệt"); router.refresh(); })
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "unlist_requests" }, () => { toast.info("Có yêu cầu gỡ số mới"); router.refresh(); })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "comments" }, () => router.refresh())
      .subscribe();
    return () => { void sb.removeChannel(ch); };
  }, [router]);
  return null;
}
