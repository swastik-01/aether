"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { RESEARCH_MONOGRAPHS } from "@/data/aether";
import type { ResearchMonograph } from "@/types/aether";

const CATEGORIES: Array<ResearchMonograph["category"] | "All"> = [
  "All",
  "Interpretability",
  "Photonic Compute",
  "World Models",
  "Alignment",
];

export function ResearchArchiveClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openPaper, setOpenPaper] = useState<ResearchMonograph | null>(null);

  const filtered =
    category === "All"
      ? RESEARCH_MONOGRAPHS
      : RESEARCH_MONOGRAPHS.filter((m) => m.category === category);

  return (
    <div className="lab-dots min-h-screen bg-alabaster px-5 pb-24 pt-28 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-ink/10 pb-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-cobalt">
            Publications · Technical Archive
          </div>
          <h1 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-6xl">
            Research <span className="font-medium text-cobalt">Monographs</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite sm:text-base">
            Illustrative scientific concept papers exploring sparse circuit
            verification, coherent optical matrix multiplication, and Hamiltonian
            world models.
          </p>

          <div
            role="group"
            aria-label="Filter monographs by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  category === cat
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-ink/15 bg-white/80 text-graphite hover:border-cobalt/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((paper) => (
            <button
              key={paper.id}
              type="button"
              onClick={() => setOpenPaper(paper)}
              className="quartz-surface flex flex-col justify-between rounded-3xl p-7 text-left transition-all hover:border-cobalt/60"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                  <span>
                    {paper.code} · {paper.category}
                  </span>
                  <span className="text-graphite">{paper.date}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-medium leading-snug text-ink">
                  {paper.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  {paper.abstract}
                </p>
              </div>

              <div className="mt-6 w-full">
                <div className="rounded-xl bg-alabaster-soft px-4 py-2.5 font-mono text-xs text-ink">
                  {paper.equation}
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                  <span>{paper.authors}</span>
                  <span>Read Monograph →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Monograph Modal */}
      {openPaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openPaper.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-md"
        >
          <div className="w-full max-w-2xl rounded-3xl border border-ink/15 bg-alabaster p-7 shadow-2xl sm:p-9">
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
                  {openPaper.code} · {openPaper.category} · {openPaper.date}
                </div>
                <h2 className="mt-2 font-display text-2xl font-medium text-ink">
                  {openPaper.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpenPaper(null)}
                aria-label="Close monograph"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-cobalt hover:text-cobalt"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-graphite">
              <p>{openPaper.abstract}</p>
              <div className="rounded-xl border border-ink/10 bg-white p-4 font-mono text-xs text-ink">
                {openPaper.equation}
              </div>
              <div className="rounded-xl border border-cobalt/25 bg-cobalt-soft/50 p-4 text-xs text-ink">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                  Key Concept Result
                </span>
                <p className="mt-1">{openPaper.keyFinding}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
