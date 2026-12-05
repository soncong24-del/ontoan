import type { Metadata } from "next";
import { SlideEditor } from "@/components/admin/slide-editor";
import { Shell } from "@/components/site/shell";
import type { SlideLesson } from "@/data/slides/catalog";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Thêm bài giảng trình chiếu"),
  description: fitDescription("Tạo bài giảng trình chiếu mới trong khu quản trị Ôn Toán."),
  path: "/admin/bai-giang/moi",
  noindex: true,
});
export const dynamic = "force-dynamic";

const blank: SlideLesson = {
  slug: "",
  title: "",
  grade: "12",
  topic: "",
  summary: "",
  order: 100,
  slides: [{ kind: "cover", title: "Mở đầu", text: "" }],
};

export default function NewSlidePage() {
  return (
    <Shell>
      <SlideEditor initial={blank} isNew />
    </Shell>
  );
}
