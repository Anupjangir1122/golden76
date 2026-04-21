"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STEPS = [
  {
    num: "I",
    heading: "Consultation",
    body: "Every vehicle is assessed in person or via photos. We discuss your goals, inspect current paint condition, and recommend the optimal protection package. No upsell pressure — only honest advice.",
  },
  {
    num: "II",
    heading: "Decontamination",
    body: "A full multi-stage decontamination wash removes iron fallout, tar, bonded contamination, and factory defects. The surface is brought to a clinically clean state before any product touches the paint.",
  },
  {
    num: "III",
    heading: "Paint Correction",
    body: "Where required, machine polishing eliminates swirl marks, scratches, and water spots under calibrated lighting. We measure gloss levels before and after — every session is documented.",
  },
  {
    num: "IV",
    heading: "Application",
    body: "PPF, ceramic, or graphene coating is applied in our controlled studio environment — dust-free, humidity-controlled, and temperature-regulated to ensure a flawless, bubble-free bond every time.",
  },
  {
    num: "V",
    heading: "Quality Control",
    body: "A final inspection under studio lighting confirms edge-to-edge coverage, zero lifting, and perfect optical clarity. You receive a full service report with product codes, cure times, and aftercare instructions.",
  },
];

export default function ProcessSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="process" className="border-t" style={{ borderColor: "var(--border)" }}>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <div
        ref={headerRef}
        className="max-w-[1440px] mx-auto px-6 md:px-16 pt-20 pb-16 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="label-meta mb-6"
            >
              How it works
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={headerInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="font-display font-bold uppercase leading-none tracking-tighter text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(48px, 6vw, 96px)",
                  letterSpacing: "-0.05em",
                }}
              >
                The Process
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="text-white/40 font-light md:text-right max-w-[380px]"
            style={{ fontSize: "0.95rem", lineHeight: "1.7" }}
          >
            From first contact to final inspection — every step is deliberate,
            documented, and held to a standard most studios cannot match.
          </motion.p>
        </div>
      </div>

      {/* ── Process steps ────────────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {STEPS.map((step, i) => (
          <ProcessStep key={step.num} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 * index }}
      className="group border-b py-8 md:py-12 transition-colors duration-300 hover:bg-white/[0.015]"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Mobile: stacked. Desktop: 3-col grid */}
      <div
        className="flex flex-col md:grid gap-4 md:gap-8"
        style={{ gridTemplateColumns: "80px 1fr 1fr" }}
      >
        {/* Roman numeral + heading row on mobile */}
        <div className="flex items-center gap-4 md:block">
          <span
            className="font-display font-bold text-white/15 group-hover:text-white/25 transition-colors duration-500 shrink-0"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 2vw, 28px)", letterSpacing: "-0.03em" }}
          >
            {step.num}
          </span>
          {/* Heading inline on mobile, separate column on desktop */}
          <h3
            className="md:hidden font-display font-bold text-white uppercase leading-tight tracking-tighter"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 5vw, 28px)", letterSpacing: "-0.04em" }}
          >
            {step.heading}
          </h3>
        </div>

        {/* Heading — desktop only */}
        <div className="hidden md:flex items-start">
          <h3
            className="font-display font-bold text-white uppercase leading-tight tracking-tighter"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.5vw, 36px)", letterSpacing: "-0.04em" }}
          >
            {step.heading}
          </h3>
        </div>

        {/* Body text */}
        <div className="flex items-start">
          <p
            className="text-white/40 font-light leading-relaxed"
            style={{ fontSize: "0.925rem", lineHeight: "1.7", maxWidth: "55ch" }}
          >
            {step.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
