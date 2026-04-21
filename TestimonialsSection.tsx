"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, Loader2, CheckCircle, X } from "lucide-react";

type Testimonial = {
  id: number;
  name: string;
  vehicle: string | null;
  service: string | null;
  rating: number;
  body: string;
  createdAt: string;
};

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then(setTestimonials)
      .catch(console.error);
  }, []);

  return (
    <section id="reviews" ref={ref} className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-20">

        {/* Header */}
        <div className="flex items-end justify-between mb-16 border-b pb-12" style={{ borderColor: "var(--border)" }}>
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="label-meta mb-6"
            >
              Client stories
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                className="font-display font-bold uppercase leading-none tracking-tighter text-white"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5.5vw, 80px)", letterSpacing: "-0.05em" }}
              >
                Testimonials
              </motion.h2>
            </div>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            onClick={() => setShowForm(true)}
            id="testimonial-submit-btn"
            className="hidden md:flex items-center gap-2 border border-white/15 px-6 py-3 label-meta text-white hover:bg-white hover:text-black transition-all duration-300"
            style={{ borderRadius: "var(--radius)" }}
          >
            Share your experience
          </motion.button>
        </div>

        {/* Cards */}
        {testimonials.length === 0 ? (
          <p className="label-meta text-center py-12">No reviews yet — be the first.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} t={t} index={i} inView={inView} />
            ))}
          </div>
        )}

        {/* Mobile CTA */}
        <div className="mt-10 flex md:hidden">
          <button
            onClick={() => setShowForm(true)}
            className="border border-white/15 px-6 py-3 label-meta text-white hover:bg-white hover:text-black transition-all duration-300 w-full"
            style={{ borderRadius: "var(--radius)" }}
          >
            Share your experience
          </button>
        </div>
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {showForm && (
          <ReviewModal
            onClose={() => setShowForm(false)}
            onSuccess={(t) => {
              setTestimonials((prev) => [...prev]);
              setShowForm(false);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= rating ? "text-white fill-white" : "text-white/20"}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, index, inView }: { t: Testimonial; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      className="flex flex-col justify-between p-8 border-t border-r last:border-r-0"
      style={{ borderColor: "var(--border)" }}
    >
      <div>
        <StarRating rating={t.rating} />
        <blockquote
          className="text-white/70 font-light leading-relaxed mb-8"
          style={{ fontSize: "0.95rem", lineHeight: "1.75" }}
        >
          &ldquo;{t.body}&rdquo;
        </blockquote>
      </div>

      <div>
        <p className="text-white font-medium text-sm mb-1">{t.name}</p>
        {t.vehicle && <p className="label-meta">{t.vehicle}</p>}
        {t.service && <p className="label-meta mt-1">{t.service}</p>}
      </div>
    </motion.div>
  );
}

type ReviewModalProps = { onClose: () => void; onSuccess: (t: Testimonial) => void };

function ReviewModal({ onClose, onSuccess }: ReviewModalProps) {
  const [form, setForm] = useState({ name: "", vehicle: "", service: "", rating: 5, body: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: k === "rating" ? Number(e.target.value) : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(5,5,5,0.85)", backdropFilter: "blur(8px)" }}
    >
      <motion.div
        initial={{ scale: 0.96, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className="relative w-full max-w-lg border p-8"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)", borderRadius: "var(--radius)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center text-center gap-4 py-8">
            <CheckCircle size={36} className="text-white/50" />
            <h3 className="font-display font-bold text-white uppercase tracking-tighter" style={{ fontFamily: "var(--font-display)", fontSize: "24px", letterSpacing: "-0.04em" }}>
              Thank you!
            </h3>
            <p className="text-white/40 font-light text-sm">Your review is pending approval and will appear shortly.</p>
            <button onClick={onClose} className="label-meta border-b border-white/30 pb-0.5 mt-2">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <div>
              <p className="label-meta mb-1">Your Name *</p>
              <input required value={form.name} onChange={update("name")} className="gt-input w-full" placeholder="James Whitfield" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="label-meta mb-1">Vehicle</p>
                <input value={form.vehicle} onChange={update("vehicle")} className="gt-input w-full" placeholder="Porsche 911 GT3" />
              </div>
              <div>
                <p className="label-meta mb-1">Service</p>
                <input value={form.service} onChange={update("service")} className="gt-input w-full" placeholder="PPF Wrap" />
              </div>
            </div>
            <div>
              <p className="label-meta mb-1">Rating</p>
              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, rating: s }))}
                  >
                    <Star size={18} className={s <= form.rating ? "text-white fill-white" : "text-white/20"} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="label-meta mb-1">Your Review *</p>
              <textarea
                required
                rows={4}
                value={form.body}
                onChange={update("body")}
                className="gt-input w-full resize-none"
                placeholder="Tell us about your experience…"
              />
            </div>
            {status === "error" && (
              <p className="text-red-400/80 text-xs label-meta">Something went wrong. Please try again.</p>
            )}
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex items-center justify-center gap-2 border border-white/20 py-3 font-display font-bold text-white uppercase tracking-tighter hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em", borderRadius: "var(--radius)" }}
            >
              {status === "loading" ? <Loader2 size={14} className="animate-spin" /> : "Submit Review"}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
