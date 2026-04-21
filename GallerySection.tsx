"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";

export default function GallerySection() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const smallRef = useRef<HTMLDivElement>(null);
  const smallInView = useInView(smallRef, { once: true, margin: "-80px" });

  return (
    <section id="work" className="border-t" style={{ borderColor: "var(--border)" }}>

      {/* ── Full-width parallax banner ───────────────────────────────── */}
      <div
        ref={parallaxRef}
        className="relative overflow-hidden"
        style={{ aspectRatio: "21/9" }}
      >
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-[-10%] w-[120%] h-[120%]"
        >
          <Image
            src="/gallery-wide.png"
            alt="PPF application craftsmanship"
            fill
            className="object-cover object-center"
            style={{ filter: "contrast(1.15) brightness(0.75)" }}
          />
        </motion.div>

        {/* overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/50 to-transparent pointer-events-none" />

        {/* Section label top-left */}
        <div className="absolute top-8 left-8 md:left-16">
          <p className="label-meta">The Craft</p>
        </div>
      </div>

      {/* ── Side-by-side gallery ─────────────────────────────────────── */}
      <div
        ref={smallRef}
        className="max-w-[1440px] mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={smallInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="gallery-item"
          style={{ aspectRatio: "4/3", borderRadius: "var(--radius)", position: "relative" }}
        >
          <Image
            src="/gallery-detail.png"
            alt="Car detail editorial photography"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover img-hover-scale"
            style={{ filter: "grayscale(20%) contrast(1.1)" }}
          />
          <div className="gallery-overlay" />
          <div className="gallery-caption">
            <p className="label-meta text-white">Headlight Detail — Studio 04</p>
          </div>
        </motion.div>

        {/* Card 2 — text card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={smallInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="relative flex flex-col justify-end p-10 border"
          style={{
            aspectRatio: "4/3",
            borderColor: "var(--border)",
            borderRadius: "var(--radius)",
          }}
        >
          {/* Glow */}
          <div
            className="glow-blob w-[300px] h-[300px] bottom-[-80px] right-[-80px] opacity-[0.08]"
            style={{ background: "#1e3a8a" }}
          />

          <p className="label-meta mb-6">Editorial Note</p>
          <blockquote
            className="font-display font-medium text-white leading-tight tracking-tighter mb-8"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(24px, 2.5vw, 36px)",
              letterSpacing: "-0.04em",
            }}
          >
            &ldquo;The surface should feel like you could reach through it to
            the paint beneath — and that is exactly what we built.&rdquo;
          </blockquote>
          <p className="label-meta">— Golden Torque Design Lead</p>
        </motion.div>
      </div>
    </section>
  );
}
