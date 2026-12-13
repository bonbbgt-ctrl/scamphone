"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QUIZ } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

export function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = QUIZ[i];

  if (!q)
    return (
      <Card className="max-w-xl space-y-3 text-center">
        <h2 className="text-2xl font-bold">Bạn đúng {score}/{QUIZ.length} câu</h2>
        <p>{score === QUIZ.length ? "Tuyệt vời! Hãy chia sẻ cho người thân." : "Hãy xem lại các giải thích và thử lần nữa."}</p>
        <Button onClick={() => { setI(0); setPicked(null); setScore(0); }}>Làm lại</Button>
      </Card>
    );
  return (
    <Card className="max-w-xl space-y-4">
      <p className="text-sm font-semibold text-muted-foreground">Câu {i + 1}/{QUIZ.length}</p>
      <h2 className="text-lg font-bold">{q.q}</h2>
      <div className="space-y-2" role="group">
        {q.options.map((o, idx) => {
          const done = picked !== null;
          return (
            <button key={o} type="button" disabled={done}
              onClick={() => { setPicked(idx); if (idx === q.answer) setScore((s) => s + 1); }}
              className={cn("min-h-12 w-full rounded-xl border px-4 text-left font-medium transition active:scale-[.99]",
                done && idx === q.answer && "border-safe bg-safe/10", done && idx === picked && idx !== q.answer && "border-danger bg-danger/10")}>
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="space-y-3" role="status">
          <p className="rounded-xl bg-muted p-3 text-sm">{q.why}</p>
          <Button onClick={() => { setI(i + 1); setPicked(null); }}>{i + 1 === QUIZ.length ? "Xem kết quả" : "Câu tiếp"}</Button>
        </div>
      )}
    </Card>
  );
}
