"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SOCIAL_LINKS = ["Instagram", "LinkedIn", "YouTube", "Twitter"];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t"
      style={{ background: "var(--bg-footer)", borderColor: "var(--border)" }}
    >
      {/* Atmospheric light leaks */}
      <div
        className="glow-blob w-[700px] h-[700px] bottom-[-200px] left-[-200px] opacity-[0.06]"
        style={{ background: "#f97316" }}
      />
      <div
        className="glow-blob w-[600px] h-[600px] top-[-150px] right-[-200px] opacity-[0.05]"
        style={{ background: "#1e3a8a" }}
      />

      {/* Ghost brand mark watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none leading-none font-display font-bold uppercase tracking-tighter text-white overflow-hidden whitespace-nowrap"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(80px, 18vw, 260px)",
          letterSpacing: "-0.05em",
          opacity: 0.04,
          bottom: "-2vw",
        }}
        aria-hidden="true"
      >
        GOLDEN TORQUE
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-16 py-24 flex flex-col items-center text-center gap-12">
        {/* CTA label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="label-meta"
        >
          Start a project
        </motion.p>

        {/* Primary CTA — email */}
        <motion.a
          href="mailto:hello@goldentorque.com"
          id="footer-email-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="footer-cta font-display font-bold text-white uppercase tracking-tighter leading-none"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 5vw, 72px)",
            letterSpacing: "-0.04em",
          }}
        >
          hello@goldentorque.com
        </motion.a>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="w-full h-px"
          style={{ background: "var(--border)", originX: 0 }}
        />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          className="w-full flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Copyright */}
          <p className="label-meta">
            © {new Date().getFullYear()} Golden Torque Detailing Studio. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-8">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s}
                href="#"
                className="label-meta hover:text-white/70 transition-colors"
              >
                {s}
              </a>
            ))}
          </div>

          {/* Right tag */}
          <p className="label-meta">Protection Perfected.</p>
        </motion.div>
      </div>
    </footer>
  );
}
