import { NextResponse } from "next/server";
import { getStudyGuides, type StudyGuide } from "@/data/guides/toan9-hk1";
import { listGuideRecords, saveGuide, validateGuide } from "@/lib/server/content";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const body = (await request.json()) as { guide?: StudyGuide; published?: boolean };
  if (!body.guide) return NextResponse.json({ error: "Thiếu đề cương." }, { status: 400 });
  const error = validateGuide(body.guide);
  if (error) return NextResponse.json({ error }, { status: 400 });
  const taken =
    getStudyGuides().some((item) => item.slug === body.guide?.slug) ||
    (await listGuideRecords()).some((item) => item.guide.slug === body.guide?.slug && !item.hidden);
  if (taken) return NextResponse.json({ error: "Mã đề cương này đã có. Hãy chọn mã khác." }, { status: 400 });
  await saveGuide(body.guide, body.published !== false);
  return NextResponse.json({ ok: true });
}
