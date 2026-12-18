import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LaboratoryNav } from "@/components/layout/LaboratoryNav";
import { AetherFooter } from "@/components/layout/AetherFooter";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aether-concept.example"),
  title: {
    default: "AETHER Lab — Intelligence Has No Final Frontier.",
    template: "%s | AETHER Research Lab",
  },
  description:
    "Advanced AI research laboratory concept featuring interactive 3D procedural neural structures, GLSL optical manifolds, capability sandboxes, and photonic compute research.",
  openGraph: {
    title: "AETHER Lab — Cognitive Systems & Photonic Intelligence",
    description:
      "Explore an interactive 3D neural manifold, mechanistic interpretability probes, and photonic compute studies.",
    images: ["/images/aether-photonic-wafer.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-alabaster text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cobalt focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
        >
          Skip to Main Content
        </a>
        <SmoothScrollProvider>
          <LaboratoryNav />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <AetherFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
