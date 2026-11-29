import type { Metadata } from "next";
import Link from "next/link";
import { MessageList } from "@/components/admin/message-list";
import { Shell } from "@/components/site/shell";
import { readDatabase } from "@/lib/server/db";
import { fitDescription, fitTitle, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: fitTitle("Tin nhắn khách gửi Ôn Toán"),
  description: fitDescription("Hộp tin nhắn nhanh từ khách chưa đăng nhập. Trang quản trị của Ôn Toán, không hiển thị trên Google."),
  path: "/admin/tin-nhan",
  noindex: true,
});
export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const db = await readDatabase();
  const messages = [...(db.messages ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <Shell>
      <Link href="/admin" className="text-sm font-semibold text-[#1482c0]">
        ← Danh sách đề
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-[#153565]">Tin nhắn nhanh</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5a6173]">
        Khách gửi từ nút Nhắn, không cần đăng nhập. Bản ghi nằm ở đây. Email chỉ tới khi bật thông báo form lien-he-nhanh trên Netlify.
      </p>
      <MessageList initial={messages} />
    </Shell>
  );
}
