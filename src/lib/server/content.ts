import { getStudyGuides, type StudyGuide } from "@/data/guides/toan9-hk1";
import { getSlideLessons, type SlideLesson } from "@/data/slides/catalog";
import { readDatabase, updateDatabase, type StoredGuide, type StoredSlideLesson } from "@/lib/server/db";

function byOrder(left: SlideLesson, right: SlideLesson) {
  return (left.order ?? 1000) - (right.order ?? 1000) || left.title.localeCompare(right.title, "vi");
}

export async function listSlideRecords(): Promise<StoredSlideLesson[]> {
  try {
    return (await readDatabase()).slides ?? [];
  } catch {
    return [];
  }
}

export async function listGuideRecords(): Promise<StoredGuide[]> {
  try {
    return (await readDatabase()).guides ?? [];
  } catch {
    return [];
  }
}

export function mergeSlideLessons(stored: StoredSlideLesson[], includeHidden = false): SlideLesson[] {
  const map = new Map<string, SlideLesson>(getSlideLessons().map((lesson, index) => [lesson.slug, { ...lesson, order: lesson.order ?? index }]));
  for (const record of stored) {
    if (record.hidden) {
      map.delete(record.lesson.slug);
      continue;
    }
    if (!includeHidden && record.published === false) {
      map.delete(record.lesson.slug);
      continue;
    }
    map.set(record.lesson.slug, record.lesson);
  }
  return [...map.values()].sort(byOrder);
}

export function mergeGuides(stored: StoredGuide[], includeHidden = false): StudyGuide[] {
  const map = new Map(getStudyGuides().map((guide) => [guide.slug, guide]));
  for (const record of stored) {
    if (record.hidden) {
      map.delete(record.guide.slug);
      continue;
    }
    if (!includeHidden && record.published === false) {
      map.delete(record.guide.slug);
      continue;
    }
    map.set(record.guide.slug, record.guide);
  }
  return [...map.values()];
}

export async function listPublicSlideLessons() {
  return mergeSlideLessons(await listSlideRecords(), false);
}

export async function getPublicSlideLesson(slug: string) {
  return (await listPublicSlideLessons()).find((lesson) => lesson.slug === slug);
}

export async function listAdminSlideLessons() {
  const stored = await listSlideRecords();
  const visible = stored.filter((item) => !item.hidden);
  const bySlug = new Map(visible.map((item) => [item.lesson.slug, item]));
  const hidden = new Set(stored.filter((item) => item.hidden).map((item) => item.lesson.slug));
  const rows = getSlideLessons()
    .filter((lesson) => !hidden.has(lesson.slug))
    .map((lesson, index) => {
      const override = bySlug.get(lesson.slug);
      return {
        lesson: override?.lesson ?? { ...lesson, order: lesson.order ?? index },
        published: override ? override.published : true,
        overridden: Boolean(override),
      };
    });
  for (const record of visible) {
    if (getSlideLessons().some((lesson) => lesson.slug === record.lesson.slug)) continue;
    rows.push({ lesson: record.lesson, published: record.published, overridden: true });
  }
  return rows.sort((left, right) => byOrder(left.lesson, right.lesson));
}

export async function saveSlideLesson(lesson: SlideLesson, published: boolean) {
  await updateDatabase((data) => {
    const next: StoredSlideLesson = { lesson, published, hidden: false, updatedAt: new Date().toISOString() };
    const index = data.slides.findIndex((item) => item.lesson.slug === lesson.slug);
    if (index >= 0) data.slides[index] = next;
    else data.slides.push(next);
  });
}

export async function deleteSlideLesson(slug: string) {
  await updateDatabase((data) => {
    const builtin = getSlideLessons().find((lesson) => lesson.slug === slug);
    const index = data.slides.findIndex((item) => item.lesson.slug === slug);
    if (!builtin) {
      if (index >= 0) data.slides.splice(index, 1);
      return;
    }
    const lesson = index >= 0 ? data.slides[index].lesson : builtin;
    const next: StoredSlideLesson = { lesson, published: false, hidden: true, updatedAt: new Date().toISOString() };
    if (index >= 0) data.slides[index] = next;
    else data.slides.push(next);
  });
}

export async function listPublicGuides() {
  return mergeGuides(await listGuideRecords(), false);
}

export async function getPublicGuide(slug: string) {
  return (await listPublicGuides()).find((guide) => guide.slug === slug);
}

export async function listAdminGuides() {
  const stored = await listGuideRecords();
  const visible = stored.filter((item) => !item.hidden);
  const bySlug = new Map(visible.map((item) => [item.guide.slug, item]));
  const hidden = new Set(stored.filter((item) => item.hidden).map((item) => item.guide.slug));
  const rows = getStudyGuides()
    .filter((guide) => !hidden.has(guide.slug))
    .map((guide) => {
      const override = bySlug.get(guide.slug);
      return { guide: override?.guide ?? guide, published: override ? override.published : true, overridden: Boolean(override) };
    });
  for (const record of visible) {
    if (getStudyGuides().some((guide) => guide.slug === record.guide.slug)) continue;
    rows.push({ guide: record.guide, published: record.published, overridden: true });
  }
  return rows;
}

export async function saveGuide(guide: StudyGuide, published: boolean) {
  await updateDatabase((data) => {
    const next: StoredGuide = { guide, published, hidden: false, updatedAt: new Date().toISOString() };
    const index = data.guides.findIndex((item) => item.guide.slug === guide.slug);
    if (index >= 0) data.guides[index] = next;
    else data.guides.push(next);
  });
}

export async function deleteGuide(slug: string) {
  await updateDatabase((data) => {
    const builtin = getStudyGuides().find((guide) => guide.slug === slug);
    const index = data.guides.findIndex((item) => item.guide.slug === slug);
    if (!builtin) {
      if (index >= 0) data.guides.splice(index, 1);
      return;
    }
    const guide = index >= 0 ? data.guides[index].guide : builtin;
    const next: StoredGuide = { guide, published: false, hidden: true, updatedAt: new Date().toISOString() };
    if (index >= 0) data.guides[index] = next;
    else data.guides.push(next);
  });
}

export function validateSlideLesson(lesson: SlideLesson): string | null {
  if (!/^[-a-z0-9]+$/.test(lesson.slug ?? "")) return "Mã bài chỉ gồm chữ thường, số và dấu gạch ngang.";
  if (!lesson.title?.trim()) return "Hãy nhập tên bài.";
  if (!["9", "10", "11", "12"].includes(lesson.grade)) return "Khối chưa đúng.";
  if (!lesson.topic?.trim()) return "Hãy nhập chuyên đề.";
  if (!Array.isArray(lesson.slides) || lesson.slides.length === 0) return "Bài cần ít nhất một slide.";
  for (const slide of lesson.slides) {
    if (!slide.title?.trim()) return "Có slide chưa có tiêu đề.";
    if (slide.kind === "check") {
      if (!slide.choices?.length) return "Câu hỏi nhanh cần ít nhất một đáp án.";
      if (!slide.choices.some((choice) => choice.id === slide.correctId)) return "Hãy chọn đáp án đúng của câu hỏi nhanh.";
    }
  }
  return null;
}

export function validateGuide(guide: StudyGuide): string | null {
  if (!/^[-a-z0-9]+$/.test(guide.slug ?? "")) return "Mã đề cương chỉ gồm chữ thường, số và dấu gạch ngang.";
  if (!guide.title?.trim()) return "Hãy nhập tên đề cương.";
  if (!["9", "10", "11", "12"].includes(guide.grade)) return "Khối chưa đúng.";
  if (!Array.isArray(guide.blocks) || guide.blocks.length === 0) return "Đề cương cần ít nhất một mục.";
  for (const block of guide.blocks) {
    if (!block.heading?.trim() && !block.body?.trim()) return "Có mục đang trống cả tiêu đề và đề bài.";
  }
  return null;
}
