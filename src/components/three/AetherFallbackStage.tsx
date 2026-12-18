"use client";

import Image from "next/image";
import { NEURAL_CLUSTERS } from "@/data/aether";
import type { NeuralClusterId, TopologyMode } from "@/types/aether";

interface AetherFallbackProps {
  topologyMode: TopologyMode;
  activeClusterId: NeuralClusterId;
  reason?: "no-webgl" | "manual";
  onSelectCluster: (id: NeuralClusterId) => void;
}

export function AetherFallbackStage({
  topologyMode,
  activeClusterId,
  reason = "manual",
  onSelectCluster,
}: AetherFallbackProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-alabaster-soft">
      <Image
        src="/images/aether-optics-caustic.jpg"
        alt="AETHER translucent quartz optical lenses refracting electric blue light"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover opacity-35"
      />

      {/* Interactive SVG Connectome Schematic */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center p-6">
        <svg viewBox="0 0 420 260" className="w-full" aria-label="Neural topology schematic">
          {/* Connections */}
          {NEURAL_CLUSTERS.map((c, idx) => {
            const x1 = 75 + idx * 68;
            const y1 = 130 + (idx % 2 === 0 ? -42 : 42);
            return NEURAL_CLUSTERS.slice(idx + 1).map((c2, jIdx) => {
              const i2 = idx + 1 + jIdx;
              const x2 = 75 + i2 * 68;
              const y2 = 130 + (i2 % 2 === 0 ? -42 : 42);
              const active = c.id === activeClusterId || c2.id === activeClusterId;
              return (
                <line
                  key={`${c.id}-${c2.id}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={active ? "#1D63FF" : "#0E1525"}
                  strokeOpacity={active ? 0.65 : 0.14}
                  strokeWidth={active ? 1.8 : 1}
                />
              );
            });
          })}

          {/* Interactive Cluster Nodes */}
          {NEURAL_CLUSTERS.map((c, idx) => {
            const cx = 75 + idx * 68;
            const cy = 130 + (idx % 2 === 0 ? -42 : 42);
            const selected = c.id === activeClusterId;
            return (
              <g
                key={c.id}
                onClick={() => onSelectCluster(c.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={selected ? 22 : 16}
                  fill={selected ? "#1D63FF" : "#FFFFFF"}
                  stroke="#1D63FF"
                  strokeWidth={selected ? 2.5 : 1.5}
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={selected ? "#FFFFFF" : "#0E1525"}
                >
                  {c.code}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 border border-ink/10 bg-white/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite backdrop-blur-xs">
          {topologyMode} · {reason === "no-webgl" ? "2D Optic Schematic (WebGL Unavailable)" : "2D Schematic Blueprint"}
        </div>
      </div>
    </div>
  );
}
