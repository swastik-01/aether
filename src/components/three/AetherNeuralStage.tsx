"use client";

import React, { Component, useState } from "react";
import dynamic from "next/dynamic";
import type { NeuralClusterId, TopologyMode } from "@/types/aether";
import { usePrefersReducedMotion, useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { AetherFallbackStage } from "./AetherFallbackStage";

const AetherScene = dynamic(() => import("./AetherScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-alabaster-soft/60">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-cobalt/20 border-t-cobalt" />
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cobalt">
          Synthesizing Neural Manifold
        </span>
      </div>
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export interface AetherNeuralStageProps {
  topologyMode: TopologyMode;
  activeClusterId: NeuralClusterId;
  synapseRate: number;
  inspectMode: boolean;
  focusSelectedCluster: boolean;
  forceFallback?: boolean;
  onSelectCluster: (id: NeuralClusterId) => void;
}

export function AetherNeuralStage({
  topologyMode,
  activeClusterId,
  synapseRate,
  inspectMode,
  focusSelectedCluster,
  forceFallback = false,
  onSelectCluster,
}: AetherNeuralStageProps) {
  const webglReady = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  if (forceFallback || contextLost || webglReady === false) {
    return (
      <AetherFallbackStage
        topologyMode={topologyMode}
        activeClusterId={activeClusterId}
        reason={forceFallback ? "manual" : "no-webgl"}
        onSelectCluster={onSelectCluster}
      />
    );
  }

  if (webglReady === null) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-alabaster-soft/40">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-cobalt/20 border-t-cobalt" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <WebGLErrorBoundary onError={() => setContextLost(true)}>
        <AetherScene
          topologyMode={topologyMode}
          activeClusterId={activeClusterId}
          synapseRate={synapseRate}
          inspectMode={inspectMode}
          focusSelectedCluster={focusSelectedCluster}
          reducedMotion={reducedMotion}
          onSelectCluster={onSelectCluster}
          onContextLost={() => setContextLost(true)}
        />
      </WebGLErrorBoundary>
    </div>
  );
}
