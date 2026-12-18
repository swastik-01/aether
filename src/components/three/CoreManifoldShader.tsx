"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aetherMotionBus } from "@/lib/three/aetherMotionBus";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uImpulse;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    float wave = sin(position.x * 4.5 + uTime * 1.4)
               * cos(position.y * 4.5 - uTime * 1.1)
               * sin(position.z * 4.5 + uTime * 0.9);
    float amp = 0.045 + uImpulse * 0.075;
    vec3 displaced = position + normal * (wave * amp);
    vDisplacement = wave;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uImpulse;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    vec3 pearlBase = vec3(0.92, 0.95, 1.0);
    vec3 electricBlue = vec3(0.114, 0.388, 1.0);
    vec3 cyanRay = vec3(0.0, 0.706, 0.941);

    float pulse = 0.5 + 0.5 * sin(uTime * 2.2 + vDisplacement * 4.0);
    vec3 rimColor = mix(electricBlue, cyanRay, pulse * 0.55 + uImpulse * 0.4);
    vec3 finalColor = mix(pearlBase, rimColor, clamp(fresnel * 1.15 + uImpulse * 0.22, 0.0, 1.0));
    float alpha = clamp(0.28 + fresnel * 0.66 + uImpulse * 0.14, 0.0, 0.95);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function CoreManifoldShader({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uImpulse: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!matRef.current || !meshRef.current) return;
    if (!reducedMotion) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      meshRef.current.rotation.y += delta * 0.18;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
    matRef.current.uniforms.uImpulse.value = aetherMotionBus.inferenceImpulse;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.56, 5]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
