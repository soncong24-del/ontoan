"use client";

import { useEffect, useRef, useState } from "react";

type PdfDocument = {
  numPages: number;
  getPage: (page: number) => Promise<{
    getViewport: (options: { scale: number }) => { width: number; height: number };
    render: (options: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> };
  }>;
};

export function PdfViewer({ url, title }: { url: string; title: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PdfDocument | null>(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [scale, setScale] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setError("");
    setDoc(null);
    void (async () => {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const loaded = await pdfjs.getDocument(url).promise;
      if (cancelled) return;
      setDoc(loaded as unknown as PdfDocument);
      setPages(loaded.numPages);
      setPage(1);
    })().catch(() => {
      if (!cancelled) setError("Không mở được file PDF. Bạn vẫn có thể tải về.");
    });
    return () => {
      cancelled = true;
    };
  }, [url]);

  useEffect(() => {
    if (!doc || !canvasRef.current) return;
    let cancelled = false;
    void (async () => {
      const pdfPage = await doc.getPage(page);
      const viewport = pdfPage.getViewport({ scale: scale * 1.3 });
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context || cancelled) return;
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await pdfPage.render({ canvasContext: context, viewport }).promise;
    })().catch(() => {
      if (!cancelled) setError("Không vẽ được trang PDF.");
    });
    return () => {
      cancelled = true;
    };
  }, [doc, page, scale]);

  return (
    <div ref={frameRef} className="mt-3 overflow-hidden rounded-2xl border border-[#d0dcf0] bg-white">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#e7f3fb] px-3 py-2 text-sm">
        <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 font-semibold text-[#153565] disabled:opacity-40" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>
          Trang trước
        </button>
        <span className="font-semibold text-[#153565]">
          {pages ? `${page}/${pages}` : "Đang mở…"}
        </span>
        <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 font-semibold text-[#153565] disabled:opacity-40" disabled={!pages || page >= pages} onClick={() => setPage((value) => value + 1)}>
          Trang sau
        </button>
        <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 font-semibold text-[#153565]" onClick={() => setScale((value) => Math.min(2.5, value + 0.25))}>
          Phóng to
        </button>
        <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 font-semibold text-[#153565]" onClick={() => setScale((value) => Math.max(0.6, value - 0.25))}>
          Thu nhỏ
        </button>
        <button
          type="button"
          className="rounded-full bg-[#e7f3fb] px-3 py-1 font-semibold text-[#153565]"
          onClick={() => {
            if (!document.fullscreenElement) void frameRef.current?.requestFullscreen();
            else void document.exitFullscreen();
          }}
        >
          Toàn màn hình
        </button>
        <a href={url} download className="rounded-full bg-[#153565] px-3 py-1 font-semibold text-white">
          Tải PDF
        </a>
      </div>
      <div className="max-h-[70vh] overflow-auto bg-[#f4f8fb] p-3">
        {error ? <p className="text-sm text-rose-700">{error}</p> : null}
        <canvas ref={canvasRef} className="mx-auto max-w-full bg-white shadow" aria-label={title} />
      </div>
    </div>
  );
}
