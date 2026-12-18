"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { NEURAL_CLUSTERS } from "@/data/aether";
import type { NeuralClusterId, TopologyMode } from "@/types/aether";
import { aetherMotionBus } from "@/lib/three/aetherMotionBus";
import { CoreManifoldShader } from "./CoreManifoldShader";
import { NeuralLattice } from "./NeuralLattice";

export interface AetherSceneProps {
  topologyMode: TopologyMode;
  activeClusterId: NeuralClusterId;
  synapseRate: number;
  inspectMode: boolean;
  focusSelectedCluster: boolean;
  reducedMotion: boolean;
  onSelectCluster: (id: NeuralClusterId) => void;
  onContextLost: () => void;
}

function CameraDirector({
  activeClusterId,
  focusSelectedCluster,
  inspectMode,
}: {
  activeClusterId: NeuralClusterId;
  focusSelectedCluster: boolean;
  inspectMode: boolean;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0.25, 0.35, 5.8));
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    if (inspectMode) return;
    const damp = Math.min(1, delta * 3.4);

    if (focusSelectedCluster) {
      const cluster = NEURAL_CLUSTERS.find((c) => c.id === activeClusterId);
      if (cluster) {
        targetPos.current.set(...cluster.cameraPos);
        lookTarget.current.set(...cluster.anchorPos);
      }
    } else {
      targetPos.current.set(0.25, 0.35, 5.9);
      lookTarget.current.set(0, 0, 0);
    }

    camera.position.lerp(targetPos.current, damp);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

export default function AetherScene({
  topologyMode,
  activeClusterId,
  synapseRate,
  inspectMode,
  focusSelectedCluster,
  reducedMotion,
  onSelectCluster,
  onContextLost,
}: AetherSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      aetherMotionBus.pointerX = Math.max(
        -1,
        Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)
      );
      aetherMotionBus.pointerY = Math.max(
        -1,
        Math.min(1, -(((e.clientY - rect.top) / rect.height) * 2 - 1))
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0.25, 0.35, 5.9], fov: 36, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (ev) => {
            ev.preventDefault();
            onContextLost();
          });
        }}
      >
        <ambientLight intensity={0.85} color="#FFFFFF" />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[-4, -3, 3]} intensity={1.8} color="#1D63FF" />

        <CameraDirector
          activeClusterId={activeClusterId}
          focusSelectedCluster={focusSelectedCluster}
          inspectMode={inspectMode}
        />

        <CoreManifoldShader reducedMotion={reducedMotion} />
        <NeuralLattice
          topologyMode={topologyMode}
          activeClusterId={activeClusterId}
          synapseRate={synapseRate}
          reducedMotion={reducedMotion}
          onSelectCluster={onSelectCluster}
        />

        {inspectMode && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3.2}
            maxDistance={8.5}
            enableDamping
            dampingFactor={0.07}
          />
        )}
      </Canvas>
    </div>
  );
}
