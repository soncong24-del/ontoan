import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideEditor } from "@/components/admin/slide-editor";
import { Shell } from "@/components/site/shell";
import { getSlideLessons } from "@/data/slides/catalog";
import { listSlideRecords } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Sửa bài giảng trình chiếu"),
  description: fitDescription("Sửa một bài giảng trình chiếu trong khu quản trị Ôn Toán."),
  path: "/admin/bai-giang",
  noindex: true,
});
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function EditSlidePage({ params }: Props) {
  const { slug } = await params;
  const stored = (await listSlideRecords()).find((item) => item.lesson.slug === slug && !item.hidden);
  const builtin = getSlideLessons().find((lesson) => lesson.slug === slug);
  const lesson = stored?.lesson ?? builtin;
  if (!lesson) notFound();
  return (
    <Shell>
      <SlideEditor initial={lesson} isNew={false} initialPublished={stored ? stored.published : true} />
    </Shell>
  );
}
