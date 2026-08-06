"use client";

import { useState } from "react";

const IMAGES_PER_PAGE = 9;

type Props = {
  images: string[];
  printRef: React.RefObject<HTMLDivElement | null>;
};

export default function GridTab({ images, printRef }: Props) {
  const totalPages = Math.ceil(images.length / IMAGES_PER_PAGE) || 1;
  const [currentPage, setCurrentPage] = useState(0);

  const handlePrint = () => {
    const prevTitle = document.title;
    document.title = " "; /* blank so print/PDF doesn't show "Image Grid Dashboard" in header */
    const restoreTitle = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };
    window.addEventListener("afterprint", restoreTitle);
    window.print();
  };

  if (images.length === 0) {
    return (
      <div
        ref={printRef}
        className="mx-auto max-w-6xl rounded-xl border border-zinc-200 bg-white p-12 text-center print:border-0 print:shadow-none"
      >
        <p className="text-zinc-500">
          No images yet. Go to the <strong>Upload & View</strong> tab to add images.
        </p>
      </div>
    );
  }

  const canPrev = currentPage > 0;
  const canNext = currentPage < totalPages - 1;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="text-zinc-600">
          {images.length} image{images.length !== 1 ? "s" : ""} →{" "}
          {totalPages} A4 page{totalPages !== 1 ? "s" : ""} (9 per page)
        </p>
        <div className="flex flex-col items-end gap-1">
          <button
            type="button"
            onClick={handlePrint}
            className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Print / Save as PDF
          </button>
          <p className="text-xs text-zinc-500">
            In the print window: open <strong>More settings</strong> → turn off <strong>Headers and footers</strong> to hide URL, date and page numbers.
          </p>
        </div>
      </div>

      <div
        ref={printRef}
        id="a4-grid-print-area"
        className="flex flex-col gap-6 print:gap-0"
      >
        {Array.from({ length: totalPages }).map((_, pageIndex) => {
          const start = pageIndex * IMAGES_PER_PAGE;
          const pageImages = images.slice(start, start + IMAGES_PER_PAGE);
          const isVisible = pageIndex === currentPage;
          return (
            <div
              key={pageIndex}
              className={`a4-page grid w-full max-w-[210mm] grid-cols-3 grid-rows-3 gap-2 self-center rounded-lg border border-zinc-200 bg-white p-3 shadow print:max-w-[210mm] print:break-after-page print:rounded-none print:border-0 print:shadow-none print:gap-1 print:p-2 ${!isVisible ? "a4-page-offscreen" : ""}`}
              style={{ aspectRatio: "210 / 297", minHeight: "0" }}
            >
              {Array.from({ length: IMAGES_PER_PAGE }).map((_, cellIndex) => (
                <div
                  key={cellIndex}
                  className="a4-cell relative min-h-0 min-w-0 overflow-hidden  print:rounded-sm"
                >
                  {pageImages[cellIndex] ? (
                    <img
                      src={pageImages[cellIndex]}
                      alt={`Page ${pageIndex + 1}, image ${cellIndex + 1}`}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  ) : (
                    <div className="absolute inset-0" />
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-center print:hidden">
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={!canPrev}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-zinc-700 disabled:pointer-events-none disabled:opacity-40 hover:bg-zinc-100"
          >
            Prev
          </button>
          <span className="px-3 py-1.5 text-sm text-zinc-600">
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={!canNext}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-zinc-700 disabled:pointer-events-none disabled:opacity-40 hover:bg-zinc-100"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
