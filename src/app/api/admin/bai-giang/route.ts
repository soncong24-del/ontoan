import { NextResponse } from "next/server";
import { getSlideLessons, type SlideLesson } from "@/data/slides/catalog";
import { listSlideRecords, saveSlideLesson, validateSlideLesson } from "@/lib/server/content";
import { requireAdmin } from "@/lib/server/session";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền quản trị." }, { status: 403 });
  const body = (await request.json()) as { lesson?: SlideLesson; published?: boolean };
  if (!body.lesson) return NextResponse.json({ error: "Thiếu bài giảng." }, { status: 400 });
  const error = validateSlideLesson(body.lesson);
  if (error) return NextResponse.json({ error }, { status: 400 });
  const taken =
    getSlideLessons().some((item) => item.slug === body.lesson?.slug) ||
    (await listSlideRecords()).some((item) => item.lesson.slug === body.lesson?.slug && !item.hidden);
  if (taken) return NextResponse.json({ error: "Mã bài này đã có. Hãy chọn mã khác." }, { status: 400 });
  await saveSlideLesson(body.lesson, body.published !== false);
  return NextResponse.json({ ok: true });
}
