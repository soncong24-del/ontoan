import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { GuideView } from "@/components/guide/guide-view";
import { Breadcrumbs, Shell } from "@/components/site/shell";
import { getStudyGuides } from "@/data/guides/toan9-hk1";
import { getPublicGuide } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getStudyGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const guide = await getPublicGuide(slug);
  if (!guide) return { title: "Không thấy đề cương" };
  return pageMeta({
    title: fitTitle(guide.title),
    description: fitDescription(
      `Đề cương ôn tập học kì I Toán 9 năm 2026–2027 của THCS Chu Văn An, Hà Nội. Kiến thức trọng tâm và bài tập tham khảo, miễn phí.`,
    ),
    path: `/de-cuong/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const guide = await getPublicGuide(slug);
  if (!guide) notFound();
  return (
    <Shell>
      <Breadcrumbs
        items={[
          { href: "/", label: "Trang chủ" },
          { href: "/lop/9", label: "Toán 9" },
          { label: "Đề cương" },
        ]}
      />
      <p className="text-sm font-bold text-[#1482c0]">{guide.school}</p>
      <h1 className="mt-1 text-3xl font-bold text-[#153565]">{guide.title}</h1>
      <p className="mt-2 text-sm text-[#5a6173]">
        {guide.year} · Hướng dẫn ôn tập học kì I · không tính giờ, không phải đề kiểm tra
      </p>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5a6173]">{guide.summary}</p>
      <div className="mt-6">
        <GuideView guide={guide} />
      </div>
      <p className="mt-6 text-sm text-[#5a6173]">
        Đề cương nằm trong mã nguồn tại src/data/guides. Trang quản trị đề chưa sửa loại tài liệu này.
      </p>
    </Shell>
  );
}
