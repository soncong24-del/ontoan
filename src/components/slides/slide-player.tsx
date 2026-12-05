"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { RichText } from "@/components/math/rich-text";
import type { Slide, SlideLesson } from "@/data/slides/catalog";

const PdfViewer = dynamic(() => import("@/components/media/pdf-viewer").then((mod) => mod.PdfViewer), { ssr: false });

export function SlidePlayer({ lesson }: { lesson: SlideLesson }) {
  const slides = lesson.slides;
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [dark, setDark] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const slide = slides[index];
  const fragments = useMemo(() => countFragments(slide), [slide]);
  const done = shown >= fragments;

  useEffect(() => {
    setShown(slide.kind === "cover" || slide.kind === "summary" ? fragments : 1);
    setPicked(null);
  }, [index, fragments, slide.kind]);

  function revealOrNext() {
    if (!started) {
      setStarted(true);
      return;
    }
    if (shown < fragments) setShown((value) => value + 1);
    else setIndex((value) => Math.min(slides.length - 1, value + 1));
  }

  function back() {
    if (shown > 1 && slide.kind !== "cover") setShown((value) => value - 1);
    else setIndex((value) => Math.max(0, value - 1));
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        revealOrNext();
      }
      if (event.key === "ArrowLeft") back();
      if (event.key === "f" || event.key === "F") toggleFullscreen();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function toggleFullscreen() {
    if (!document.fullscreenElement) void rootRef.current?.requestFullscreen();
    else void document.exitFullscreen();
  }

  const stage = dark ? "bg-[#10233f] text-white" : "bg-white text-[#1e2f41]";
  const muted = dark ? "text-[#d7e6f5]" : "text-[#5a6173]";

  return (
    <div
      ref={rootRef}
      className={`overflow-hidden rounded-3xl border border-[#d0dcf0] ${stage}`}
      onPointerDown={(event) => {
        touchX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (touchX.current == null) return;
        const delta = event.clientX - touchX.current;
        if (delta < -50) revealOrNext();
        if (delta > 50) back();
        touchX.current = null;
      }}
    >
      <div className="h-1.5 bg-[#d7e6f5]">
        <div className="h-full bg-[#ff792f]" style={{ width: `${((index + (done ? 1 : shown / fragments)) / slides.length) * 100}%` }} />
      </div>
      <div className="flex gap-2 overflow-x-auto px-3 py-2 text-sm">
        {slides.map((item, itemIndex) => (
          <button
            key={item.title + itemIndex}
            type="button"
            className={`shrink-0 rounded-full px-3 py-1 ${itemIndex === index ? "bg-[#ff792f] text-white" : dark ? "bg-white/10" : "bg-[#e7f3fb] text-[#153565]"}`}
            onClick={() => {
              setStarted(true);
              setIndex(itemIndex);
            }}
          >
            {itemIndex + 1}. {shortTitle(item)}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pb-2 text-sm">
        <p className={`font-semibold ${dark ? "text-white" : "text-[#153565]"}`}>
          {index + 1}/{slides.length}
        </p>
        <div className="flex gap-2">
          <button type="button" className={`rounded-full border px-3 py-1 font-semibold ${dark ? "border-white/30" : "border-[#d0dcf0] text-[#153565]"}`} onClick={() => setTocOpen((value) => !value)}>
            Mục lục
          </button>
          <button type="button" className={`rounded-full border px-3 py-1 font-semibold ${dark ? "border-white/30" : "border-[#d0dcf0] text-[#153565]"}`} onClick={() => setDark((value) => !value)}>
            {dark ? "Nền sáng" : "Nền tối"}
          </button>
          <button type="button" className={`rounded-full border px-3 py-1 font-semibold ${dark ? "border-white/30" : "border-[#d0dcf0] text-[#153565]"}`} onClick={toggleFullscreen}>
            Toàn màn hình
          </button>
        </div>
      </div>
      {tocOpen ? (
        <ul className={`mx-4 mb-2 rounded-2xl p-3 text-sm ${dark ? "bg-white/10" : "bg-[#f4f8fb]"}`}>
          {slides.map((item, itemIndex) => (
            <li key={item.title}>
              <button type="button" className="block py-1 text-left" onClick={() => { setStarted(true); setIndex(itemIndex); setTocOpen(false); }}>
                {itemIndex + 1}. {item.title}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="min-h-[320px] px-4 pb-4 sm:px-8">
        {!started ? (
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">Bài giảng</p>
            <h2 className="mt-1 text-2xl font-bold">{lesson.title}</h2>
            <p className={`mt-2 ${muted}`}>{lesson.summary}</p>
            <button type="button" className="mt-4 rounded-full bg-[#ff792f] px-4 py-2 text-sm font-semibold text-white" onClick={() => setStarted(true)}>
              Bắt đầu học
            </button>
          </div>
        ) : (
          <>
            <SlideBody slide={slide} shown={shown} picked={picked} onPick={setPicked} />
            <SlideMedia slide={slide} />
          </>
        )}
        {lesson.pdfUrl ? <PdfViewer url={lesson.pdfUrl} title={lesson.title} /> : null}
      </div>
      <div className={`flex items-center justify-between gap-3 border-t px-4 py-3 ${dark ? "border-white/10" : "border-[#e7f3fb]"}`}>
        <button type="button" className={`rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-40 ${dark ? "bg-white/10" : "bg-[#e7f3fb] text-[#153565]"}`} disabled={index === 0 && shown <= 1} onClick={back}>
          Trước
        </button>
        <p className={`hidden text-xs sm:block ${muted}`}>Mũi tên phải hoặc vuốt để hiện ý tiếp, rồi sang slide. F để chiếu.</p>
        <button type="button" className="rounded-full bg-[#153565] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" disabled={index === slides.length - 1 && done} onClick={revealOrNext}>
          {done ? "Tiếp" : "Hiện tiếp"}
        </button>
      </div>
    </div>
  );
}

function SlideMedia({ slide }: { slide: Slide }) {
  return (
    <>
      {slide.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={slide.imageUrl} alt="" className="mt-4 max-h-80 w-full rounded-2xl border border-[#d0dcf0] bg-white object-contain" />
      ) : null}
      {slide.pdfUrl ? <PdfViewer url={slide.pdfUrl} title={slide.title} /> : null}
    </>
  );
}

function countFragments(slide: Slide) {
  if (slide.kind === "theory" || slide.kind === "summary") return slide.points.length;
  if (slide.kind === "example") return slide.steps.length;
  if (slide.kind === "check") return 1;
  return 1;
}

function shortTitle(slide: Slide) {
  if (slide.kind === "cover") return "Mở đầu";
  if (slide.kind === "theory") return "Lý thuyết";
  if (slide.kind === "example") return "Ví dụ";
  if (slide.kind === "check") return "Hỏi nhanh";
  return "Chốt";
}

function SlideBody({
  slide,
  shown,
  picked,
  onPick,
}: {
  slide: Slide;
  shown: number;
  picked: string | null;
  onPick: (id: string) => void;
}) {
  if (slide.kind === "cover") {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">Mở đầu</p>
        <h2 className="mt-1 text-2xl font-bold">{slide.title}</h2>
        <p className="mt-4 text-lg leading-8">
          <RichText text={slide.text} />
        </p>
      </div>
    );
  }
  if (slide.kind === "theory" || slide.kind === "summary") {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">{slide.kind === "theory" ? "Lý thuyết" : "Tóm tắt"}</p>
        <h2 className="mt-1 text-2xl font-bold">{slide.title}</h2>
        <ul className="mt-4 space-y-3 text-lg leading-8">
          {slide.points.slice(0, shown).map((point) => (
            <li key={point}>
              <RichText text={point} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (slide.kind === "example") {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-[#1482c0]">Ví dụ</p>
        <h2 className="mt-1 text-2xl font-bold">{slide.title}</h2>
        <div className="mt-3 text-lg leading-8">
          <RichText text={slide.prompt} />
        </div>
        <ol className="mt-4 space-y-2">
          {slide.steps.slice(0, shown).map((step, stepIndex) => (
            <li key={step} className="rounded-2xl bg-[#e7f3fb] px-3 py-2 text-[#153565]">
              <span className="font-bold">{stepIndex + 1}. </span>
              <RichText text={step} />
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">Câu hỏi nhanh</p>
      <h2 className="mt-1 text-2xl font-bold">{slide.title}</h2>
      <div className="mt-3 text-lg">
        <RichText text={slide.prompt} />
      </div>
      <div className="mt-4 grid gap-2">
        {slide.choices.map((choice) => {
          const state = picked == null ? "" : choice.id === slide.correctId ? "border-emerald-600 bg-emerald-50 text-[#153565]" : choice.id === picked ? "border-red-500 bg-red-50 text-[#153565]" : "text-[#153565]";
          return (
            <button key={choice.id} type="button" className={`rounded-2xl border border-[#d0dcf0] bg-white px-3 py-2 text-left text-[#153565] ${state}`} onClick={() => onPick(choice.id)}>
              <RichText text={choice.text} />
            </button>
          );
        })}
      </div>
      {picked ? (
        <p className="mt-3 text-sm">
          <RichText text={slide.feedback} />
        </p>
      ) : null}
    </div>
  );
}
