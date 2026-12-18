import type {
  EmbeddingPoint,
  NeuralClusterSpec,
  ReasoningPromptDemo,
  ResearchMonograph,
  ScalingDatum,
} from "@/types/aether";

export const NEURAL_CLUSTERS: NeuralClusterSpec[] = [
  {
    id: "perception",
    code: "N-01",
    name: "Multimodal Sensory Cortex",
    layerDepth: "Layers 01–12",
    activationRate: "94.2%",
    entropy: "0.14 bits",
    anchorPos: [-1.45, 0.55, 0.4],
    cameraPos: [-2.4, 1.15, 4.6],
    accentHex: "#1D63FF",
    summary:
      "Projects continuous spatial waves, spectroscopy streams, and discrete symbolic tokens into a shared geometric coordinate space.",
    equation: "z_0 = Φ_proj(X_vis, X_wave) ∈ ℝ^{d}",
  },
  {
    id: "symbolic",
    code: "N-02",
    name: "Formal Symbolic Graph",
    layerDepth: "Layers 13–24",
    activationRate: "81.7%",
    entropy: "0.08 bits",
    anchorPos: [1.35, 0.65, 0.45],
    cameraPos: [2.4, 1.2, 4.5],
    accentHex: "#00B4F0",
    summary:
      "Enforces algebraic conservation constraints and theorem invariants directly inside sparse differentiable graph edges.",
    equation: "∇_G L_invariant = Σ_{(u,v)∈E} w_{uv} · ψ(h_u, h_v)",
  },
  {
    id: "manifold",
    code: "N-03",
    name: "Translucent Latent Manifold",
    layerDepth: "Layers 25–48",
    activationRate: "76.4%",
    entropy: "0.21 bits",
    anchorPos: [0.0, 0.0, 0.0],
    cameraPos: [0.25, 0.35, 5.1],
    accentHex: "#1D63FF",
    summary:
      "Continuous non-Euclidean core where physical hypotheses deform smoothly along Riemannian geodesics rather than discrete lookup tables.",
    equation: "ds² = g_{ij}(θ) dθ^i dθ^j",
  },
  {
    id: "attention",
    code: "N-04",
    name: "Causal Cross-Attention",
    layerDepth: "Layers 49–64",
    activationRate: "88.9%",
    entropy: "0.11 bits",
    anchorPos: [-1.1, -0.75, -0.35],
    cameraPos: [-1.8, -0.9, 4.7],
    accentHex: "#0091EA",
    summary:
      "Linear-time optical attention heads route long-horizon causal dependencies across million-token physical trajectories.",
    equation: "A(Q,K,V) = Δ_{causal} · (Q K^T / √d_k) V",
  },
  {
    id: "alignment",
    code: "N-05",
    name: "Mechanistic Verification Core",
    layerDepth: "Layers 65–72",
    activationRate: "99.4%",
    entropy: "0.03 bits",
    anchorPos: [1.15, -0.65, -0.4],
    cameraPos: [1.9, -0.75, 4.6],
    accentHex: "#1D63FF",
    summary:
      "Sparse autoencoder circuit monitors verify every latent state against deterministic safety boundaries prior to token emission.",
    equation: "P(safe | s_t) ≥ 1 - ε,  ε = 10^{-4}",
  },
];

export const CAPABILITY_DEMOS: ReasoningPromptDemo[] = [
  {
    id: "protein",
    domain: "Structural Biology",
    prompt:
      "Predict thermal stability shift for an engineered esterase loop under 340 K solvent dynamics.",
    steps: [
      {
        stage: "01 / Sequence Geometry Encoding",
        activeCluster: "perception",
        confidence: 98,
        trace: "Mapping backbone torsion angles (φ, ψ) across 312 residue coordinates into SE(3)-equivariant manifold.",
      },
      {
        stage: "02 / Electrostatic Graph Pass",
        activeCluster: "symbolic",
        confidence: 94,
        trace: "Evaluating hydrogen-bond network rigidity and hydrophobic core packing entropy along loop B.",
      },
      {
        stage: "03 / Causal Trajectory Rollout",
        activeCluster: "attention",
        confidence: 96,
        trace: "Simulating 50 ns molecular kinetic trajectory perturbations via continuous attention rollout.",
      },
      {
        stage: "04 / Verification Bound Check",
        activeCluster: "alignment",
        confidence: 99,
        trace: "Confirming zero steric clash violations and thermodynamic ΔΔG confidence interval (±0.3 kcal/mol).",
      },
    ],
    synthesis:
      "Simulated ΔΔG = -2.4 kcal/mol stabilizing shift (illustrative concept output), prioritizing Asp142→Glu salt-bridge coupling.",
  },
  {
    id: "photonic",
    domain: "Optical Silicon",
    prompt:
      "Optimize silicon-nitride ring-resonator spacing to minimize crosstalk at 1550 nm WDM channels.",
    steps: [
      {
        stage: "01 / Waveguide Mesh Ingestion",
        activeCluster: "perception",
        confidence: 97,
        trace: "Encoding refractive index profile (n = 1.98) and curved bus coupler radius boundaries.",
      },
      {
        stage: "02 / Maxwell Constraint Graph",
        activeCluster: "symbolic",
        confidence: 95,
        trace: "Enforcing electromagnetic boundary continuity across 64 multiplexed optical wavelengths.",
      },
      {
        stage: "03 / Geodesic Parameter Search",
        activeCluster: "manifold",
        confidence: 93,
        trace: "Traversing smooth phase-matching ridges to suppress inter-channel thermal drift.",
      },
      {
        stage: "04 / Fabrication Tolerance Audit",
        activeCluster: "alignment",
        confidence: 99,
        trace: "Verifying lithography feature spacing ≥ 140 nm under ±6 nm etch variance.",
      },
    ],
    synthesis:
      "Optimal coupler gap converged at 184 nm (illustrative concept simulation), reducing adjacent channel crosstalk by 11.4 dB.",
  },
  {
    id: "formal",
    domain: "Formal Verification",
    prompt:
      "Synthesize an inductive invariant proof for an asynchronous distributed consensus state machine.",
    steps: [
      {
        stage: "01 / Transition System Parse",
        activeCluster: "perception",
        confidence: 99,
        trace: "Extracting temporal state transitions and quorum intersection axioms into typed AST.",
      },
      {
        stage: "02 / Symbolic Lemma Synthesis",
        activeCluster: "symbolic",
        confidence: 92,
        trace: "Proposing candidate inductive invariant eliminating split-brain ballot states.",
      },
      {
        stage: "03 / Long-Range Dependency Trace",
        activeCluster: "attention",
        confidence: 95,
        trace: "Correlating counterexample traces across 14,000 asynchronous message interleavings.",
      },
      {
        stage: "04 / Kernel Proof Check",
        activeCluster: "alignment",
        confidence: 100,
        trace: "Machine-verified lemma closure across all inductive base and step obligations.",
      },
    ],
    synthesis:
      "Closed inductive safety invariant across 18 sub-obligations in 420 ms simulated proof search.",
  },
];

export const EMBEDDING_POINTS: EmbeddingPoint[] = [
  { id: "e1", label: "Quantum Optics", cluster: "Physics", x: 0.18, y: 0.28, cosineToQuery: 0.94 },
  { id: "e2", label: "Photonic Waveguides", cluster: "Physics", x: 0.36, y: 0.18, cosineToQuery: 0.97 },
  { id: "e3", label: "Causal Attention", cluster: "Architecture", x: 0.72, y: 0.3, cosineToQuery: 0.88 },
  { id: "e4", label: "Sparse Autoencoders", cluster: "Interpretability", x: 0.78, y: 0.66, cosineToQuery: 0.81 },
  { id: "e5", label: "Riemannian Manifolds", cluster: "Mathematics", x: 0.48, y: 0.58, cosineToQuery: 0.91 },
  { id: "e6", label: "Formal Invariants", cluster: "Verification", x: 0.56, y: 0.82, cosineToQuery: 0.84 },
  { id: "e7", label: "Molecular Dynamics", cluster: "Biology", x: 0.16, y: 0.74, cosineToQuery: 0.78 },
  { id: "e8", label: "Optical Interconnects", cluster: "Physics", x: 0.34, y: 0.43, cosineToQuery: 0.95 },
];

export const SCALING_SERIES: ScalingDatum[] = [
  {
    model: "Aether-S1",
    computeLabel: "10²² FLOP",
    relativeCompute: 25,
    perplexity: 9.4,
    tokenEfficiencyPct: 62,
    latencyMs: 14,
  },
  {
    model: "Aether-M2",
    computeLabel: "10²³ FLOP",
    relativeCompute: 50,
    perplexity: 6.1,
    tokenEfficiencyPct: 78,
    latencyMs: 19,
  },
  {
    model: "Aether-L4",
    computeLabel: "10²⁴ FLOP",
    relativeCompute: 75,
    perplexity: 4.2,
    tokenEfficiencyPct: 89,
    latencyMs: 24,
  },
  {
    model: "Aether-Omega",
    computeLabel: "10²⁵ FLOP",
    relativeCompute: 100,
    perplexity: 2.9,
    tokenEfficiencyPct: 96,
    latencyMs: 21,
  },
];

export const RESEARCH_MONOGRAPHS: ResearchMonograph[] = [
  {
    id: "mono-01",
    code: "TR-2026-01",
    category: "Interpretability",
    date: "November 2026",
    title: "Monosemantic Circuit Extraction via Hierarchical Sparse Dictionaries",
    authors: "AETHER Alignment Group",
    abstract:
      "We demonstrate how top-k sparse autoencoders trained across residual stream intersections disentangle polysemantic features into verifiably isolated causal sub-circuits.",
    equation: "min_{D, f} ||x - D f(x)||_2^2 + λ ||f(x)||_1,   s.t. ||d_i||_2 = 1",
    keyFinding: "Reduces polysemantic feature superposition overlap by 84% in illustrative probes.",
  },
  {
    id: "mono-02",
    code: "TR-2026-04",
    category: "Photonic Compute",
    date: "October 2026",
    title: "Coherent Silicon-Nitride Matrix Multiplication at Sub-Picojoule Scales",
    authors: "AETHER Optical Systems Lab",
    abstract:
      "Mach-Zehnder interferometer arrays multiplexed over 64 WDM channels perform passive linear attention projections directly in the optical domain prior to electronic quantization.",
    equation: "E_{op} ≈ (ħ ω) · N_{photons} / η_{det} ≤ 0.18 pJ / MAC",
    keyFinding: "Explores deterministic low-latency optical matrix routing in synthetic simulations.",
  },
  {
    id: "mono-03",
    code: "TR-2026-07",
    category: "World Models",
    date: "September 2026",
    title: "Symplectic Neural Integrators for Continuous Physical Trajectory Rollout",
    authors: "AETHER Dynamics Team",
    abstract:
      "Embedding Hamiltonian conservation directly into latent transition layers prevents energy drift over 10,000-step continuous physical simulation rollouts.",
    equation: "dq/dt = ∂H(q,p)/∂p,   dp/dt = -∂H(q,p)/∂q",
    keyFinding: "Maintains conservation error under 10⁻⁵ over long-horizon concept trajectories.",
  },
  {
    id: "mono-04",
    code: "TR-2026-11",
    category: "Alignment",
    date: "December 2026",
    title: "Certified Reasoning Boundaries Under Perturbed Multimodal Inputs",
    authors: "AETHER Safety & Verification Group",
    abstract:
      "Interval bound propagation combined with symbolic proof kernels certifies invariance across continuous visual noise perturbations in laboratory benchmarks.",
    equation: "∀ δ ∈ B_ε(x):  Verify(f_θ(x + δ)) ∈ S_{valid}",
    keyFinding: "Formal concept framework linking neural activation bounds to verifiable invariants.",
  },
];
