"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { RESEARCH_MONOGRAPHS } from "@/data/aether";

const FELLOWSHIP_TRACKS = [
  "Mechanistic Interpretability",
  "Photonic Compute",
  "Symplectic World Models",
  "Formal Alignment",
];

export function MonographsAndFellowshipSection() {
  const [track, setTrack] = useState(FELLOWSHIP_TRACKS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [statement, setStatement] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dossierId, setDossierId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Please enter your researcher name.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMsg("Please enter a valid academic or laboratory email.");
      return;
    }
    setDossierId(`AET-${1000 + ((name.length * 91 + track.length * 17) % 8999)}`);
  };

  return (
    <section
      id="monographs"
      className="scroll-mt-20 border-t border-ink/10 bg-alabaster-soft px-5 py-24 text-ink sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Recent Technical Monographs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-cobalt">
                  Chapter 04 · Research Monographs
                </div>
                <h2 className="mt-2 font-display text-3xl font-light sm:text-5xl">
                  Selected technical papers.
                </h2>
              </div>

              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cobalt hover:underline"
              >
                <span>All Monographs</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {RESEARCH_MONOGRAPHS.map((paper) => (
                <Link
                  key={paper.id}
                  href={`/research?paper=${paper.id}`}
                  className="quartz-surface group block rounded-2xl p-6 transition-all hover:border-cobalt/50"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                    <span>
                      {paper.code} · {paper.category}
                    </span>
                    <span className="text-graphite">{paper.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-ink group-hover:text-cobalt">
                    {paper.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-graphite">
                    {paper.abstract}
                  </p>
                  <div className="mt-3 rounded-lg bg-alabaster-soft px-3 py-1.5 font-mono text-[11px] text-ink">
                    {paper.equation}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Visiting Researcher Fellowship Form */}
          <div className="lg:col-span-5">
            <div className="quartz-surface rounded-3xl p-6 sm:p-8">
              {dossierId ? (
                <div className="py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-cobalt">
                    Fellowship Inquiry Logged
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                    Dossier {dossierId}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">
                    Thank you, <span className="font-medium text-ink">{name}</span>.
                    Your visiting research interest in{" "}
                    <span className="font-medium text-cobalt">{track}</span> has
                    been recorded for this portfolio concept demonstration.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDossierId(null)}
                    className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink hover:border-cobalt hover:text-cobalt"
                  >
                    Submit Another Track
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-ink/10 pb-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
                      Chapter 05 · Open Science Fellowship
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                      Collaborate with the Lab
                    </h3>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                      Research Track
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {FELLOWSHIP_TRACKS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTrack(t)}
                          className={`rounded-lg border px-3 py-2 text-left font-mono text-[10px] transition-colors ${
                            track === t
                              ? "border-cobalt bg-cobalt-soft font-medium text-cobalt"
                              : "border-ink/10 bg-white/75 text-graphite hover:border-ink/30"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="aether-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-graphite"
                    >
                      Researcher Name
                    </label>
                    <input
                      id="aether-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Clara Lindqvist"
                      className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white/90 px-4 py-3 text-sm text-ink placeholder:text-graphite/50 focus:border-cobalt focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="aether-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-graphite"
                    >
                      Academic / Lab Email
                    </label>
                    <input
                      id="aether-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@eth-research.example"
                      className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white/90 px-4 py-3 text-sm text-ink placeholder:text-graphite/50 focus:border-cobalt focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="aether-statement"
                      className="block font-mono text-[10px] uppercase tracking-[0.2em] text-graphite"
                    >
                      Research Hypothesis (Optional)
                    </label>
                    <textarea
                      id="aether-statement"
                      rows={3}
                      value={statement}
                      onChange={(e) => setStatement(e.target.value)}
                      placeholder="Investigating Riemannian curvature constraints in sparse autoencoders..."
                      className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white/90 px-4 py-3 text-sm text-ink placeholder:text-graphite/50 focus:border-cobalt focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-cobalt px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-ink"
                  >
                    Transmit Fellowship Dossier
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
