"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const BLOCKS = [
  {
    num: "01",
    heading: "Engineering\nDefense",
    body: "Multi-layered polyurethane construction delivers impenetrable resistance against rock chips, road debris, UV degradation, and chemical attack. Every micron is calibrated for maximum impact energy absorption without compromising optical clarity.",
    link: "Explore the technology",
  },
  {
    num: "02",
    heading: "Self-Healing\nIntelligence",
    body: "Our thermo-reactive topcoat actively responds to heat — ambient or applied — triggering molecular realignment that erases micro-scratches and swirl marks within seconds. The surface returns to a factory-pristine state, mile after mile.",
    link: "See it in action",
  },
  {
    num: "03",
    heading: "Invisible\nArmour",
    body: "At 99.6% optical clarity, Golden Torque PPF is effectively invisible. It enhances colour depth and gloss level rather than diminishing it, with zero orange-peel texture and industry-leading resistance to yellowing over a 10-year lifespan.",
    link: "View the specs",
  },
];

export default function EditorialContent() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      id="process"
      ref={ref}
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {BLOCKS.map((block, i) => (
          <EditorialBlock key={block.num} block={block} index={i} />
        ))}
      </div>
    </section>
  );
}

function EditorialBlock({
  block,
  index,
}: {
  block: (typeof BLOCKS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="grid grid-cols-12 border-b py-14 md:py-20"
      style={{ columnGap: "2rem", borderColor: "var(--border)" }}
    >
      {/* Number — col 1-3 on desktop, full width on mobile */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="col-span-12 md:col-span-3 mb-4 md:mb-0"
      >
        <span
          className="font-display font-bold text-white/10 leading-none tracking-tighter"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 8vw, 120px)",
            letterSpacing: "-0.05em",
          }}
        >
          {block.num}
        </span>
      </motion.div>

      {/* Content — full width on mobile, col 5-12 on desktop */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="col-span-12 md:col-start-5 md:col-span-8 flex flex-col gap-6"
      >
        <h2
          className="font-display font-bold text-white leading-tight uppercase tracking-tighter"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 60px)",
            letterSpacing: "-0.04em",
            whiteSpace: "pre-line",
          }}
        >
          {block.heading}
        </h2>

        <p
          className="text-white/50 font-light leading-relaxed"
          style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.125rem)", lineHeight: "1.65", maxWidth: "65ch" }}
        >
          {block.body}
        </p>

        <a href="#" className="explore-link text-white w-fit mt-2">
          {block.link}
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </div>
  );
}
