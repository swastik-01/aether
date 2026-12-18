"use client";

import { useState } from "react";
import Image from "next/image";
import { SCALING_SERIES } from "@/data/aether";

export function ScalingChartsSection() {
  const [selectedIdx, setSelectedIdx] = useState(3);
  const activeDatum = SCALING_SERIES[selectedIdx];

  return (
    <section
      id="scaling"
      className="lab-dots scroll-mt-20 bg-alabaster px-5 py-24 text-ink sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Interactive Scaling Curve SVG */}
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-cobalt">
              Chapter 03 · Empirical Scaling Laws (Illustrative Concept Series)
            </div>
            <h2 className="mt-3 font-display text-3xl font-light leading-tight tracking-tight sm:text-5xl">
              Predictable intelligence
              <span className="block font-medium text-cobalt">
                per unit of optical compute.
              </span>
            </h2>

            <div className="quartz-surface mt-8 rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                  Click Model Node to Inspect Concept Metrics
                </div>
                <div className="font-mono text-xs font-medium text-cobalt">
                  {activeDatum.model} · {activeDatum.computeLabel}
                </div>
              </div>

              {/* Clean Interactive SVG Line Curve */}
              {(() => {
                const pts = SCALING_SERIES.map((item, idx) => ({
                  ...item,
                  idx,
                  cx: 80 + idx * 146,
                  cy: 55 + (9.4 - item.perplexity) * 20,
                }));
                const pathD = pts
                  .map((p, i) =>
                    i === 0
                      ? `M ${p.cx} ${p.cy}`
                      : `C ${(pts[i - 1].cx + p.cx) / 2} ${pts[i - 1].cy}, ${(pts[i - 1].cx + p.cx) / 2} ${p.cy}, ${p.cx} ${p.cy}`
                  )
                  .join(" ");

                return (
                  <svg
                    viewBox="0 0 600 240"
                    className="mt-6 w-full"
                    aria-label="Compute vs Perplexity Scaling Law Chart"
                  >
                    {[40, 100, 160, 210].map((y) => (
                      <line
                        key={y}
                        x1="40"
                        y1={y}
                        x2="570"
                        y2={y}
                        stroke="#0E1525"
                        strokeOpacity="0.08"
                      />
                    ))}

                    <path
                      d={pathD}
                      fill="none"
                      stroke="#1D63FF"
                      strokeWidth="2.5"
                    />

                    {pts.map((item) => {
                      const selected = item.idx === selectedIdx;
                      return (
                        <g
                          key={item.model}
                          onClick={() => setSelectedIdx(item.idx)}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={item.cx}
                            cy={item.cy}
                            r={selected ? 11 : 7}
                            fill={selected ? "#1D63FF" : "#FFFFFF"}
                            stroke="#1D63FF"
                            strokeWidth={2.5}
                          />
                          <text
                            x={item.cx}
                            y={228}
                            textAnchor="middle"
                            fontSize="11"
                            fontFamily="monospace"
                            fill={selected ? "#1D63FF" : "#4E5D78"}
                          >
                            {item.model}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                );
              })()}

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-ink/10 pt-5 font-mono">
                <div>
                  <span className="block text-[10px] uppercase text-graphite">
                    Validation Perplexity
                  </span>
                  <span className="mt-1 block text-xl font-semibold text-ink">
                    {activeDatum.perplexity}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-graphite">
                    Optical Efficiency
                  </span>
                  <span className="mt-1 block text-xl font-semibold text-cobalt">
                    {activeDatum.tokenEfficiencyPct}%
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase text-graphite">
                    Mean Latency
                  </span>
                  <span className="mt-1 block text-xl font-semibold text-ink">
                    {activeDatum.latencyMs} ms
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bespoke Photonic & Optical Visual Plates */}
          <div className="space-y-6 lg:col-span-5">
            <div className="quartz-surface overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/aether-photonic-wafer.jpg"
                  alt="Translucent silicon photonic neural waveguide wafer refracting cobalt laser light"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 pb-2 pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                  Fig 01 · Photonic Tensor Substrate
                </div>
                <p className="mt-1 text-xs text-graphite">
                  Passive optical Mach-Zehnder waveguide rings execute linear
                  attention projections at the speed of light.
                </p>
              </div>
            </div>

            <div className="quartz-surface overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/aether-optics-caustic.jpg"
                  alt="Frosted quartz optical prisms casting electric blue caustics on warm alabaster paper"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 pb-2 pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                  Fig 02 · Translucent Refraction Study
                </div>
                <p className="mt-1 text-xs text-graphite">
                  Multi-wavelength coherent routing minimizes thermal loss
                  across dense reasoning layers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
