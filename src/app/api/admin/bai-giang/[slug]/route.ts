import { NextResponse } from "next/server";
import { getSlideLessons, type SlideLesson } from "@/data/slides/catalog";
import { deleteSlideLesson, listSlideRecords, saveSlideLesson, validateSlideLesson } from "@/lib/server/content";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  const stored = (await listSlideRecords()).find((item) => item.lesson.slug === slug && !item.hidden);
  if (stored) return NextResponse.json({ lesson: stored.lesson, published: stored.published });
  const builtin = getSlideLessons().find((lesson) => lesson.slug === slug);
  if (!builtin) return NextResponse.json({ error: "Không thấy bài giảng." }, { status: 404 });
  return NextResponse.json({ lesson: builtin, published: true });
}

export async function PUT(request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  const body = (await request.json()) as { lesson?: SlideLesson; published?: boolean };
  if (!body.lesson) return NextResponse.json({ error: "Thiếu bài giảng." }, { status: 400 });
  body.lesson.slug = slug;
  const error = validateSlideLesson(body.lesson);
  if (error) return NextResponse.json({ error }, { status: 400 });
  await saveSlideLesson(body.lesson, body.published !== false);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Params) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const { slug } = await params;
  await deleteSlideLesson(slug);
  return NextResponse.json({ ok: true });
}
