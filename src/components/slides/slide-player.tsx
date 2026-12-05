"use client";

import { useEffect, useRef, useState } from "react";
import { RichText } from "@/components/math/rich-text";
import type { Slide, SlideLesson } from "@/data/slides/catalog";

export function SlidePlayer({ lesson }: { lesson: SlideLesson }) {
  const slides = lesson.slides;
  const [index, setIndex] = useState(0);
  const [shownSteps, setShownSteps] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const slide = slides[index];

  useEffect(() => {
    setShownSteps(1);
    setPicked(null);
  }, [index]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") setIndex((value) => Math.min(slides.length - 1, value + 1));
      if (event.key === "ArrowLeft") setIndex((value) => Math.max(0, value - 1));
      if (event.key === "f" || event.key === "F") {
        if (!document.fullscreenElement) void rootRef.current?.requestFullscreen();
        else void document.exitFullscreen();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  function go(next: number) {
    setIndex(Math.max(0, Math.min(slides.length - 1, next)));
  }

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-3xl border border-[#d0dcf0] bg-white"
      onPointerDown={(event) => {
        touchX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (touchX.current == null) return;
        const delta = event.clientX - touchX.current;
        if (delta < -50) go(index + 1);
        if (delta > 50) go(index - 1);
        touchX.current = null;
      }}
    >
      <div className="h-1.5 bg-[#e7f3fb]">
        <div className="h-full bg-[#ff792f]" style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
        <p className="font-semibold text-[#153565]">
          {index + 1}/{slides.length}
        </p>
        <button
          type="button"
          className="rounded-full border border-[#d0dcf0] px-3 py-1 font-semibold text-[#153565]"
          onClick={() => {
            if (!document.fullscreenElement) void rootRef.current?.requestFullscreen();
            else void document.exitFullscreen();
          }}
        >
          Toàn màn hình
        </button>
      </div>
      <div className="min-h-[320px] px-4 pb-4 sm:px-8">
        <SlideBody slide={slide} shownSteps={shownSteps} picked={picked} onPick={setPicked} onReveal={() => setShownSteps((value) => value + 1)} />
        {lesson.youtubeId ? (
          <iframe
            className="mt-4 aspect-video w-full rounded-2xl"
            src={`https://www.youtube.com/embed/${lesson.youtubeId}`}
            title="Video bài giảng"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-[#e7f3fb] px-4 py-3">
        <button type="button" className="rounded-full bg-[#e7f3fb] px-4 py-2 text-sm font-semibold text-[#153565] disabled:opacity-40" disabled={index === 0} onClick={() => go(index - 1)}>
          Trước
        </button>
        <p className="hidden text-xs text-[#5a6173] sm:block">Phím ← → để chuyển slide, F để chiếu máy chiếu.</p>
        <button type="button" className="rounded-full bg-[#153565] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" disabled={index === slides.length - 1} onClick={() => go(index + 1)}>
          Tiếp
        </button>
      </div>
    </div>
  );
}

function SlideBody({
  slide,
  shownSteps,
  picked,
  onPick,
  onReveal,
}: {
  slide: Slide;
  shownSteps: number;
  picked: string | null;
  onPick: (id: string) => void;
  onReveal: () => void;
}) {
  if (slide.kind === "cover" || slide.kind === "theory" || slide.kind === "summary") {
    const points = slide.kind === "cover" ? [slide.text] : slide.points;
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">{label(slide.kind)}</p>
        <h2 className="mt-1 text-2xl font-bold text-[#153565]">{slide.kind === "cover" ? slide.title : slide.title}</h2>
        <ul className="mt-4 space-y-3 text-lg leading-8 text-[#1e2f41]">
          {points.map((point) => (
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
        <h2 className="mt-1 text-2xl font-bold text-[#153565]">{slide.title}</h2>
        <div className="mt-3 text-lg leading-8">
          <RichText text={slide.prompt} />
        </div>
        <ol className="mt-4 space-y-2">
          {slide.steps.slice(0, shownSteps).map((step, stepIndex) => (
            <li key={step} className="rounded-2xl bg-[#f4f8fb] px-3 py-2 text-[#153565]">
              <span className="font-bold">{stepIndex + 1}. </span>
              <RichText text={step} />
            </li>
          ))}
        </ol>
        {shownSteps < slide.steps.length ? (
          <button type="button" className="mt-4 rounded-full bg-[#ff792f] px-4 py-2 text-sm font-semibold text-white" onClick={onReveal}>
            Hiện bước tiếp
          </button>
        ) : null}
      </div>
    );
  }
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-[#ff792f]">Câu hỏi nhanh</p>
      <h2 className="mt-1 text-2xl font-bold text-[#153565]">{slide.title}</h2>
      <div className="mt-3 text-lg">
        <RichText text={slide.prompt} />
      </div>
      <div className="mt-4 grid gap-2">
        {slide.choices.map((choice) => {
          const state = picked == null ? "" : choice.id === slide.correctId ? "border-emerald-600 bg-emerald-50" : choice.id === picked ? "border-red-500 bg-red-50" : "";
          return (
            <button key={choice.id} type="button" className={`rounded-2xl border border-[#d0dcf0] px-3 py-2 text-left ${state}`} onClick={() => onPick(choice.id)}>
              <RichText text={choice.text} />
            </button>
          );
        })}
      </div>
      {picked ? (
        <p className="mt-3 text-sm text-[#153565]">
          <RichText text={slide.feedback} />
        </p>
      ) : null}
    </div>
  );
}

function label(kind: Slide["kind"]) {
  if (kind === "cover") return "Mở đầu";
  if (kind === "theory") return "Lý thuyết";
  return "Tóm tắt";
}
