"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Cpu, Layers, ShieldCheck } from "lucide-react";
import { CAPABILITY_DEMOS, EMBEDDING_POINTS } from "@/data/aether";

type TabId = "reasoning" | "embeddings" | "interpretability";

const INTERP_CIRCUITS = [
  { id: "c1", name: "Circuit #412 · Thermodynamic Conservation", sparsity: "0.02%", active: true },
  { id: "c2", name: "Circuit #889 · Optical Phase Boundary", sparsity: "0.04%", active: true },
  { id: "c3", name: "Circuit #104 · Syntactic Brace Balance", sparsity: "0.01%", active: false },
  { id: "c4", name: "Circuit #772 · Causal Counterfactual Guard", sparsity: "0.03%", active: true },
];

export function CapabilitySandboxSection() {
  const [activeTab, setActiveTab] = useState<TabId>("reasoning");
  const [demoIdx, setDemoIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedEmbId, setSelectedEmbId] = useState(EMBEDDING_POINTS[0].id);
  const [sparseEnabled, setSparseEnabled] = useState(true);

  const activeDemo = CAPABILITY_DEMOS[demoIdx];
  const selectedEmb =
    EMBEDDING_POINTS.find((e) => e.id === selectedEmbId) ?? EMBEDDING_POINTS[0];

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-y border-ink/10 bg-alabaster-soft px-5 py-24 text-ink sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-cobalt">
              Chapter 02 · Interactive Capability Demonstrations
            </div>
            <h2 className="mt-3 font-display text-3xl font-light leading-tight tracking-tight sm:text-5xl">
              Verifiable reasoning,
              <span className="block font-medium text-cobalt">
                inspected down to the circuit.
              </span>
            </h2>
          </div>

          {/* 3-Tab Capability Switcher */}
          <div
            role="tablist"
            aria-label="Capability Demonstration Modes"
            className="flex flex-wrap gap-2"
          >
            {[
              { id: "reasoning" as TabId, label: "Multimodal Reasoning", icon: Cpu },
              { id: "embeddings" as TabId, label: "Latent Vector Space", icon: Layers },
              { id: "interpretability" as TabId, label: "Mechanistic Probe", icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    selected
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-ink/15 bg-white/80 text-graphite hover:border-cobalt/50 hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Multimodal Reasoning Graph */}
        {activeTab === "reasoning" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
                Select Scientific Prompt
              </div>
              {CAPABILITY_DEMOS.map((demo, idx) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => {
                    setDemoIdx(idx);
                    setActiveStepIdx(0);
                  }}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    idx === demoIdx
                      ? "border-cobalt bg-white shadow-sm"
                      : "border-ink/10 bg-white/55 hover:border-ink/25"
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                    {demo.domain}
                  </div>
                  <div className="mt-1.5 text-sm font-medium leading-snug text-ink">
                    {demo.prompt}
                  </div>
                </button>
              ))}
            </div>

            <div className="quartz-surface rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-cobalt">Attention Execution Trace</span>
                <span className="text-graphite">Domain: {activeDemo.domain}</span>
              </div>

              <div className="mt-6 space-y-3">
                {activeDemo.steps.map((step, sIdx) => {
                  const active = sIdx === activeStepIdx;
                  return (
                    <button
                      key={step.stage}
                      type="button"
                      onClick={() => setActiveStepIdx(sIdx)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-cobalt bg-cobalt-soft/55"
                          : "border-ink/10 bg-white/80 hover:border-cobalt/40"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-medium text-ink">{step.stage}</span>
                        <span className="text-cobalt">
                          Conf. {step.confidence}% · {step.activeCluster.toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-graphite">
                        {step.trace}
                      </p>
                      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-ink/10">
                        <div
                          className="h-full bg-cobalt transition-all duration-300"
                          style={{ width: `${step.confidence}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-cobalt/25 bg-white p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                    Verified Synthesis
                  </div>
                  <p className="mt-1 text-sm text-ink">{activeDemo.synthesis}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Latent Vector Explorer */}
        {activeTab === "embeddings" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="quartz-surface rounded-3xl p-6 lg:col-span-8">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                <span>2D Riemannian Projection · Click Node to Compute Cosine Field</span>
                <span className="text-cobalt">Query: {selectedEmb.label}</span>
              </div>

              <svg
                viewBox="0 0 640 340"
                className="mt-4 w-full rounded-2xl border border-ink/10 bg-white/90"
              >
                {/* Cosine proximity rays from selected point */}
                {EMBEDDING_POINTS.filter((p) => p.id !== selectedEmb.id).map((pt) => {
                  const x1 = selectedEmb.x * 580 + 30;
                  const y1 = selectedEmb.y * 280 + 30;
                  const x2 = pt.x * 580 + 30;
                  const y2 = pt.y * 280 + 30;
                  return (
                    <line
                      key={pt.id}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#1D63FF"
                      strokeOpacity={pt.cosineToQuery * 0.45}
                      strokeDasharray={pt.cosineToQuery > 0.9 ? undefined : "4 4"}
                      strokeWidth={pt.cosineToQuery > 0.9 ? 1.8 : 1}
                    />
                  );
                })}

                {EMBEDDING_POINTS.map((pt) => {
                  const cx = pt.x * 580 + 30;
                  const cy = pt.y * 280 + 30;
                  const selected = pt.id === selectedEmb.id;
                  return (
                    <g
                      key={pt.id}
                      onClick={() => setSelectedEmbId(pt.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={selected ? 12 : 7}
                        fill={selected ? "#1D63FF" : "#FFFFFF"}
                        stroke="#1D63FF"
                        strokeWidth={2}
                      />
                      <text
                        x={cx}
                        y={cy - 15}
                        textAnchor="middle"
                        fontSize="11"
                        fontFamily="monospace"
                        fill={selected ? "#1D63FF" : "#0E1525"}
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="quartz-surface flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                  Selected Vector Coordinate
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                  {selectedEmb.label}
                </h3>
                <div className="mt-1 font-mono text-xs text-graphite">
                  Domain Cluster: {selectedEmb.cluster}
                </div>

                <div className="mt-6 space-y-3 border-t border-ink/10 pt-5 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-graphite">Cosine Alignment</span>
                    <span className="font-semibold text-cobalt">
                      {selectedEmb.cosineToQuery.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-graphite">Manifold Coords</span>
                    <span className="text-ink">
                      [{selectedEmb.x.toFixed(2)}, {selectedEmb.y.toFixed(2)}]
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-alabaster-soft p-4 text-xs leading-relaxed text-graphite">
                Related scientific disciplines cluster geometrically along
                low-curvature geodesics, preventing cross-domain hallucination.
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Mechanistic Interpretability Probe */}
        {activeTab === "interpretability" && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="quartz-surface rounded-3xl p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
                  Sparse Autoencoder Decomposition
                </span>
                <button
                  type="button"
                  onClick={() => setSparseEnabled((v) => !v)}
                  aria-pressed={sparseEnabled}
                  className={`rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    sparseEnabled
                      ? "bg-cobalt text-white"
                      : "bg-ink text-alabaster"
                  }`}
                >
                  {sparseEnabled ? "Sparse Monosemantic" : "Dense Superposition"}
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-graphite">
                Toggle between raw dense polysemantic activations and sparse
                dictionary decomposition to observe isolated causal reasoning
                features.
              </p>

              <div className="mt-6 space-y-3">
                {INTERP_CIRCUITS.map((circ) => (
                  <motion.div
                    key={circ.id}
                    layout
                    className={`flex items-center justify-between rounded-xl border p-4 transition-all ${
                      sparseEnabled
                        ? circ.active
                          ? "border-cobalt bg-white"
                          : "border-ink/10 bg-white/40 opacity-50"
                        : "border-ink/20 bg-cobalt-soft/50"
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs font-medium text-ink">
                        {circ.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-graphite">
                        {sparseEnabled
                          ? `Sparsity ${circ.sparsity} · Clean Feature`
                          : "Entangled across 128 shared neurons"}
                      </div>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        sparseEnabled
                          ? circ.active
                            ? "bg-cobalt"
                            : "bg-ink/20"
                          : "bg-cyan-ray"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="quartz-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
                  Activation Regime Status
                </div>
                <h3 className="mt-3 font-display text-3xl font-light text-ink">
                  {sparseEnabled
                    ? "Monosemantic Circuits Isolated"
                    : "Polysemantic Superposition Active"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  {sparseEnabled
                    ? "Each isolated latent feature maps cleanly onto a single scientific invariant, enabling real-time safety circuit gating before output emission."
                    : "Dense residual activations compress hundreds of unrelated semantic concepts into overlapping dimensions, obscuring causal auditability."}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-ink/10 pt-6 font-mono">
                <div className="rounded-xl bg-white/80 p-4">
                  <span className="block text-[10px] uppercase text-graphite">
                    Circuit Clarity
                  </span>
                  <span className="mt-1 block text-2xl font-semibold text-cobalt">
                    {sparseEnabled ? "98.4%" : "29.1%"}
                  </span>
                </div>
                <div className="rounded-xl bg-white/80 p-4">
                  <span className="block text-[10px] uppercase text-graphite">
                    Active Features
                  </span>
                  <span className="mt-1 block text-2xl font-semibold text-ink">
                    {sparseEnabled ? "3 / 16,384" : "All Dense"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
