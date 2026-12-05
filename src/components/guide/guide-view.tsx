"use client";

import dynamic from "next/dynamic";
import { RichText } from "@/components/math/rich-text";
import type { StudyGuide } from "@/data/guides/toan9-hk1";

const PdfViewer = dynamic(() => import("@/components/media/pdf-viewer").then((mod) => mod.PdfViewer), { ssr: false });

export function GuideView({ guide }: { guide: StudyGuide }) {
  return (
    <article className="guide-print space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#5a6173]">{guide.blocks.length} mục, gồm kiến thức và bài tập.</p>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-[#153565] px-4 py-2 text-sm font-semibold text-white"
        >
          In đề cương
        </button>
      </div>
      {guide.pdfUrl ? <PdfViewer url={guide.pdfUrl} title={guide.title} /> : null}
      {guide.blocks.map((block) => (
        <section key={block.id} className="rounded-3xl border border-[#d0dcf0] bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-lg font-bold text-[#153565]">{block.heading}</h2>
          <div className="mt-2 whitespace-pre-wrap text-[16px] leading-7 text-[#1e2f41]">
            <RichText text={block.body} />
          </div>
          {(block.images?.length ? block.images : block.figure ? [block.figure] : []).map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="mt-3 max-h-64 w-full max-w-md rounded-xl border border-[#d0dcf0] bg-white object-contain" />
          ))}
          {block.pdfUrl ? <PdfViewer url={block.pdfUrl} title={block.heading} /> : null}
          {block.flag ? <p className="mt-2 text-sm text-amber-800">{block.flag}</p> : null}
          {block.solution ? (
            <details className="mt-3 rounded-2xl bg-[#f4f8fb] p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#1482c0]">Hướng dẫn giải / Đáp số</summary>
              <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#153565]">
                <RichText text={block.solution} />
                {block.answer ? (
                  <p className="mt-2 font-semibold">
                    Đáp số: <RichText text={block.answer} />
                  </p>
                ) : null}
              </div>
            </details>
          ) : null}
        </section>
      ))}
    </article>
  );
}
