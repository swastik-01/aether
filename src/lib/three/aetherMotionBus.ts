export interface AetherMotionState {
  scrollProgress: number;
  inferenceImpulse: number;
  pointerX: number;
  pointerY: number;
  stagePreset: "hero" | "topology" | "clusters";
}

export const aetherMotionBus: AetherMotionState = {
  scrollProgress: 0,
  inferenceImpulse: 0,
  pointerX: 0,
  pointerY: 0,
  stagePreset: "hero",
};

export function triggerInferenceWave() {
  aetherMotionBus.inferenceImpulse = 1.0;
}
