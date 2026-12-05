"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageField } from "@/components/admin/image-field";
import { PdfField } from "@/components/admin/pdf-field";
import { useDraftGuard, useLocalDraft } from "@/components/admin/use-draft";
import { RichText } from "@/components/math/rich-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { GuideBlock, StudyGuide } from "@/data/guides/toan9-hk1";

export function GuideEditor({ initial, isNew, initialPublished = true }: { initial: StudyGuide; isNew: boolean; initialPublished?: boolean }) {
  const router = useRouter();
  const [guide, setGuide] = useState(normalize(initial));
  const [published, setPublished] = useState(initialPublished);
  const [saved, setSaved] = useState(() => JSON.stringify({ guide: normalize(initial), published: initialPublished }));
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const dirty = JSON.stringify({ guide, published }) !== saved;
  useDraftGuard(dirty);
  const { draft, clearDraft } = useLocalDraft(`ontoan-draft-guide:${initial.slug || "moi"}`, { guide, published }, dirty);

  function updateBlock(index: number, next: GuideBlock) {
    setGuide((current) => ({ ...current, blocks: current.blocks.map((block, blockIndex) => (blockIndex === index ? next : block)) }));
  }

  function move(index: number, direction: -1 | 1) {
    setGuide((current) => {
      const blocks = current.blocks.slice();
      const target = index + direction;
      if (target < 0 || target >= blocks.length) return current;
      const [item] = blocks.splice(index, 1);
      blocks.splice(target, 0, item);
      return { ...current, blocks };
    });
  }

  async function save() {
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch(isNew ? "/api/admin/de-cuong" : `/api/admin/de-cuong/${guide.slug}`, {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guide, published }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error ?? "Không lưu được.");
      return;
    }
    setSaved(JSON.stringify({ guide, published }));
    clearDraft();
    setMessage("Đã lưu. Học sinh thấy đề cương ngay nếu đang bật hiện.");
    if (isNew) router.replace(`/admin/de-cuong/${guide.slug}`);
    router.refresh();
  }

  async function remove() {
    if (!confirm("Xóa đề cương này? Học sinh sẽ không thấy nữa.")) return;
    await fetch(`/api/admin/de-cuong/${guide.slug}`, { method: "DELETE" });
    clearDraft();
    router.push("/admin/de-cuong");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/de-cuong" className="text-sm font-semibold text-[#1482c0]">← Danh sách đề cương</Link>
      <h1 className="text-3xl font-bold text-[#153565]">{isNew ? "Thêm đề cương" : "Sửa đề cương"}</h1>
      {dirty ? <p className="text-sm font-semibold text-amber-800">Có thay đổi chưa bấm Lưu. Bản nháp được giữ trên máy này.</p> : null}
      {draft && !dirty ? (
        <button type="button" className="text-sm font-semibold text-[#1482c0]" onClick={() => { setGuide(draft.guide); setPublished(draft.published); }}>
          Khôi phục bản nháp trên máy này
        </button>
      ) : null}
      <div className="grid gap-4 rounded-3xl border border-[#d0dcf0] bg-white p-4 md:grid-cols-2">
        <Field label="Tên đề cương"><Input value={guide.title} onChange={(event) => setGuide({ ...guide, title: event.target.value })} /></Field>
        <Field label="Mã (đường dẫn)">
          <Input value={guide.slug} disabled={!isNew} onChange={(event) => setGuide({ ...guide, slug: event.target.value.trim().toLowerCase() })} />
        </Field>
        <Field label="Khối">
          <select className="h-10 rounded-lg border px-3" value={guide.grade} onChange={(event) => setGuide({ ...guide, grade: event.target.value as StudyGuide["grade"] })}>
            {["9", "10", "11", "12"].map((grade) => <option key={grade} value={grade}>Lớp {grade}</option>)}
          </select>
        </Field>
        <Field label="Trường"><Input value={guide.school} onChange={(event) => setGuide({ ...guide, school: event.target.value })} /></Field>
        <Field label="Năm học"><Input value={guide.year} onChange={(event) => setGuide({ ...guide, year: event.target.value })} /></Field>
        <Field label="Mô tả" className="md:col-span-2"><Textarea value={guide.summary} onChange={(event) => setGuide({ ...guide, summary: event.target.value })} /></Field>
        <label className="flex items-center gap-2 text-sm font-semibold text-[#153565]">
          <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
          Hiện đề cương cho học sinh
        </label>
      </div>
      <PdfField label="PDF của cả đề cương" url={guide.pdfUrl} onChange={(pdfUrl) => setGuide({ ...guide, pdfUrl })} onError={setError} />
      {guide.blocks.map((block, index) => (
        <article key={block.id} className="space-y-3 rounded-3xl border border-[#d0dcf0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-[#153565]">Mục {index + 1}</h2>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => move(index, -1)}>Lên</Button>
              <Button variant="outline" onClick={() => move(index, 1)}>Xuống</Button>
              <Button variant="outline" onClick={() => { if (confirm("Xóa mục này?")) setGuide({ ...guide, blocks: guide.blocks.filter((_, i) => i !== index) }); }}>Xóa</Button>
            </div>
          </div>
          <Field label="Tiêu đề mục"><Input value={block.heading} onChange={(event) => updateBlock(index, { ...block, heading: event.target.value })} /></Field>
          <TextBlock label="Đề bài" value={block.body} onChange={(body) => updateBlock(index, { ...block, body })} />
          <TextBlock label="Lời giải" value={block.solution ?? ""} onChange={(solution) => updateBlock(index, { ...block, solution })} />
          <TextBlock label="Đáp án" value={block.answer ?? ""} onChange={(answer) => updateBlock(index, { ...block, answer })} />
          <ImageList block={block} onChange={(next) => updateBlock(index, next)} onError={setError} />
          <PdfField label="PDF của mục này" url={block.pdfUrl} onChange={(pdfUrl) => updateBlock(index, { ...block, pdfUrl })} onError={setError} />
        </article>
      ))}
      <Button variant="outline" onClick={() => setGuide({ ...guide, blocks: [...guide.blocks, { id: `muc-${Date.now()}`, heading: "Mục mới", body: "", images: [] }] })}>Thêm mục</Button>
      {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}
      {message ? <p className="text-sm font-medium text-emerald-700">{message}</p> : null}
      <div className="flex gap-3">
        <Button disabled={pending} className="bg-[#ff792f] text-white hover:bg-[#e56a24]" onClick={() => void save()}>{pending ? "Đang lưu…" : "Lưu đề cương"}</Button>
        {!isNew ? <Button variant="outline" onClick={() => void remove()}>Xóa đề cương</Button> : null}
      </div>
    </div>
  );
}

function ImageList({ block, onChange, onError }: { block: GuideBlock; onChange: (block: GuideBlock) => void; onError: (message: string) => void }) {
  const images = block.images ?? (block.figure ? [block.figure] : []);
  function setImages(next: string[]) {
    onChange({ ...block, images: next, figure: next[0] });
  }
  return (
    <div className="space-y-3">
      {images.map((url, index) => (
        <ImageField key={`${url}-${index}`} url={url} onError={onError} onChange={(next) => {
          if (!next) setImages(images.filter((_, imageIndex) => imageIndex !== index));
          else setImages(images.map((item, imageIndex) => (imageIndex === index ? next : item)));
        }} />
      ))}
      <ImageField url={undefined} onError={onError} onChange={(next) => { if (next) setImages([...images, next]); }} />
    </div>
  );
}

function normalize(guide: StudyGuide): StudyGuide {
  return {
    ...guide,
    blocks: guide.blocks.map((block) => ({ ...block, images: block.images ?? (block.figure ? [block.figure] : []) })),
  };
}

function TextBlock({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <Field label={`${label} (gõ $công thức$)`}>
      <Textarea value={value} onChange={(event) => onChange(event.target.value)} />
      {value.trim() ? <div className="mt-2 rounded-xl bg-[#f4f8fb] px-3 py-2 text-sm"><RichText text={value} /></div> : null}
    </Field>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return <label className={className}><Label className="mb-1">{label}</Label>{children}</label>;
}
