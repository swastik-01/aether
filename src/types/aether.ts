export type NeuralClusterId =
  | "perception"
  | "symbolic"
  | "manifold"
  | "attention"
  | "alignment";

export type TopologyMode = "manifold" | "sphere" | "cascade";

export interface NeuralClusterSpec {
  id: NeuralClusterId;
  code: string;
  name: string;
  layerDepth: string;
  activationRate: string;
  entropy: string;
  anchorPos: [number, number, number];
  cameraPos: [number, number, number];
  accentHex: string;
  summary: string;
  equation: string;
}

export interface ReasoningPromptDemo {
  id: string;
  domain: string;
  prompt: string;
  steps: Array<{
    stage: string;
    activeCluster: NeuralClusterId;
    confidence: number;
    trace: string;
  }>;
  synthesis: string;
}

export interface EmbeddingPoint {
  id: string;
  label: string;
  cluster: string;
  x: number;
  y: number;
  cosineToQuery: number;
}

export interface ScalingDatum {
  model: string;
  computeLabel: string;
  relativeCompute: number;
  perplexity: number;
  tokenEfficiencyPct: number;
  latencyMs: number;
}

export interface ResearchMonograph {
  id: string;
  code: string;
  category: "Interpretability" | "Photonic Compute" | "World Models" | "Alignment";
  date: string;
  title: string;
  authors: string;
  abstract: string;
  equation: string;
  keyFinding: string;
}
