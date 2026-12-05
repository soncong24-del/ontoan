import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { SlidePlayer } from "@/components/slides/slide-player";
import { Breadcrumbs, Shell } from "@/components/site/shell";
import { getSlideLessons, topicsForGrade } from "@/data/slides/catalog";
import { getPublicSlideLesson, listPublicSlideLessons } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getSlideLessons().map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const lesson = await getPublicSlideLesson(slug);
  if (!lesson) return { title: "Không thấy bài giảng" };
  return pageMeta({
    title: fitTitle(`${lesson.title} Toán ${lesson.grade}`),
    description: fitDescription(lesson.summary),
    path: `/bai-giang/trinh-chieu/${lesson.slug}`,
  });
}

export default async function SlideLessonPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const lesson = await getPublicSlideLesson(slug);
  if (!lesson) notFound();
  const siblings = topicsForGrade(lesson.grade, await listPublicSlideLessons()).find((topic) => topic.title === lesson.topic)?.items ?? [];
  return (
    <Shell>
      <Breadcrumbs
        items={[
          { href: "/", label: "Trang chủ" },
          { href: "/bai-giang", label: "Bài giảng" },
          { href: "/bai-giang/trinh-chieu", label: "Trình chiếu" },
          { label: lesson.title },
        ]}
      />
      <p className="text-sm font-bold text-[#1482c0]">Toán {lesson.grade} · {lesson.topic}</p>
      <h1 className="mt-1 text-3xl font-bold text-[#153565]">{lesson.title}</h1>
      <p className="mt-2 max-w-2xl text-sm text-[#5a6173]">{lesson.summary}</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <SlidePlayer lesson={lesson} />
        <aside>
          <h2 className="text-sm font-bold text-[#153565]">Trong chuyên đề</h2>
          <ul className="mt-2 space-y-2">
            {siblings.map((item) => (
              <li key={item.slug}>
                <Link href={`/bai-giang/trinh-chieu/${item.slug}`} className={item.slug === lesson.slug ? "font-semibold text-[#ff792f]" : "text-[#153565]"}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Shell>
  );
}
