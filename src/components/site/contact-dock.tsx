"use client";

import { Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitNetlifyForm } from "@/lib/netlify-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function ZaloMark() {
  return (
    <svg viewBox="0 0 48 48" className="size-8" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#0068FF" />
      <path fill="#fff" d="M13 15.5h18.5a3.5 3.5 0 0 1 3.5 3.5v9.2a3.5 3.5 0 0 1-3.5 3.5H22.2L16 36.2v-4.5h-3A3.5 3.5 0 0 1 9.5 28.2v-9.2a3.5 3.5 0 0 1 3.5-3.5z" />
      <text x="22.2" y="28.2" textAnchor="middle" fill="#0068FF" fontSize="9" fontFamily="Arial, sans-serif" fontWeight="700">
        Zalo
      </text>
    </svg>
  );
}

export function ContactDock() {
  const [open, setOpen] = useState(false);
  const [hoTen, setHoTen] = useState("");
  const [lienHe, setLienHe] = useState("");
  const [noiDung, setNoiDung] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/lien-he", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hoTen, lienHe, noiDung, website }),
      });
      const data = (await response.json()) as { error?: string; stored?: boolean };
      if (!response.ok) {
        setError(data.error ?? "Chưa gửi được. Hãy thử lại.");
        return;
      }
      if (data.stored !== false) await submitNetlifyForm("lien-he-nhanh", { hoTen, lienHe, noiDung });
      setDone(true);
    } catch {
      setError("Chưa gửi được. Hãy thử lại hoặc gọi điện.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fixed right-3 bottom-28 z-30 flex flex-col items-end gap-2 sm:right-5 sm:bottom-24">
      {open ? (
        <form onSubmit={(event) => void submit(event)} className="mb-1 w-[min(100vw-1.5rem,22rem)] rounded-3xl border border-[#d0dcf0] bg-white p-4 shadow-xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#153565]">Nhắn cho Ôn Toán</h2>
              <p className="mt-1 text-xs leading-5 text-[#5a6173]">Không cần đăng nhập. Chúng tôi gọi lại hoặc nhắn Zalo.</p>
            </div>
            <button type="button" className="text-sm font-semibold text-[#5a6173]" onClick={() => setOpen(false)} aria-label="Đóng hộp nhắn">
              Đóng
            </button>
          </div>
          {done ? (
            <p className="mt-4 rounded-2xl bg-emerald-50 px-3 py-3 text-sm leading-6 text-emerald-900">Đã nhận tin nhắn. Ôn Toán sẽ liên hệ bạn sớm.</p>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="nhan-ten">Họ tên</Label>
                <Input id="nhan-ten" value={hoTen} onChange={(event) => setHoTen(event.target.value)} required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="nhan-lien-he">Số điện thoại / Zalo</Label>
                <Input id="nhan-lien-he" value={lienHe} onChange={(event) => setLienHe(event.target.value)} required inputMode="tel" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="nhan-noi-dung">Nội dung</Label>
                <Textarea id="nhan-noi-dung" value={noiDung} onChange={(event) => setNoiDung(event.target.value)} required />
              </div>
              {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}
              <Button type="submit" disabled={pending} className="w-full bg-[#ff792f] text-white hover:bg-[#e56a24]">
                {pending ? "Đang gửi…" : "Gửi tin nhắn"}
              </Button>
            </div>
          )}
        </form>
      ) : null}
      <button
        type="button"
        onClick={() => {
          setOpen((value) => !value);
          setDone(false);
        }}
        className="flex size-12 items-center justify-center rounded-full bg-[#ff792f] text-sm font-bold text-white shadow-lg"
        aria-label="Nhắn tin nhanh"
      >
        Nhắn
      </button>
      <a
        href="tel:0982779554"
        className="flex size-12 items-center justify-center rounded-full bg-white text-[#153565] shadow-lg ring-1 ring-[#d0dcf0]"
        aria-label="Gọi 0982779554"
      >
        <Phone className="size-5" />
      </a>
      <a
        href="https://zalo.me/0982779554"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex size-14 items-center justify-center"
        aria-label="Chat Zalo"
      >
        <span className="pointer-events-none absolute right-16 hidden rounded-full bg-[#153565] px-3 py-1 text-xs font-semibold whitespace-nowrap text-white shadow group-hover:block">
          Chat Zalo
        </span>
        <ZaloMark />
      </a>
    </div>
  );
}
