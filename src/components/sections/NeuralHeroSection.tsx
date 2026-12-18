"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Activity,
  ArrowDownRight,
  Compass,
  Eye,
  Focus,
  Sparkles,
} from "lucide-react";
import { NEURAL_CLUSTERS } from "@/data/aether";
import type { NeuralClusterId, TopologyMode } from "@/types/aether";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { triggerInferenceWave } from "@/lib/three/aetherMotionBus";
import { AetherNeuralStage } from "@/components/three/AetherNeuralStage";

export function NeuralHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [topologyMode, setTopologyMode] = useState<TopologyMode>("manifold");
  const [activeClusterId, setActiveClusterId] = useState<NeuralClusterId>("manifold");
  const [synapseRate, setSynapseRate] = useState(0.55);
  const [inspectMode, setInspectMode] = useState(false);
  const [focusCluster, setFocusCluster] = useState(false);
  const [forceFallback, setForceFallback] = useState(false);
  const [waveTick, setWaveTick] = useState(0);

  const activeCluster =
    NEURAL_CLUSTERS.find((c) => c.id === activeClusterId) ?? NEURAL_CLUSTERS[2];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".aether-hero-fade", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectCluster = (id: NeuralClusterId) => {
    setActiveClusterId(id);
    setFocusCluster(true);
    setInspectMode(false);
  };

  const handleFireWave = () => {
    triggerInferenceWave();
    setWaveTick((t) => t + 1);
  };

  return (
    <section
      id="topology"
      ref={sectionRef}
      className="lab-dots relative min-h-screen bg-alabaster px-5 pb-20 pt-24 text-ink sm:px-8 lg:px-12 lg:pt-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Scientific Manifesto & Topology Workbench (5 cols) */}
        <div className="lg:col-span-5">
          <div className="aether-hero-fade inline-flex items-center gap-2 rounded-full border border-cobalt/25 bg-cobalt-soft/80 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            <span>Chapter 01 · Procedural Neural Architecture</span>
          </div>

          <h1 className="aether-hero-fade mt-5 font-display text-4xl font-light leading-[1.02] tracking-tight text-ink sm:text-6xl">
            Intelligence has
            <span className="block font-medium text-cobalt">no final frontier.</span>
          </h1>

          <p className="aether-hero-fade mt-4 max-w-md text-sm leading-relaxed text-graphite sm:text-base">
            Explore AETHER’s real-time 85-node neural manifold, custom GLSL
            optical core, and sparse synaptic signal routing. Click any cluster
            directly in 3D space or morph the network topology below.
          </p>

          {/* Interactive Topology Morph Selector */}
          <div className="aether-hero-fade quartz-surface mt-7 rounded-2xl p-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
              <span>Network Geometry</span>
              <span className="text-cobalt">{topologyMode.toUpperCase()}</span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["manifold", "sphere", "cascade"] as TopologyMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setTopologyMode(mode);
                    setFocusCluster(false);
                  }}
                  aria-pressed={topologyMode === mode}
                  className={`rounded-lg border py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all ${
                    topologyMode === mode
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-ink/10 bg-white/80 text-graphite hover:border-cobalt/50 hover:text-ink"
                  }`}
                >
                  {mode === "sphere" ? "Connectome" : mode}
                </button>
              ))}
            </div>

            {/* 5 Interactive Neural Cluster Nodes */}
            <div className="mt-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-graphite">
                <span>Inspect Cognitive Cluster</span>
                {focusCluster && (
                  <button
                    type="button"
                    onClick={() => setFocusCluster(false)}
                    className="text-cobalt hover:underline"
                  >
                    Reset Overview
                  </button>
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {NEURAL_CLUSTERS.map((cluster) => {
                  const selected = activeClusterId === cluster.id;
                  return (
                    <button
                      key={cluster.id}
                      type="button"
                      onClick={() => handleSelectCluster(cluster.id)}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[10px] transition-all ${
                        selected
                          ? "border-cobalt bg-cobalt-soft font-medium text-cobalt"
                          : "border-ink/10 bg-white/70 text-graphite hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      {cluster.code} · {cluster.name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Cluster Mathematical Telemetry */}
            <div className="mt-4 rounded-xl border border-ink/10 bg-white/85 p-4">
              <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
                <span>
                  {activeCluster.code} · {activeCluster.layerDepth}
                </span>
                <span>Act. {activeCluster.activationRate}</span>
              </div>
              <div className="mt-1 font-display text-lg font-medium text-ink">
                {activeCluster.name}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-graphite">
                {activeCluster.summary}
              </p>
              <div className="mt-3 rounded-md bg-alabaster-soft px-3 py-2 font-mono text-[11px] text-ink">
                {activeCluster.equation}
              </div>
            </div>

            {/* Synaptic Impulse Rate Slider */}
            <div className="mt-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                <label htmlFor="synapse-rate" className="inline-flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-cobalt" /> Synaptic Propagation Rate
                </label>
                <span className="tabular-nums text-ink">{Math.round(synapseRate * 100)}%</span>
              </div>
              <input
                id="synapse-rate"
                type="range"
                min={15}
                max={100}
                value={Math.round(synapseRate * 100)}
                onChange={(e) => setSynapseRate(Number(e.target.value) / 100)}
                className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink/15 accent-cobalt"
              />
            </div>
          </div>

          <div className="aether-hero-fade mt-5 flex flex-wrap gap-3">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-alabaster transition-colors hover:bg-cobalt"
            >
              <span>Run Capability Sandbox</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/80 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <span>Monographs</span>
            </Link>
          </div>
        </div>

        {/* Right Translucent 3D Neural Manifold Stage (7 cols) */}
        <div className="lg:col-span-7">
          <div className="quartz-surface relative h-[430px] w-full overflow-hidden rounded-3xl sm:h-[540px] lg:h-[670px]">
            <AetherNeuralStage
              topologyMode={topologyMode}
              activeClusterId={activeClusterId}
              synapseRate={synapseRate}
              inspectMode={inspectMode}
              focusSelectedCluster={focusCluster}
              forceFallback={forceFallback}
              onSelectCluster={handleSelectCluster}
            />

            {/* Top-Left Optical Axis Telemetry */}
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur-md">
              <span className="text-cobalt">85 NODES</span>
              <span className="text-ink/25">|</span>
              <span>380 FIELD PARTICLES</span>
              <span className="hidden text-ink/25 sm:inline">|</span>
              <span className="hidden text-graphite sm:inline">
                WAVE #{waveTick}
              </span>
            </div>

            {/* Bottom Interactive Controls inside Stage */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleFireWave}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white shadow-sm transition-transform active:scale-95"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Fire Inference Wave</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInspectMode((v) => !v)}
                  aria-pressed={inspectMode}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
                    inspectMode
                      ? "border-ink bg-ink text-alabaster"
                      : "border-ink/15 bg-white/85 text-ink hover:border-cobalt"
                  }`}
                >
                  <Compass className="h-3 w-3" />
                  <span>{inspectMode ? "360° Orbit On" : "360° Orbit"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFocusCluster((v) => !v)}
                  aria-pressed={focusCluster}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
                    focusCluster
                      ? "border-cobalt bg-cobalt-soft text-cobalt"
                      : "border-ink/15 bg-white/85 text-ink hover:border-cobalt"
                  }`}
                >
                  <Focus className="h-3 w-3" />
                  <span>{focusCluster ? "Focused" : "Focus Node"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setForceFallback((v) => !v)}
                aria-pressed={forceFallback}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/85 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite backdrop-blur-md hover:text-ink"
              >
                <Eye className="h-3 w-3" />
                <span>{forceFallback ? "3D WebGL" : "2D Schematic"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
