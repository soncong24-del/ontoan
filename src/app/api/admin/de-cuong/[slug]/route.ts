import { NextResponse } from "next/server";
import { getStudyGuides, type StudyGuide } from "@/data/guides/toan9-hk1";
import { deleteGuide, listGuideRecords, saveGuide, validateGuide } from "@/lib/server/content";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  const stored = (await listGuideRecords()).find((item) => item.guide.slug === slug && !item.hidden);
  if (stored) return NextResponse.json({ guide: stored.guide, published: stored.published });
  const builtin = getStudyGuides().find((guide) => guide.slug === slug);
  if (!builtin) return NextResponse.json({ error: "Không thấy đề cương." }, { status: 404 });
  return NextResponse.json({ guide: builtin, published: true });
}

export async function PUT(request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  const body = (await request.json()) as { guide?: StudyGuide; published?: boolean };
  if (!body.guide) return NextResponse.json({ error: "Thiếu đề cương." }, { status: 400 });
  body.guide.slug = slug;
  const error = validateGuide(body.guide);
  if (error) return NextResponse.json({ error }, { status: 400 });
  await saveGuide(body.guide, body.published !== false);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  await deleteGuide(slug);
  return NextResponse.json({ ok: true });
}
