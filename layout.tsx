import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golden Torque Detailing Studio | Protection Perfected",
  description:
    "High-end paint protection film engineered for a world that never stops. Flagship gloss, self-healing topcoat, optically clear finish.",
  keywords: ["PPF", "paint protection film", "car wrap", "luxury detailing", "Golden Torque", "detailing studio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        {/* ── Viewport & PWA ────────────────────────────────────────── */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#050505" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Golden Torque" />
        <meta name="format-detection" content="telephone=no" />

        {/* ── PWA Manifest ──────────────────────────────────────────── */}
        <link rel="manifest" href="/manifest.json" />

        {/* ── Icons ─────────────────────────────────────────────────── */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />

        {/* ── Preconnects ───────────────────────────────────────────── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />

        {/* ── Inter (Google Fonts) ──────────────────────────────────── */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&display=swap"
          rel="stylesheet"
        />

        {/* ── Clash Display (Fontshare) ─────────────────────────────── */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#050505] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
