"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle, Loader2 } from "lucide-react";

const SERVICES = [
  "PPF Wrap",
  "Ceramic Coating",
  "Graphene Coating",
  "Paint Correction",
  "Underbody Clean",
  "Window Tinting",
  "Interior Detailing",
  "Exterior Detail",
  "Vinyl Wrap",
  "Headlight Restoration",
  "Other / Full Package",
];

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: "",
  });
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setErrors({});

    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setState("success");
      setForm({ name: "", email: "", phone: "", vehicle: "", service: "", message: "" });
    } else {
      setState("error");
      if (data.errors) setErrors(data.errors);
    }
  }

  return (
    <section id="contact" ref={ref} className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* ── Left — copy ─────────────────────────────────────────── */}
          <div className="flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="label-meta mb-8"
              >
                Book a service
              </motion.p>

              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%", opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                  className="font-display font-bold uppercase leading-none tracking-tighter text-white"
                  style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 96px)", letterSpacing: "-0.05em" }}
                >
                  Get a
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%", opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
                  className="font-display font-bold uppercase leading-none tracking-tighter text-white mb-10"
                  style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6vw, 96px)", letterSpacing: "-0.05em" }}
                >
                  Quote
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
                className="text-white/40 font-light leading-relaxed max-w-[46ch]"
                style={{ fontSize: "1rem", lineHeight: "1.7" }}
              >
                Tell us about your vehicle and which service you're interested in.
                We respond to every enquiry within 24 hours with a detailed, no-obligation quote.
              </motion.p>
            </div>

            {/* Contact detail */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="mt-16 pt-8 border-t"
              style={{ borderColor: "var(--border)" }}
            >
              <p className="label-meta mb-3">Or email us directly</p>
              <a
                href="mailto:hello@goldentorque.com"
                className="explore-link text-white text-base"
              >
                hello@goldentorque.com
                <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </div>

          {/* ── Right — form ────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-6 border py-16 px-10"
                  style={{ borderColor: "var(--border)", borderRadius: "var(--radius)" }}
                >
                  <CheckCircle size={40} className="text-white/60" />
                  <div>
                    <h3
                      className="font-display font-bold text-white uppercase tracking-tighter mb-3"
                      style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 2.5vw, 32px)", letterSpacing: "-0.04em" }}
                    >
                      Quote Received
                    </h3>
                    <p className="text-white/40 font-light" style={{ lineHeight: "1.7" }}>
                      Thank you. We'll review your request and get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setState("idle")}
                    className="label-meta border-b border-white/30 hover:border-white/70 transition-colors pb-0.5"
                  >
                    Submit another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-0"
                >
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                    <FormField label="Full Name *" error={errors.name?.[0]}>
                      <input
                        id="contact-name"
                        required
                        placeholder="James Whitfield"
                        value={form.name}
                        onChange={update("name")}
                        className="gt-input"
                      />
                    </FormField>
                    <FormField label="Email *" error={errors.email?.[0]} right>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="james@example.com"
                        value={form.email}
                        onChange={update("email")}
                        className="gt-input"
                      />
                    </FormField>
                  </div>

                  {/* Phone + Vehicle */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                    <FormField label="Phone" error={errors.phone?.[0]}>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={update("phone")}
                        className="gt-input"
                      />
                    </FormField>
                    <FormField label="Vehicle" error={errors.vehicle?.[0]} right>
                      <input
                        id="contact-vehicle"
                        placeholder="2023 Porsche 911 GT3"
                        value={form.vehicle}
                        onChange={update("vehicle")}
                        className="gt-input"
                      />
                    </FormField>
                  </div>

                  {/* Service */}
                  <FormField label="Service Required *" error={errors.service?.[0]}>
                    <select
                      id="contact-service"
                      required
                      value={form.service}
                      onChange={update("service")}
                      className="gt-input"
                      style={{ cursor: "pointer" }}
                    >
                      <option value="" disabled>Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </FormField>

                  {/* Message */}
                  <FormField label="Additional Notes" error={errors.message?.[0]}>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Tell us anything else — special requirements, timeline, etc."
                      value={form.message}
                      onChange={update("message")}
                      className="gt-input resize-none"
                    />
                  </FormField>

                  {state === "error" && !Object.keys(errors).length && (
                    <p className="text-red-400/80 text-xs px-6 pb-4 label-meta">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  {/* Submit */}
                  <div className="px-6 pt-6 pb-2">
                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={state === "loading"}
                      className="w-full flex items-center justify-center gap-3 border border-white/20 py-4 font-display font-bold text-white uppercase tracking-tighter transition-all duration-300 hover:bg-white hover:text-black disabled:opacity-50"
                      style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", borderRadius: "var(--radius)" }}
                    >
                      {state === "loading" ? (
                        <><Loader2 size={16} className="animate-spin" /> Sending…</>
                      ) : (
                        <>Send Enquiry <ArrowUpRight size={16} /></>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  error,
  right,
  children,
}: {
  label: string;
  error?: string;
  right?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-col border-t px-6 py-5"
      style={{
        borderColor: "var(--border)",
        borderLeft: right ? "1px solid var(--border)" : undefined,
      }}
    >
      <label className="label-meta mb-3">{label}</label>
      {children}
      {error && <p className="text-red-400/80 text-[10px] mt-1.5 tracking-wide">{error}</p>}
    </div>
  );
}
