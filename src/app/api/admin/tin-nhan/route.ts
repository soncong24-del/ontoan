import { NextResponse } from "next/server";
import { readDatabase, updateDatabase } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const db = await readDatabase();
  const messages = [...(db.messages ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ messages });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const body = (await request.json()) as { id?: string; handled?: boolean };
  if (!body.id) return NextResponse.json({ error: "Thiếu mã tin nhắn." }, { status: 400 });
  await updateDatabase((data) => {
    const found = (data.messages ?? []).find((item) => item.id === body.id);
    if (found) found.handled = body.handled !== false;
  });
  return NextResponse.json({ ok: true });
}
