import type { Metadata } from "next";
import { GuideEditor } from "@/components/admin/guide-editor";
import { Shell } from "@/components/site/shell";
import type { StudyGuide } from "@/data/guides/toan9-hk1";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Thêm đề cương ôn tập"),
  description: fitDescription("Tạo đề cương ôn tập mới trong khu quản trị Ôn Toán."),
  path: "/admin/de-cuong/moi",
  noindex: true,
});
export const dynamic = "force-dynamic";

const blank: StudyGuide = {
  slug: "",
  title: "",
  school: "",
  year: "",
  grade: "9",
  summary: "",
  blocks: [{ id: "muc-1", heading: "Mục 1", body: "", images: [] }],
};

export default function NewGuidePage() {
  return (
    <Shell>
      <GuideEditor initial={blank} isNew />
    </Shell>
  );
}
