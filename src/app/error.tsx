"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Có lỗi xảy ra</h1>
        <button onClick={reset} className="rounded-xl bg-brand px-4 py-2 text-brand-foreground">Thử lại</button>
      </div>
    </main>
  );
}
