"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { NEURAL_CLUSTERS } from "@/data/aether";
import type { NeuralClusterId, TopologyMode } from "@/types/aether";
import { aetherMotionBus } from "@/lib/three/aetherMotionBus";

interface NeuralLatticeProps {
  topologyMode: TopologyMode;
  activeClusterId: NeuralClusterId;
  synapseRate: number;
  reducedMotion: boolean;
  onSelectCluster: (id: NeuralClusterId) => void;
}

const NODE_COUNT = 85;
const PARTICLE_COUNT = 380;

interface NodeMeta {
  clusterIdx: number;
  manifoldPos: THREE.Vector3;
  spherePos: THREE.Vector3;
  cascadePos: THREE.Vector3;
}

export function NeuralLattice({
  topologyMode,
  activeClusterId,
  synapseRate,
  reducedMotion,
  onSelectCluster,
}: NeuralLatticeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pulsesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const currPosRef = useRef<THREE.Vector3[] | null>(null);
  const pulseProgressRef = useRef<number[] | null>(null);
  const dummyRef = useRef<THREE.Object3D | null>(null);

  // Immutable topology definitions
  const { nodes, edges, initialLinePositions } = useMemo(() => {
    const generated: NodeMeta[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < NODE_COUNT; i++) {
      const clusterIdx = i % NEURAL_CLUSTERS.length;
      const anchor = NEURAL_CLUSTERS[clusterIdx].anchorPos;
      const localIdx = Math.floor(i / NEURAL_CLUSTERS.length);

      const rLocal = 0.34 + ((localIdx * 7) % 10) * 0.055;
      const theta = localIdx * 2.1 + clusterIdx;
      const phi = (((localIdx * 37) % 100) / 100) * Math.PI;
      const manifoldPos = new THREE.Vector3(
        anchor[0] + Math.sin(phi) * Math.cos(theta) * rLocal,
        anchor[1] + Math.cos(phi) * rLocal * 0.85,
        anchor[2] + Math.sin(phi) * Math.sin(theta) * rLocal
      );

      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const rRadius = Math.sqrt(Math.max(0, 1 - y * y));
      const a = goldenAngle * i;
      const shellScale = i % 3 === 0 ? 1.28 : 1.88;
      const spherePos = new THREE.Vector3(
        Math.cos(a) * rRadius * shellScale,
        y * shellScale * 0.88,
        Math.sin(a) * rRadius * shellScale
      );

      const colX = (clusterIdx - 2) * 0.92;
      const rowAngle = (localIdx / 17) * Math.PI * 2;
      const colRadius = 0.42 + (localIdx % 3) * 0.24;
      const cascadePos = new THREE.Vector3(
        colX,
        Math.cos(rowAngle) * colRadius,
        Math.sin(rowAngle) * colRadius
      );

      generated.push({ clusterIdx, manifoldPos, spherePos, cascadePos });
    }

    const edgeList: Array<[number, number]> = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const nextSame = (i + NEURAL_CLUSTERS.length) % NODE_COUNT;
      edgeList.push([i, nextSame]);
      if (i % 2 === 0) {
        const cross = (i + 7) % NODE_COUNT;
        edgeList.push([i, cross]);
      }
    }

    const initLines = new Float32Array(edgeList.length * 6);
    for (let e = 0; e < edgeList.length; e++) {
      const pA = generated[edgeList[e][0]].manifoldPos;
      const pB = generated[edgeList[e][1]].manifoldPos;
      initLines[e * 6] = pA.x;
      initLines[e * 6 + 1] = pA.y;
      initLines[e * 6 + 2] = pA.z;
      initLines[e * 6 + 3] = pB.x;
      initLines[e * 6 + 4] = pB.y;
      initLines[e * 6 + 5] = pB.z;
    }

    return {
      nodes: generated,
      edges: edgeList,
      initialLinePositions: initLines,
    };
  }, []);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = ((i * 97) % 1000) / 1000;
      const v = ((i * 233) % 1000) / 1000;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 1.4 + (((i * 53) % 100) / 100) * 2.2;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  const activeClusterIndex = useMemo(
    () => NEURAL_CLUSTERS.findIndex((c) => c.id === activeClusterId),
    [activeClusterId]
  );

  useFrame((state, delta) => {
    if (!currPosRef.current) {
      currPosRef.current = nodes.map((n) => n.manifoldPos.clone());
    }
    if (!pulseProgressRef.current) {
      pulseProgressRef.current = edges.map((_, idx) => (idx * 0.13) % 1);
    }
    if (!dummyRef.current) {
      dummyRef.current = new THREE.Object3D();
    }

    const currentPositions = currPosRef.current;
    const pulseProgress = pulseProgressRef.current;
    const dummy = dummyRef.current;
    const damp = Math.min(1, delta * 4.2);
    const t = state.clock.elapsedTime;

    if (aetherMotionBus.inferenceImpulse > 0.001) {
      aetherMotionBus.inferenceImpulse = THREE.MathUtils.lerp(
        aetherMotionBus.inferenceImpulse,
        0,
        Math.min(1, delta * 1.8)
      );
    } else {
      aetherMotionBus.inferenceImpulse = 0;
    }

    for (let i = 0; i < NODE_COUNT; i++) {
      const meta = nodes[i];
      const target =
        topologyMode === "sphere"
          ? meta.spherePos
          : topologyMode === "cascade"
          ? meta.cascadePos
          : meta.manifoldPos;

      currentPositions[i].lerp(target, reducedMotion ? 1 : damp);

      if (nodesMeshRef.current) {
        const floatY = reducedMotion ? 0 : Math.sin(t * 1.4 + i * 0.5) * 0.02;
        dummy.position.set(
          currentPositions[i].x,
          currentPositions[i].y + floatY,
          currentPositions[i].z
        );
        const isActiveCluster = meta.clusterIdx === activeClusterIndex;
        const scale = isActiveCluster
          ? 1.35 + aetherMotionBus.inferenceImpulse * 0.35
          : 0.85;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        nodesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
    }
    if (nodesMeshRef.current) {
      nodesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    const speed = reducedMotion
      ? 0
      : (0.24 + synapseRate * 0.65) * (1 + aetherMotionBus.inferenceImpulse * 2.4);

    const posAttr = linesRef.current?.geometry.getAttribute("position") as
      | THREE.BufferAttribute
      | undefined;
    const lineArray = posAttr?.array as Float32Array | undefined;

    for (let e = 0; e < edges.length; e++) {
      const [aIdx, bIdx] = edges[e];
      const pA = currentPositions[aIdx];
      const pB = currentPositions[bIdx];

      if (lineArray) {
        lineArray[e * 6] = pA.x;
        lineArray[e * 6 + 1] = pA.y;
        lineArray[e * 6 + 2] = pA.z;
        lineArray[e * 6 + 3] = pB.x;
        lineArray[e * 6 + 4] = pB.y;
        lineArray[e * 6 + 5] = pB.z;
      }

      if (pulsesMeshRef.current) {
        pulseProgress[e] = (pulseProgress[e] + delta * speed) % 1;
        const u = pulseProgress[e];
        dummy.position.lerpVectors(pA, pB, u);
        const edgeHighlighted =
          nodes[aIdx].clusterIdx === activeClusterIndex ||
          nodes[bIdx].clusterIdx === activeClusterIndex;
        dummy.scale.setScalar(edgeHighlighted ? 1.25 : 0.72);
        dummy.updateMatrix();
        pulsesMeshRef.current.setMatrixAt(e, dummy.matrix);
      }
    }

    if (posAttr) {
      posAttr.needsUpdate = true;
    }
    if (pulsesMeshRef.current) {
      pulsesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y =
        t * 0.08 + aetherMotionBus.pointerX * 0.18;
      groupRef.current.rotation.x = aetherMotionBus.pointerY * 0.09;
    }
    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = -t * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={nodesMeshRef} args={[undefined, undefined, NODE_COUNT]}>
        <sphereGeometry args={[0.042, 14, 14]} />
        <meshStandardMaterial color="#1D63FF" roughness={0.22} metalness={0.45} />
      </instancedMesh>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[initialLinePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1D63FF" transparent opacity={0.22} />
      </lineSegments>

      <instancedMesh ref={pulsesMeshRef} args={[undefined, undefined, edges.length]}>
        <sphereGeometry args={[0.022, 10, 10]} />
        <meshBasicMaterial color="#00B4F0" />
      </instancedMesh>

      {NEURAL_CLUSTERS.map((cluster, idx) => {
        const selected = cluster.id === activeClusterId;
        const pos =
          topologyMode === "cascade"
            ? ([(idx - 2) * 0.92, 0, 0] as [number, number, number])
            : cluster.anchorPos;
        return (
          <group
            key={cluster.id}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectCluster(cluster.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <mesh>
              <sphereGeometry args={[selected ? 0.145 : 0.105, 24, 24]} />
              <meshPhysicalMaterial
                color={selected ? "#1D63FF" : "#DCE7FF"}
                roughness={0.12}
                metalness={0.2}
                clearcoat={1}
                transparent
                opacity={selected ? 0.95 : 0.78}
              />
            </mesh>
            {selected && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.21, 0.008, 10, 48]} />
                <meshBasicMaterial color="#1D63FF" />
              </mesh>
            )}
          </group>
        );
      })}

      <mesh rotation={[Math.PI * 0.36, 0.25, 0]}>
        <torusGeometry args={[2.22, 0.0045, 8, 96]} />
        <meshBasicMaterial color="#1D63FF" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI * 0.28, -0.4, 0]}>
        <torusGeometry args={[2.45, 0.0035, 8, 96]} />
        <meshBasicMaterial color="#0E1525" transparent opacity={0.1} />
      </mesh>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#1D63FF"
          size={0.025}
          transparent
          opacity={0.38}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
