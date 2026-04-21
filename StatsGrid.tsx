"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { label: "Film Thickness", value: "8 MIL", sub: "Military-grade polyurethane" },
  { label: "Self-Healing Time", value: "< 60s", sub: "At 60°C activation" },
  { label: "Optical Clarity", value: "99.6%", sub: "Certified light transmission" },
  { label: "Warranty", value: "10 YRS", sub: "Comprehensive coverage" },
];

export default function StatsGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="technology"
      ref={ref}
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
              }}
              className="py-10 px-6 border-r last:border-r-0 border-b md:border-b-0"
              style={{ borderColor: "var(--border)" }}
            >
              <p className="label-meta mb-4">{stat.label}</p>
              <p
                className="font-display font-bold text-white text-2xl mb-1 tracking-tighter"
                style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
              >
                {stat.value}
              </p>
              <p className="text-white/30 text-xs leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
