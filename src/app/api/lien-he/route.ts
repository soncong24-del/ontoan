import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { readDatabase, updateDatabase } from "@/lib/server/db";

export const dynamic = "force-dynamic";

function clientKey(request: Request): string {
  const ip =
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

export async function POST(request: Request) {
  const body = (await request.json()) as { hoTen?: string; lienHe?: string; noiDung?: string; website?: string };
  if ((body.website ?? "").trim()) return NextResponse.json({ ok: true, stored: false });
  const hoTen = (body.hoTen ?? "").trim();
  const lienHe = (body.lienHe ?? "").trim().replace(/\s+/g, " ");
  const noiDung = (body.noiDung ?? "").trim();
  if (hoTen.length < 2 || hoTen.length > 80) {
    return NextResponse.json({ error: "Hãy nhập họ tên." }, { status: 400 });
  }
  if (!/^[0-9+][0-9+\-\s]{7,18}$/.test(lienHe)) {
    return NextResponse.json({ error: "Hãy nhập số điện thoại hoặc Zalo hợp lệ." }, { status: 400 });
  }
  if (noiDung.length < 8 || noiDung.length > 1000) {
    return NextResponse.json({ error: "Nội dung cần từ 8 đến 1000 ký tự." }, { status: 400 });
  }
  const now = Date.now();
  const rateKey = clientKey(request);
  const existing = await readDatabase();
  const mine = (existing.messages ?? []).filter((item) => item.rateKey === rateKey || item.lienHe === lienHe);
  const recentMinute = mine.filter((item) => now - Date.parse(item.createdAt) < 60_000);
  const recentHour = mine.filter((item) => now - Date.parse(item.createdAt) < 60 * 60_000);
  if (recentMinute.length > 0 || recentHour.length >= 5) {
    return NextResponse.json({ error: "Bạn vừa gửi tin. Hãy đợi một lát rồi gửi tiếp." }, { status: 429 });
  }
  const entry = {
    id: crypto.randomUUID(),
    hoTen,
    lienHe,
    noiDung,
    createdAt: new Date().toISOString(),
    handled: false,
    rateKey,
  };
  await updateDatabase((data) => {
    data.messages = [entry, ...(data.messages ?? [])].slice(0, 300);
  });
  return NextResponse.json({ ok: true, stored: true });
}
