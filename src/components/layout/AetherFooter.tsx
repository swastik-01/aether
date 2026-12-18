import Link from "next/link";

export function AetherFooter() {
  return (
    <footer className="border-t border-ink/10 bg-alabaster-soft px-5 py-16 pb-24 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 border-b border-ink/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-2xl font-semibold tracking-[0.22em]">
              AETHER
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-graphite">
              Intelligence has no final frontier. Independent research study
              investigating continuous Riemannian neural manifolds, sparse
              monosemantic circuits, and coherent optical compute.
            </p>
            <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
              ZÜRICH · CAMBRIDGE · KYOTO
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
              Research Modules
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
              <li>
                <Link href="/#topology" className="hover:text-cobalt">
                  3D Procedural Neural Lattice
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="hover:text-cobalt">
                  Interactive Capability Sandbox
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-cobalt">
                  Published Technical Monographs
                </Link>
              </li>
              <li>
                <Link href="/compute" className="hover:text-cobalt">
                  Photonic Hardware & Concept Notes
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite">
              Principles
            </div>
            <ul className="mt-4 space-y-2 font-mono text-xs text-ink/80">
              <li>Deterministic Verification</li>
              <li>Zero-Drift World Models</li>
              <li>Sub-pJ Optical Interconnects</li>
              <li>Open Scientific Inquiry</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite sm:flex-row">
          <p>
            AETHER RESEARCH LAB — Original Portfolio Concept Study (Fictional
            AI Laboratory).
          </p>
          <p>All scaling curves and telemetry probes are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
