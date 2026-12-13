"use client";
import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ShareButton({ title, text }: { title: string; text: string }) {
  return (
    <Button onClick={async () => {
      const url = window.location.origin;
      try {
        if (navigator.share) await navigator.share({ title, text, url });
        else { await navigator.clipboard.writeText(`${text} ${url}`); toast.success("Đã sao chép nội dung chia sẻ"); }
      } catch { /* người dùng đóng hộp thoại chia sẻ */ }
    }}><Share2 className="size-4" />Chia sẻ cho người thân</Button>
  );
}
