import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Photonic Compute",
  description:
    "Optical silicon-nitride tensor substrate and portfolio concept provenance for AETHER Research Lab.",
};

export default function ComputePage() {
  return (
    <div className="lab-dots bg-alabaster px-5 pb-24 pt-28 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-ink/10 pb-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-cobalt">
            Hardware Substrate · Coherent Optics
          </div>
          <h1 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-6xl">
            Computation at the{" "}
            <span className="font-medium text-cobalt">speed of light.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite sm:text-base">
            AETHER investigates passive silicon-nitride waveguide interference
            arrays to replace energy-bound copper interconnects inside dense
            attention matrix multiplications.
          </p>

          <div className="mt-8 rounded-2xl border border-cobalt/30 bg-cobalt-soft/50 p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cobalt">
              Portfolio Concept Work Attribution
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/85">
              AETHER Research Lab is an original AI research institute digital
              experience concept crafted to showcase procedural 3D neural
              topology, custom GLSL Fresnel shaders, interactive interpretability
              demos, and scientific data visualization. All model numbers,
              perplexity measurements, and photonic metrics are illustrative
              concept material.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="quartz-surface overflow-hidden rounded-3xl p-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src="/images/aether-photonic-wafer.jpg"
                alt="Silicon photonic neural waveguide wafer"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                WDM Ring Resonator Array
              </div>
              <h2 className="mt-1 font-display text-2xl font-medium">
                64-Channel Optical Multiplexing
              </h2>
              <p className="mt-2 text-sm text-graphite">
                Concurrent wavelength modulation encodes parallel attention
                heads across single microscopic glass waveguides without
                capacitive wire heat.
              </p>
            </div>
          </div>

          <div className="quartz-surface overflow-hidden rounded-3xl p-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src="/images/aether-optics-caustic.jpg"
                alt="Translucent quartz lenses refracting electric cobalt beam"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cobalt">
                Refractive Routing Bench
              </div>
              <h2 className="mt-1 font-display text-2xl font-medium">
                Zero-Contention Optical Routing
              </h2>
              <p className="mt-2 text-sm text-graphite">
                Coherent phase shifts perform dot-product weights passively
                before low-power CMOS photodetectors digitize token outputs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/#topology"
            className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white hover:bg-ink"
          >
            <span>Return to 3D Neural Lattice</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
