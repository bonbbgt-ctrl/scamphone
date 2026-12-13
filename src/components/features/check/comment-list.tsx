import { Card } from "@/components/ui/card";
import type { Category, PublicComment } from "@/types/domain";
import { CommentItem } from "./comment-item";

export function CommentList({ comments, categories }: { comments: PublicComment[]; categories: Category[] }) {
  return (
    <Card>
      <h2 className="mb-1 text-lg font-bold">Bình luận cộng đồng ({comments.length})</h2>
      {comments.length === 0 ? (
        <p className="py-4 text-muted-foreground">Chưa có bình luận. Hãy là người đầu tiên chia sẻ trải nghiệm.</p>
      ) : (
        <ul className="divide-y">
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} categoryLabel={categories.find((x) => x.key === c.category)?.label ?? null} />
          ))}
        </ul>
      )}
    </Card>
  );
}
