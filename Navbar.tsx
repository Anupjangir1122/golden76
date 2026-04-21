"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { X, Menu } from "lucide-react";

const NAV_LINKS = ["Services", "Process", "Work", "Contact"];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ mixBlendMode: menuOpen ? "normal" : "difference" }}
        className="fixed top-0 inset-x-0 z-50 h-[70px] md:h-[100px] flex items-center"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 md:px-16 flex items-center justify-between">
          {/* Brand mark */}
          <Link
            href="/"
            id="nav-brand"
            onClick={closeMenu}
            className="font-display text-white font-bold tracking-tighter leading-none hover:opacity-80 transition-opacity"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(14px, 3vw, 18px)" }}
          >
            GOLDEN TORQUE
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link}
                id={`nav-link-${link.toLowerCase()}`}
                href={`#${link.toLowerCase()}`}
                className="label-meta text-white hover:opacity-60 transition-opacity"
              >
                {link}
              </Link>
            ))}
            <Link
              href="#contact"
              id="nav-contact-cta"
              className="text-white border border-white/20 px-5 py-2 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-white hover:text-black"
              style={{ borderRadius: "9999px" }}
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            id="nav-mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center w-10 h-10 text-white tap-highlight-none"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Scroll line */}
        {scrolled && !menuOpen && (
          <motion.div
            className="absolute bottom-0 left-0 h-px bg-white/10 w-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ originX: 0 }}
          />
        )}
      </motion.nav>

      {/* ── Mobile Full-Screen Menu ─────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col pt-[70px]"
            style={{ background: "#050505" }}
          >
            <nav className="flex flex-col flex-1 px-6 pt-10 pb-10 overflow-y-auto">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Link
                    href={`#${link.toLowerCase()}`}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-6 font-display font-bold text-white uppercase tracking-tighter"
                    style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 8vw, 40px)", letterSpacing: "-0.04em" }}
                  >
                    {link}
                    <span className="label-meta text-white/30">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10"
              >
                <Link
                  href="#contact"
                  id="mobile-nav-cta"
                  onClick={closeMenu}
                  className="block w-full text-center border border-white/20 py-4 font-display font-bold text-white uppercase tracking-tighter transition-all duration-300 active:bg-white active:text-black"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", borderRadius: "var(--radius)" }}
                >
                  Get a Quote
                </Link>
              </motion.div>

              {/* Bottom meta */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto pt-10"
              >
                <p className="label-meta">hello@goldentorque.com</p>
                <p className="label-meta mt-2">© {new Date().getFullYear()} Golden Torque Detailing Studio</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
