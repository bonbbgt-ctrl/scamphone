import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">Không tìm thấy trang</h1>
        <Link href="/" className="text-brand underline">Về trang chủ</Link>
      </div>
    </main>
  );
}
