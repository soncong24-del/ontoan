import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Breadcrumbs, Shell } from "@/components/site/shell";
import { topicsForGrade, type SlideLesson } from "@/data/slides/catalog";
import { listPublicSlideLessons } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Bài giảng trình chiếu Toán 9 đến 12"),
  description: fitDescription(
    "Bài giảng toán dạng trình chiếu cho lớp 9, 10, 11 và 12. Từng slide có lý thuyết, ví dụ mở từng bước và câu hỏi nhanh.",
  ),
  path: "/bai-giang/trinh-chieu",
});

const grades: SlideLesson["grade"][] = ["9", "10", "11", "12"];

export default async function SlideCatalogPage() {
  await connection();
  const lessons = await listPublicSlideLessons();
  return (
    <Shell>
      <Breadcrumbs items={[{ href: "/", label: "Trang chủ" }, { href: "/bai-giang", label: "Bài giảng" }, { label: "Trình chiếu" }]} />
      <h1 className="text-3xl font-bold text-[#153565]">Bài giảng trình chiếu</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5a6173]">
        Mỗi chuyên đề có vài bài. Trong bài, dùng mũi tên hoặc vuốt để chuyển slide. Phím F hoặc nút toàn màn hình dùng khi chiếu máy chiếu.
      </p>
      <div className="mt-6 space-y-8">
        {grades.map((grade) => (
          <section key={grade}>
            <h2 className="text-xl font-bold text-[#153565]">Lớp {grade}</h2>
            {topicsForGrade(grade, lessons).map((topic) => (
              <div key={topic.title} className="mt-3">
                <h3 className="text-sm font-semibold text-[#1482c0]">{topic.title}</h3>
                <ul className="mt-2 grid gap-2">
                  {topic.items.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link href={`/bai-giang/trinh-chieu/${lesson.slug}`} className="block rounded-2xl border border-[#d0dcf0] bg-white px-4 py-3 hover:border-[#1482c0]">
                        <span className="font-semibold text-[#153565]">{lesson.title}</span>
                        <span className="mt-1 block text-sm text-[#5a6173]">{lesson.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm text-[#5a6173]">
        Thêm bài bằng cách khai báo một mục trong src/data/slides/catalog.ts. Mỗi slide là một đối tượng cover, theory, example, check hoặc summary.
      </p>
    </Shell>
  );
}
