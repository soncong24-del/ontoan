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
import type { Slide, SlideLesson } from "@/data/slides/catalog";

const KINDS = [
  { id: "cover", label: "Mở đầu" },
  { id: "theory", label: "Lý thuyết" },
  { id: "example", label: "Ví dụ" },
  { id: "check", label: "Câu hỏi nhanh" },
  { id: "summary", label: "Tóm tắt" },
] as const;

export function SlideEditor({ initial, isNew, initialPublished = true }: { initial: SlideLesson; isNew: boolean; initialPublished?: boolean }) {
  const router = useRouter();
  const [lesson, setLesson] = useState(initial);
  const [published, setPublished] = useState(initialPublished);
  const [saved, setSaved] = useState(() => JSON.stringify({ lesson: initial, published: initialPublished }));
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const dirty = JSON.stringify({ lesson, published }) !== saved;
  useDraftGuard(dirty);
  const draftKey = `ontoan-draft-slide:${initial.slug || "moi"}`;
  const { draft, clearDraft } = useLocalDraft(draftKey, { lesson, published }, dirty);

  function updateSlide(index: number, next: Slide) {
    setLesson((current) => ({ ...current, slides: current.slides.map((slide, slideIndex) => (slideIndex === index ? next : slide)) }));
  }

  function move(index: number, direction: -1 | 1) {
    setLesson((current) => {
      const next = current.slides.slice();
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return { ...current, slides: next };
    });
  }

  async function save() {
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch(isNew ? "/api/admin/bai-giang" : `/api/admin/bai-giang/${lesson.slug}`, {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lesson, published }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error ?? "Không lưu được.");
      return;
    }
    setSaved(JSON.stringify({ lesson, published }));
    clearDraft();
    setMessage("Đã lưu. Học sinh thấy bài này ngay nếu đang bật hiện.");
    if (isNew) router.replace(`/admin/bai-giang/${lesson.slug}`);
    router.refresh();
  }

  async function remove() {
    if (!confirm("Xóa bài giảng này? Học sinh sẽ không thấy nữa.")) return;
    await fetch(`/api/admin/bai-giang/${lesson.slug}`, { method: "DELETE" });
    clearDraft();
    router.push("/admin/bai-giang");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/bai-giang" className="text-sm font-semibold text-[#1482c0]">← Danh sách bài giảng</Link>
      <h1 className="text-3xl font-bold text-[#153565]">{isNew ? "Thêm bài giảng" : "Sửa bài giảng"}</h1>
      {dirty ? <p className="text-sm font-semibold text-amber-800">Có thay đổi chưa bấm Lưu. Bản nháp được giữ trên máy này.</p> : null}
      {draft && !dirty ? (
        <button type="button" className="text-sm font-semibold text-[#1482c0]" onClick={() => { setLesson(draft.lesson); setPublished(draft.published); }}>
          Khôi phục bản nháp trên máy này
        </button>
      ) : null}
      <div className="grid gap-4 rounded-3xl border border-[#d0dcf0] bg-white p-4 md:grid-cols-2">
        <Field label="Tên bài"><Input value={lesson.title} onChange={(event) => setLesson({ ...lesson, title: event.target.value })} /></Field>
        <Field label="Mã bài (đường dẫn)">
          <Input value={lesson.slug} disabled={!isNew} onChange={(event) => setLesson({ ...lesson, slug: event.target.value.trim().toLowerCase() })} />
        </Field>
        <Field label="Khối">
          <select className="h-10 rounded-lg border px-3" value={lesson.grade} onChange={(event) => setLesson({ ...lesson, grade: event.target.value as SlideLesson["grade"] })}>
            {["9", "10", "11", "12"].map((grade) => <option key={grade} value={grade}>Lớp {grade}</option>)}
          </select>
        </Field>
        <Field label="Chuyên đề"><Input value={lesson.topic} onChange={(event) => setLesson({ ...lesson, topic: event.target.value })} /></Field>
        <Field label="Thứ tự (số nhỏ hiện trước)"><Input type="number" value={lesson.order ?? 0} onChange={(event) => setLesson({ ...lesson, order: Number(event.target.value) })} /></Field>
        <Field label="Mô tả ngắn" className="md:col-span-2"><Textarea value={lesson.summary} onChange={(event) => setLesson({ ...lesson, summary: event.target.value })} /></Field>
        <label className="flex items-center gap-2 text-sm font-semibold text-[#153565]">
          <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
          Hiện bài cho học sinh
        </label>
      </div>
      <PdfField label="PDF của cả bài" url={lesson.pdfUrl} onChange={(pdfUrl) => setLesson({ ...lesson, pdfUrl })} onError={setError} />
      {lesson.slides.map((slide, index) => (
        <article key={`${slide.kind}-${index}`} className="space-y-3 rounded-3xl border border-[#d0dcf0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-[#153565]">Slide {index + 1}</h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => move(index, -1)}>Lên</Button>
              <Button variant="outline" onClick={() => move(index, 1)}>Xuống</Button>
              <Button variant="outline" onClick={() => { if (confirm("Xóa slide này?")) setLesson({ ...lesson, slides: lesson.slides.filter((_, i) => i !== index) }); }}>Xóa</Button>
            </div>
          </div>
          <Field label="Loại slide">
            <select className="h-10 rounded-lg border px-3" value={slide.kind} onChange={(event) => updateSlide(index, changeKind(slide, event.target.value as Slide["kind"]))}>
              {KINDS.map((kind) => <option key={kind.id} value={kind.id}>{kind.label}</option>)}
            </select>
          </Field>
          <Field label="Tiêu đề">
            <Input value={slide.title} onChange={(event) => updateSlide(index, { ...slide, title: event.target.value })} />
            <Preview text={slide.title} />
          </Field>
          <SlideFields slide={slide} onChange={(next) => updateSlide(index, next)} />
          <ImageField url={slide.imageUrl} onChange={(imageUrl) => updateSlide(index, { ...slide, imageUrl })} onError={setError} />
          <PdfField label="PDF của slide này" url={slide.pdfUrl} onChange={(pdfUrl) => updateSlide(index, { ...slide, pdfUrl })} onError={setError} />
        </article>
      ))}
      <Button variant="outline" onClick={() => setLesson({ ...lesson, slides: [...lesson.slides, { kind: "theory", title: "Ý mới", points: [""] }] })}>Thêm slide</Button>
      {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}
      {message ? <p className="text-sm font-medium text-emerald-700">{message}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button disabled={pending} className="bg-[#ff792f] text-white hover:bg-[#e56a24]" onClick={() => void save()}>{pending ? "Đang lưu…" : "Lưu bài giảng"}</Button>
        {!isNew ? <Button variant="outline" onClick={() => void remove()}>Xóa bài</Button> : null}
      </div>
    </div>
  );
}

function SlideFields({ slide, onChange }: { slide: Slide; onChange: (slide: Slide) => void }) {
  if (slide.kind === "cover") {
    return <TextBlock label="Nội dung" value={slide.text} onChange={(text) => onChange({ ...slide, text })} />;
  }
  if (slide.kind === "theory" || slide.kind === "summary") {
    return <TextBlock label="Mỗi dòng là một ý" value={slide.points.join("\n")} onChange={(text) => onChange({ ...slide, points: text.split("\n") })} />;
  }
  if (slide.kind === "example") {
    return (
      <>
        <TextBlock label="Đề bài ví dụ" value={slide.prompt} onChange={(prompt) => onChange({ ...slide, prompt })} />
        <TextBlock label="Các bước giải, mỗi dòng một bước" value={slide.steps.join("\n")} onChange={(text) => onChange({ ...slide, steps: text.split("\n") })} />
      </>
    );
  }
  return (
    <>
      <TextBlock label="Câu hỏi" value={slide.prompt} onChange={(prompt) => onChange({ ...slide, prompt })} />
      {slide.choices.map((choice, choiceIndex) => (
        <label key={choice.id} className="flex items-start gap-2">
          <input type="radio" checked={slide.correctId === choice.id} onChange={() => onChange({ ...slide, correctId: choice.id })} />
          <span className="pt-2 font-bold">{choiceIndex + 1}.</span>
          <Textarea value={choice.text} onChange={(event) => onChange({ ...slide, choices: slide.choices.map((item) => item.id === choice.id ? { ...item, text: event.target.value } : item) })} />
        </label>
      ))}
      <TextBlock label="Nhận xét sau khi chọn" value={slide.feedback} onChange={(feedback) => onChange({ ...slide, feedback })} />
    </>
  );
}

function changeKind(slide: Slide, kind: Slide["kind"]): Slide {
  const media = { imageUrl: slide.imageUrl, pdfUrl: slide.pdfUrl, title: slide.title };
  if (kind === "cover") return { ...media, kind, text: "text" in slide ? slide.text : "" };
  if (kind === "theory" || kind === "summary") return { ...media, kind, points: "points" in slide ? slide.points : [""] };
  if (kind === "example") return { ...media, kind, prompt: "prompt" in slide ? slide.prompt : "", steps: "steps" in slide ? slide.steps : [""] };
  return { ...media, kind, prompt: "prompt" in slide ? slide.prompt : "", choices: [{ id: "a", text: "" }, { id: "b", text: "" }, { id: "c", text: "" }], correctId: "a", feedback: "" };
}

function TextBlock({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <Field label={`${label} (gõ $công thức$)`}>
      <Textarea value={value} onChange={(event) => onChange(event.target.value)} />
      <Preview text={value} />
    </Field>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return <label className={className}><Label className="mb-1">{label}</Label>{children}</label>;
}

function Preview({ text }: { text: string }) {
  if (!text.trim()) return null;
  return <div className="mt-2 rounded-xl bg-[#f4f8fb] px-3 py-2 text-sm"><RichText text={text} /></div>;
}
