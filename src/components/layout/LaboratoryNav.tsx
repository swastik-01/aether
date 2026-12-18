"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const TOP_LINKS = [
  { label: "Topology", href: "/#topology" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Publications", href: "/research" },
  { label: "Compute", href: "/compute" },
];

const CHAPTER_DOCK = [
  { code: "I", label: "Neural Topology", href: "/#topology" },
  { code: "II", label: "Capability Sandbox", href: "/#capabilities" },
  { code: "III", label: "Scaling Laws", href: "/#scaling" },
  { code: "IV", label: "Monographs", href: "/#monographs" },
];

export function LaboratoryNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-alabaster/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3" aria-label="AETHER Home">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cobalt/40 bg-cobalt-soft font-mono text-[11px] font-semibold text-cobalt">
              Æ
            </span>
            <div>
              <div className="font-display text-lg font-semibold tracking-[0.22em] text-ink">
                AETHER
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-graphite">
                Cognitive Research Lab
              </div>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            {TOP_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active ? "font-semibold text-cobalt" : "text-graphite hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt-soft/70 px-3 py-1 font-mono text-[10px] text-cobalt lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
              <span>MANIFOLD COHERENT</span>
            </div>

            <Link
              href="/#monographs"
              className="hidden rounded-full bg-ink px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster transition-colors hover:bg-cobalt sm:inline-flex"
            >
              Fellowship
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-controls="aether-mobile-nav"
              aria-label={drawerOpen ? "Close Menu" : "Open Menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink md:hidden"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Floating Glass Capsule Dock (Home Only, Desktop) */}
      {pathname === "/" && (
        <nav
          aria-label="Research Chapters Quick Jump"
          className="quartz-surface fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full px-2.5 py-1.5 md:flex"
        >
          {CHAPTER_DOCK.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite transition-colors hover:bg-cobalt-soft hover:text-cobalt"
            >
              <span className="mr-1.5 text-cobalt">{item.code}.</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      )}

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="aether-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-alabaster px-6 pb-10 pt-24 text-ink md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {TOP_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="border-b border-ink/10 pb-4 font-display text-2xl font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#monographs"
                onClick={() => setDrawerOpen(false)}
                className="border-b border-ink/10 pb-4 font-display text-2xl font-medium text-cobalt"
              >
                Visiting Fellowship
              </Link>
            </nav>

            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-graphite">
              AETHER Lab · Concept Artificial Intelligence Research Study
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
