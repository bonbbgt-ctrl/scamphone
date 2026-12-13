import { NextResponse } from "next/server";
import { submitReport } from "@/actions/user";

// API công khai mỏng: dùng lại đúng logic của server action (kiểm tra, giới hạn tần suất, RPC).
export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const result = await submitReport(json);
  return NextResponse.json(result, { status: result.ok ? 201 : 400 });
}
