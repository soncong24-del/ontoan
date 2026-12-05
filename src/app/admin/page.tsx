import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { listAdminQuizzes } from "@/lib/server/exams";
import { examTypeLabel, gradeLabel } from "@/lib/labels";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Quản trị đề ôn thi toán"),
  description: fitDescription("Danh sách đề thi học kì và đề thi thử THPT trong khu quản trị Ôn Toán. Chỉ tài khoản được cấp quyền."),
  path: "/admin",
  noindex: true,
});
export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const exams = await listAdminQuizzes();
  return (
    <Shell>
      <h1 className="text-3xl font-bold text-[#153565]">Quản trị</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5a6173]">
        Sửa đề, đề cương và bài giảng ngay trên web. Bấm lưu là học sinh thấy, không cần đăng code lại.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Đề kiểm tra", "Sửa câu hỏi, đáp án, ảnh và PDF.", "/admin#danh-sach-de"],
          ["Đề cương", "Sửa mục ôn tập, lời giải và hình.", "/admin/de-cuong"],
          ["Bài giảng trình chiếu", "Sửa từng slide, công thức và ảnh.", "/admin/bai-giang"],
          ["Hồ sơ đăng ký", "Đơn giữ chỗ khóa học.", "/admin/dang-ky"],
          ["Tin nhắn", "Lời nhắn từ khách.", "/admin/tin-nhan"],
        ].map(([title, text, href]) => (
          <Link key={href} href={href} className="rounded-2xl border border-[#d0dcf0] bg-white p-4 hover:border-[#1482c0]">
            <h2 className="font-bold text-[#153565]">{title}</h2>
            <p className="mt-1 text-sm text-[#5a6173]">{text}</p>
          </Link>
        ))}
      </div>
      <div id="danh-sach-de" className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-bold text-[#153565]">Đề kiểm tra</h2>
        <Link href="/admin/de/moi" className="rounded-full bg-[#ff792f] px-4 py-2 text-sm font-semibold text-white">
          Thêm đề
        </Link>
      </div>
      <ul className="mt-6 divide-y divide-[#e6eef7] overflow-hidden rounded-2xl border border-[#d0dcf0] bg-white">
        {exams.map((item) => (
          <li key={item.quiz.slug} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#5a6173]">
                {gradeLabel(item.quiz.grade)} · {examTypeLabel(item.quiz.examType)} · {item.quiz.questions.length} câu
              </p>
              <p className="font-semibold text-[#153565]">{item.quiz.title}</p>
            </div>
            <span className={item.published ? "text-sm font-semibold text-emerald-700" : "text-sm font-semibold text-[#5a6173]"}>
              {item.published ? "Đang hiện" : "Đang ẩn"}
            </span>
            <Link href={`/admin/de/${item.quiz.slug}`} className="text-sm font-semibold text-[#1482c0]">
              Sửa
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
