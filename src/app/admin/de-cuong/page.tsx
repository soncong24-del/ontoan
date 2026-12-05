import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { listAdminGuides } from "@/lib/server/content";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Quản trị đề cương ôn tập"),
  description: fitDescription("Sửa đề cương ôn tập toán trong khu quản trị. Chỉ tài khoản được cấp quyền."),
  path: "/admin/de-cuong",
  noindex: true,
});
export const dynamic = "force-dynamic";

export default async function AdminGuidesPage() {
  const guides = await listAdminGuides();
  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin" className="text-sm font-semibold text-[#1482c0]">← Quản trị</Link>
          <h1 className="mt-2 text-3xl font-bold text-[#153565]">Đề cương</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5a6173]">Sửa đề bài, lời giải, ảnh và PDF. Bấm lưu là học sinh thấy ngay.</p>
        </div>
        <Link href="/admin/de-cuong/moi" className="rounded-full bg-[#ff792f] px-4 py-2 text-sm font-semibold text-white">Thêm đề cương</Link>
      </div>
      <ul className="mt-6 divide-y divide-[#e6eef7] overflow-hidden rounded-2xl border border-[#d0dcf0] bg-white">
        {guides.map((item) => (
          <li key={item.guide.slug} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#5a6173]">Lớp {item.guide.grade} · {item.guide.blocks.length} mục</p>
              <p className="font-semibold text-[#153565]">{item.guide.title}</p>
            </div>
            <span className={item.published ? "text-sm font-semibold text-emerald-700" : "text-sm text-[#5a6173]"}>{item.published ? "Đang hiện" : "Đang ẩn"}</span>
            <Link href={`/admin/de-cuong/${item.guide.slug}`} className="text-sm font-semibold text-[#1482c0]">Sửa</Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
