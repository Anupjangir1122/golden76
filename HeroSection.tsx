"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={ref}
      id="overview"
      className="relative h-screen w-full overflow-hidden flex items-end"
    >
      {/* ── Atmospheric light leaks ─────────────────────────────────── */}
      <div
        className="glow-blob w-[600px] h-[600px] top-[-100px] left-[-150px] opacity-[0.07]"
        style={{ background: "#f97316" }}
      />
      <div
        className="glow-blob w-[500px] h-[500px] bottom-[-100px] right-[-100px] opacity-[0.06]"
        style={{ background: "#1e3a8a" }}
      />

      {/* ── Central hero image ──────────────────────────────────────── */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative w-full h-full animate-reveal-up">
          <div className="absolute inset-0 overflow-hidden img-hover-scale">
            <Image
              src="/hero.png"
              alt="Golden Torque Detailing Studio — luxury car editorial"
              fill
              priority
              className="object-cover object-center"
              style={{ filter: "contrast(1.1) brightness(0.85)" }}
            />
            {/* Dark gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-transparent" />
          </div>
        </div>
      </motion.div>

      {/* ── Massive display headline (bottom-left overlap) ──────────── */}
      <div className="relative z-10 w-full pb-10 px-6 md:px-16">
        <div className="max-w-[1440px] mx-auto flex items-end justify-between">
          {/* Giant heading */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="font-display font-bold uppercase leading-[0.85] tracking-tighter text-white"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(72px, 15vw, 240px)",
                letterSpacing: "-0.05em",
              }}
            >
              GOLDEN TORQUE
            </motion.h1>
          </div>

          {/* Small floating descriptor — right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
            className="hidden lg:block max-w-[260px] mb-4 text-right"
          >
            <p className="label-meta mb-3">PAINT PROTECTION</p>
            <p
              className="text-white/50 font-light leading-relaxed"
              style={{ fontSize: "0.875rem", lineHeight: "1.6" }}
            >
              Precision-engineered film. Self-healing topcoat. Invisible
              armour for the world&apos;s finest vehicles.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="label-meta">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
