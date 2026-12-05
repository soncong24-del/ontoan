"use client";

import dynamic from "next/dynamic";

const PdfViewer = dynamic(() => import("@/components/media/pdf-viewer").then((mod) => mod.PdfViewer), { ssr: false });

const MAX_PDF = 20 * 1024 * 1024;

export function PdfField({
  url,
  onChange,
  onError,
  label = "File PDF",
}: {
  url?: string;
  onChange: (url: string | undefined) => void;
  onError: (message: string) => void;
  label?: string;
}) {
  async function upload(file: File) {
    if (file.type !== "application/pdf") {
      onError("File này không phải PDF.");
      return;
    }
    if (file.size > MAX_PDF) {
      onError("File PDF lớn hơn 20 MB. Hãy nén file rồi tải lại.");
      return;
    }
    const body = new FormData();
    body.set("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      onError(data.error ?? "Không tải được PDF.");
      return;
    }
    onChange(data.url);
  }

  return (
    <div className="rounded-2xl border border-[#d0dcf0] p-3">
      <p className="text-sm font-semibold text-[#153565]">{label}</p>
      <p className="mt-1 text-xs text-[#5a6173]">Tối đa 20 MB. Học sinh xem từng trang trên web và có nút tải về.</p>
      <input
        type="file"
        accept="application/pdf"
        className="mt-2 block text-sm"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
          event.target.value = "";
        }}
      />
      {url ? (
        <div className="mt-2">
          <button type="button" className="text-sm font-semibold text-rose-700" onClick={() => onChange(undefined)}>
            Xóa PDF
          </button>
          <PdfViewer url={url} title={label} />
        </div>
      ) : null}
    </div>
  );
}
