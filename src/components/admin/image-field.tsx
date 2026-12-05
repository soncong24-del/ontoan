"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAX_EDGE = 1600;

export function ImageField({
  url,
  onChange,
  onError,
}: {
  url?: string;
  onChange: (url: string | undefined) => void;
  onError: (message: string) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [preview, setPreview] = useState("");
  const [crop, setCrop] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [busy, setBusy] = useState(false);

  const loadFile = useCallback(async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      onError("Chỉ nhận ảnh JPG, PNG hoặc WEBP.");
      return;
    }
    const bitmap = await createImageBitmap(file);
    setCanvas(fitCanvas(bitmap, bitmap.width, bitmap.height));
    setCrop(null);
    bitmap.close();
  }, [onError]);

  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;
    const onPaste = (event: ClipboardEvent) => {
      const file = [...(event.clipboardData?.items ?? [])].find((item) => item.type.startsWith("image/"))?.getAsFile();
      if (!file) return;
      event.preventDefault();
      void loadFile(file);
    };
    node.addEventListener("paste", onPaste);
    return () => node.removeEventListener("paste", onPaste);
  }, [loadFile]);

  function rotate() {
    if (!canvas) return;
    const next = document.createElement("canvas");
    next.width = canvas.height;
    next.height = canvas.width;
    const context = next.getContext("2d");
    if (!context) return;
    context.translate(next.width, 0);
    context.rotate(Math.PI / 2);
    context.drawImage(canvas, 0, 0);
    setCanvas(next);
    setCrop(null);
  }

  function applyCrop() {
    if (!canvas || !crop || crop.w < 0.02 || crop.h < 0.02) return;
    const next = document.createElement("canvas");
    const sx = Math.round(crop.x * canvas.width);
    const sy = Math.round(crop.y * canvas.height);
    const sw = Math.max(1, Math.round(crop.w * canvas.width));
    const sh = Math.max(1, Math.round(crop.h * canvas.height));
    next.width = sw;
    next.height = sh;
    next.getContext("2d")?.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
    setCanvas(fitCanvas(next, next.width, next.height));
    setCrop(null);
  }

  async function upload() {
    if (!canvas) return;
    setBusy(true);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob) {
      setBusy(false);
      onError("Không tạo được ảnh.");
      return;
    }
    const body = new FormData();
    body.set("file", new File([blob], "anh.jpg", { type: "image/jpeg" }));
    const response = await fetch("/api/admin/media", { method: "POST", body });
    const data = (await response.json()) as { url?: string; error?: string };
    setBusy(false);
    if (!response.ok || !data.url) {
      onError(data.error ?? "Không tải được ảnh.");
      return;
    }
    onChange(data.url);
    setPreview("");
    setCanvas(null);
  }

  const shown = canvas ? canvas.toDataURL("image/jpeg", 0.82) : preview || url;

  return (
    <div ref={boxRef} tabIndex={0} className="rounded-2xl border border-dashed border-[#d0dcf0] p-3 outline-none focus:border-[#1482c0]">
      <p className="text-sm font-semibold text-[#153565]">Ảnh</p>
      <p className="mt-1 text-xs text-[#5a6173]">Chọn file, chụp bằng máy, hoặc dán ảnh (Ctrl+V) khi khung này đang được chọn. Ảnh được thu nhỏ còn tối đa 1600 điểm ảnh.</p>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        className="mt-2 block text-sm"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void loadFile(file);
          event.target.value = "";
        }}
      />
      {canvas ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 text-sm font-semibold text-[#153565]" onClick={rotate}>
            Xoay 90°
          </button>
          <button type="button" className="rounded-full bg-[#e7f3fb] px-3 py-1 text-sm font-semibold text-[#153565]" onClick={applyCrop} disabled={!crop}>
            Cắt vùng đã chọn
          </button>
          <button type="button" className="rounded-full bg-[#ff792f] px-3 py-1 text-sm font-semibold text-white" onClick={() => void upload()} disabled={busy}>
            {busy ? "Đang tải…" : "Dùng ảnh này"}
          </button>
          <button type="button" className="rounded-full px-3 py-1 text-sm text-[#5a6173]" onClick={() => setCanvas(null)}>
            Hủy
          </button>
        </div>
      ) : null}
      {shown ? (
        <div className="mt-3">
          <p className="text-xs font-semibold text-[#1482c0]">Học sinh sẽ thấy như này</p>
          <div
            className="relative mt-1 inline-block max-w-full"
            onPointerDown={(event) => {
              if (!canvas) return;
              const rect = event.currentTarget.getBoundingClientRect();
              setDrag({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height });
            }}
            onPointerMove={(event) => {
              if (!drag || !canvas) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              setCrop({ x: Math.min(drag.x, x), y: Math.min(drag.y, y), w: Math.abs(x - drag.x), h: Math.abs(y - drag.y) });
            }}
            onPointerUp={() => setDrag(null)}
          >
            {/* Ảnh vừa chỉnh hoặc ảnh đang gắn, xem trước đúng kích thước hiển thị cho học sinh. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shown} alt="" className="max-h-64 max-w-full rounded-xl border border-[#d0dcf0] bg-white object-contain" />
            {crop ? (
              <span
                className="absolute border-2 border-[#ff792f] bg-[#ff792f]/20"
                style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%` }}
              />
            ) : null}
          </div>
          {url && !canvas ? (
            <div className="mt-2 flex gap-2">
              <span className="text-sm text-[#5a6173]">Đổi ảnh bằng cách chọn file mới.</span>
              <button type="button" className="text-sm font-semibold text-rose-700" onClick={() => onChange(undefined)}>
                Xóa ảnh
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="mt-2 text-sm text-[#5a6173]">Chưa có ảnh.</p>
      )}
    </div>
  );
}

function fitCanvas(source: CanvasImageSource, width: number, height: number) {
  const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}
