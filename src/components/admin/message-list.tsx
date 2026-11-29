"use client";

import { useState } from "react";
import { formatDateTime } from "@/lib/format";
import type { VisitorMessage } from "@/types";

export function MessageList({ initial }: { initial: VisitorMessage[] }) {
  const [rows, setRows] = useState(initial);
  const [error, setError] = useState("");

  async function mark(id: string) {
    setError("");
    const response = await fetch("/api/admin/tin-nhan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, handled: true }),
    });
    if (!response.ok) {
      setError("Chưa đánh dấu được.");
      return;
    }
    setRows((current) => current.map((item) => (item.id === id ? { ...item, handled: true } : item)));
  }

  if (rows.length === 0) {
    return <p className="mt-6 rounded-2xl border border-dashed border-[#d0dcf0] bg-white px-4 py-8 text-sm text-[#5a6173]">Chưa có tin nhắn.</p>;
  }

  return (
    <ul className="mt-6 space-y-3">
      {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}
      {rows.map((row) => (
        <li key={row.id} className="rounded-2xl border border-[#d0dcf0] bg-white p-4 text-sm leading-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-[#153565]">{row.hoTen}</p>
            <p className="text-xs text-[#5a6173]">{formatDateTime(row.createdAt)}</p>
          </div>
          <p>{row.lienHe}</p>
          <p className="mt-1 whitespace-pre-wrap text-[#1e2f41]">{row.noiDung}</p>
          {row.handled ? (
            <p className="mt-2 text-xs font-semibold text-emerald-700">Đã xử lý</p>
          ) : (
            <button type="button" className="mt-2 text-sm font-semibold text-[#1482c0]" onClick={() => void mark(row.id)}>
              Đánh dấu đã xử lý
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
