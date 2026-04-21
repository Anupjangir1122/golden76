"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* ─── Service Data ──────────────────────────────────────────────────────── */
const SERVICES = [
  {
    id: "01",
    name: "PPF Wrap",
    tagline: "Paint Protection Film",
    desc: "Full or partial body application of self-healing polyurethane film. Rock chips, road debris, chemical etching — permanently defeated. Available in gloss, matte, and satin finishes. Custom panel coverage on request.",
    details: ["8-mil military-grade film", "Self-healing topcoat", "10-year warranty", "Gloss / Matte / Satin"],
  },
  {
    id: "02",
    name: "Ceramic Coating",
    tagline: "Nano-Ceramic Shield",
    desc: "Professional SiO₂ nano-ceramic coating bonded permanently to the clear coat. Achieves 9H hardness, extreme hydrophobic repellency, and a depth of gloss beyond any wax or sealant. Single and multi-layer packages available.",
    details: ["9H surface hardness", "Hydrophobic nano-layer", "UV & oxidation shield", "3–5 year durability"],
  },
  {
    id: "03",
    name: "Graphene Coating",
    tagline: "Next-Gen Protection",
    desc: "Graphene-infused ceramic formula delivers superior scratch resistance, lower water spot tendency, and enhanced thermal dissipation versus standard ceramic. The pinnacle of surface protection technology available today.",
    details: ["Enhanced scratch resistance", "Low water-spot tendency", "Heat dissipation layer", "5-year durability"],
  },
  {
    id: "04",
    name: "Paint Correction",
    tagline: "Surface Perfection",
    desc: "Machine polishing to remove swirl marks, holograms, water spots, and light scratches. Available as single-stage (light defect removal) or two-stage (full decontamination and correction). Guaranteed clarity before any coating.",
    details: ["Single & dual stage", "Swirl / scratch removal", "Pre-coating prep", "Gloss measurement report"],
  },
  {
    id: "05",
    name: "Underbody Clean",
    tagline: "Hidden Protection",
    desc: "High-pressure underbody flush, degreasing, and corrosion-inhibiting stone chip coating applied to the underside, wheel arches, and sills. Essential for long-term structural health, especially in harsh climates.",
    details: ["Pressure flush & degrease", "Stone chip coating", "Wheel arch protection", "Rust-inhibitor treatment"],
  },
  {
    id: "06",
    name: "Window Tinting",
    tagline: "Ceramic Film",
    desc: "Ceramic window film installation rejecting up to 99% UV and 60% infrared heat. Enhances cabin privacy, reduces interior fade, and significantly lowers interior temperatures — without affecting signal reception.",
    details: ["99% UV rejection", "60% IR heat reduction", "Carbon & ceramic grades", "Signal transparent"],
  },
  {
    id: "07",
    name: "Interior Detailing",
    tagline: "Cabin Renewal",
    desc: "Deep extraction cleaning of seats, carpets, and headliner. Leather conditioning, plastic restoration, and fragrance neutralisation. Optional fabric protection spray applied post-clean for long-term repellency.",
    details: ["Steam & extraction clean", "Leather conditioning", "Odour neutralisation", "Fabric protection coat"],
  },
  {
    id: "08",
    name: "Exterior Detail",
    tagline: "Full Decontamination",
    desc: "Foam pre-soak, iron fallout removal, clay bar decontamination, tar removal, and a two-bucket safe wash. Finished with a sealant protection layer. The correct foundation for every vehicle before any enhancement.",
    details: ["Iron fallout treatment", "Clay bar decon", "Safe two-bucket wash", "Sealant finish"],
  },
  {
    id: "09",
    name: "Vinyl Wrap",
    tagline: "Total Transformation",
    desc: "Full and partial vehicle vinyl wrapping in any colour or finish imaginable — gloss, satin, matte, chrome, brushed metal, and colour-shift. Fully reversible and provides a base layer of paint protection during coverage.",
    details: ["1000+ colour options", "Full & partial wrap", "Reversible & non-destructive", "Design consultation"],
  },
  {
    id: "10",
    name: "Headlight Restoration",
    tagline: "Clarity Renewed",
    desc: "Multi-stage wet sanding and polishing of oxidised, yellowed, or hazed headlight lenses, followed by a UV-stable sealant coat to prevent rapid re-yellowing. Restores original optical clarity and legal road compliance.",
    details: ["Wet sand & machine polish", "UV sealant topcoat", "Before/after documentation", "Single or pair"],
  },
];

/* ─── Featured highlight (top of section) ───────────────────────────────── */
const FEATURED = [
  { stat: "10+", label: "Services offered" },
  { stat: "500+", label: "Vehicles detailed" },
  { stat: "10yr", label: "PPF warranty" },
  { stat: "9H", label: "Ceramic hardness" },
];

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  /* Parallax for the backdrop image */
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: imgProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(imgProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="services" className="border-t" style={{ borderColor: "var(--border)" }}>

      {/* ── Section header ───────────────────────────────────────────── */}
      <div
        ref={headerRef}
        className="max-w-[1440px] mx-auto px-6 md:px-16 py-20 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          {/* Left — label + heading */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="label-meta mb-6"
            >
              What we do
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={headerInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                className="font-display font-bold uppercase leading-none tracking-tighter text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(48px, 7vw, 110px)",
                  letterSpacing: "-0.05em",
                }}
              >
                Our
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={headerInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
                className="font-display font-bold uppercase leading-none tracking-tighter text-white"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(48px, 7vw, 110px)",
                  letterSpacing: "-0.05em",
                }}
              >
                Services
              </motion.h2>
            </div>
          </div>

          {/* Right — intro copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="text-white/45 font-light max-w-[420px] md:text-right"
            style={{ fontSize: "1.05rem", lineHeight: "1.65" }}
          >
            Every service at Golden Torque is performed by certified technicians
            using professional-grade materials. Precision, not shortcuts — on every vehicle, every time.
          </motion.p>
        </div>

        {/* Featured stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-16 border-t" style={{ borderColor: "var(--border)" }}>
          {FEATURED.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.4 + i * 0.08 }}
              className="pt-8 pr-8"
            >
              <p
                className="font-display font-bold text-white tracking-tighter mb-1"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3vw, 44px)", letterSpacing: "-0.04em" }}
              >
                {f.stat}
              </p>
              <p className="label-meta">{f.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Services grid ────────────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} index={i} />
          ))}
        </div>
      </div>

      {/* ── Services backdrop image ────────────────────────────────── */}
      <div ref={imgRef} className="relative overflow-hidden border-t" style={{ aspectRatio: "21/9", borderColor: "var(--border)" }}>
        <motion.div
          style={{ y: imgY }}
          className="absolute inset-[-10%] w-[120%] h-[120%]"
        >
          <Image
            src="/services-backdrop.png"
            alt="Golden Torque Detailing Studio — professional ceramic coating application"
            fill
            sizes="100vw"
            className="object-cover object-center"
            style={{ filter: "contrast(1.1) brightness(0.7)" }}
          />
        </motion.div>

        {/* Text overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent pointer-events-none" />
        <div className="absolute bottom-10 left-6 md:left-16 right-6 md:right-16 flex items-end justify-between">
          <p className="label-meta">The Studio</p>
          <p
            className="font-display font-bold text-white uppercase tracking-tighter text-right hidden md:block"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 2.5vw, 36px)", letterSpacing: "-0.04em" }}
          >
            Every detail, deliberate.
          </p>
        </div>
      </div>

    </section>
  );
}

/* ─── Individual service card ─────────────────────────────────────────── */
function ServiceCard({
  svc,
  index,
}: {
  svc: (typeof SERVICES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const isRightCol = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 2) * 0.1,
      }}
      className="group relative flex flex-col justify-between p-8 md:p-10 border-t transition-colors duration-300 hover:bg-white/[0.02]"
      style={{
        borderColor: "var(--border)",
        borderRight: isRightCol ? "none" : "1px solid var(--border)",
        minHeight: "320px",
      }}
    >
      {/* Top row — number + tag */}
      <div className="flex items-start justify-between mb-8">
        <span
          className="font-display font-bold text-white/10 leading-none tracking-tighter transition-colors duration-300 group-hover:text-white/20"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 72px)", letterSpacing: "-0.05em" }}
        >
          {svc.id}
        </span>
        <span className="label-meta text-right">{svc.tagline}</span>
      </div>

      {/* Service name */}
      <h3
        className="font-display font-bold text-white uppercase leading-tight tracking-tighter mb-4 transition-transform duration-700 group-hover:translate-x-1"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(22px, 2.5vw, 36px)",
          letterSpacing: "-0.04em",
        }}
      >
        {svc.name}
      </h3>

      {/* Description */}
      <p
        className="text-white/40 font-light leading-relaxed mb-8 flex-1"
        style={{ fontSize: "0.9rem", lineHeight: "1.7", maxWidth: "52ch" }}
      >
        {svc.desc}
      </p>

      {/* Detail chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {svc.details.map((d) => (
          <span
            key={d}
            className="label-meta border px-3 py-1.5 text-white/30 transition-colors duration-300 group-hover:text-white/50 group-hover:border-white/15"
            style={{ borderColor: "var(--border)", borderRadius: "var(--radius)" }}
          >
            {d}
          </span>
        ))}
      </div>

      {/* Explore link */}
      <a href="#contact" className="explore-link text-white w-fit">
        Enquire
        <ArrowUpRight size={13} />
      </a>

      {/* Bottom-right corner accent line on hover */}
      <div
        className="absolute bottom-0 left-0 h-px bg-white/0 group-hover:bg-white/15 transition-all duration-700 w-0 group-hover:w-full"
      />
    </motion.div>
  );
}
