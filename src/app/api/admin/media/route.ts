import { NextResponse } from "next/server";
import { saveMedia } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

const MAX_IMAGE = 4_000_000;
const MAX_PDF = 20_000_000;

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Chưa chọn file." }, { status: 400 });
  const isPdf = file.type === "application/pdf";
  const isImage = file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp";
  if (!isPdf && !isImage) {
    return NextResponse.json({ error: "Chỉ nhận ảnh JPG, PNG, WEBP hoặc file PDF." }, { status: 400 });
  }
  if (isPdf && file.size > MAX_PDF) {
    return NextResponse.json({ error: "File PDF lớn hơn 20 MB. Hãy nén file rồi tải lại." }, { status: 400 });
  }
  if (isImage && file.size > MAX_IMAGE) {
    return NextResponse.json({ error: "Ảnh lớn hơn 4 MB. Hãy dùng phần chỉnh ảnh để thu nhỏ rồi lưu lại." }, { status: 400 });
  }
  const id = `${crypto.randomUUID()}${isPdf ? ".pdf" : extension(file.type)}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await saveMedia(id, bytes, file.type);
  return NextResponse.json({ url: `/api/media/${id}` });
}

function extension(type: string): string {
  if (type === "image/png") return ".png";
  if (type === "image/webp") return ".webp";
  return ".jpg";
}
