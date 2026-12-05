import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideEditor } from "@/components/admin/guide-editor";
import { Shell } from "@/components/site/shell";
import { getStudyGuides } from "@/data/guides/toan9-hk1";
import { listGuideRecords } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Sửa đề cương ôn tập"),
  description: fitDescription("Sửa một đề cương ôn tập trong khu quản trị Ôn Toán."),
  path: "/admin/de-cuong",
  noindex: true,
});
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function EditGuidePage({ params }: Props) {
  const { slug } = await params;
  const stored = (await listGuideRecords()).find((item) => item.guide.slug === slug && !item.hidden);
  const builtin = getStudyGuides().find((guide) => guide.slug === slug);
  const guide = stored?.guide ?? builtin;
  if (!guide) notFound();
  return (
    <Shell>
      <GuideEditor initial={guide} isNew={false} initialPublished={stored ? stored.published : true} />
    </Shell>
  );
}
