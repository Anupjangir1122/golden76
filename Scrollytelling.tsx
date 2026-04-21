"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 120;

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 to 1) to frame index (0 to 119)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Pre-generate dynamic frames for demonstration (since we lack 120 3D renders)
  // We draw a glowing, sleek abstract representation of a car being wrapped in PPF
  useEffect(() => {
    const generateFrames = async () => {
      const generatedImages: HTMLImageElement[] = [];
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d')!;

      for (let i = 0; i < FRAME_COUNT; i++) {
        // Clear background (matches deep charcoal #050505)
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const progress = i / (FRAME_COUNT - 1);
        
        // Base center coordinates
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        // Draw an abstract car/shield representation
        // Base layer (Car paint)
        ctx.save();
        ctx.translate(cx, cy);
        
        // Explosion/separation effect based on progress
        // 0-0.15: Assembled
        // 0.15-0.4: Disassembling
        // 0.4-0.85: Exploded
        // 0.85-1.0: Reassembling
        let spread = 0;
        if (progress > 0.15 && progress <= 0.4) {
           spread = (progress - 0.15) / 0.25 * 300;
        } else if (progress > 0.4 && progress <= 0.85) {
           spread = 300;
        } else if (progress > 0.85) {
           spread = (1 - (progress - 0.85) / 0.15) * 300;
        }

        // Draw Car Body Shape (Subtle gray)
        ctx.beginPath();
        ctx.roundRect(-200, -100 + (spread * 0.2), 400, 200, 20);
        ctx.fillStyle = "#111";
        ctx.shadowColor = "#000";
        ctx.shadowBlur = 50;
        ctx.fill();

        // Draw Paint Layer (Metallic blue)
        ctx.beginPath();
        ctx.roundRect(-190, -90 + (spread * 0.5), 380, 180, 15);
        ctx.fillStyle = "#0a1a3a";
        ctx.fill();

        // Draw PPF Adhesive Layer (Cyan glow)
        ctx.beginPath();
        ctx.roundRect(-190, -90 + (spread * 0.8), 380, 180, 15);
        ctx.strokeStyle = `rgba(0, 214, 255, ${Math.min(1, spread / 100)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw Top Clear PPF Layer (Glassmorphism white/cyan reflection)
        ctx.beginPath();
        ctx.roundRect(-190, -90 + spread, 380, 180, 15);
        const gradient = ctx.createLinearGradient(-190, -90, 190, 90);
        gradient.addColorStop(0, "rgba(255, 255, 255, 0.1)");
        gradient.addColorStop(1, "rgba(0, 214, 255, 0.05)");
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Add subtle rim lighting
        ctx.beginPath();
        ctx.moveTo(-180, -90 + spread);
        ctx.lineTo(180, -90 + spread);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 2;
        ctx.filter = "blur(2px)";
        ctx.stroke();
        ctx.filter = "none";

        ctx.restore();

        // Convert canvas to image
        const img = new Image();
        img.src = canvas.toDataURL("image/webp", 0.8);
        await new Promise((resolve) => { img.onload = resolve; });
        generatedImages.push(img);
      }
      setImages(generatedImages);
    };

    generateFrames();
  }, []);

  // Render the current frame to the visible canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderFrame = (index: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (images[index]) {
        ctx.drawImage(images[index], 0, 0);
      }
    };

    // Subscribing to frameIndex changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      renderFrame(Math.round(latest));
    });

    // Render initial frame
    renderFrame(0);

    return () => unsubscribe();
  }, [frameIndex, images]);

  // Storytelling sections mapped to scroll progress
  // Hero: 0 - 0.15
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Engineering Reveal: 0.15 - 0.4
  const revealOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const revealY = useTransform(scrollYProgress, [0.15, 0.2], [50, 0]);

  // Self-Healing: 0.4 - 0.65
  const healingOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const healingY = useTransform(scrollYProgress, [0.4, 0.45], [50, 0]);

  // Clarity/Finish: 0.65 - 0.85
  const clarityOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const clarityY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);

  // Reassembly / CTA: 0.85 - 1.0
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1.0], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9], [50, 0]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Background Subtle Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,8,21,0.8)_0%,rgba(5,5,5,1)_60%)] pointer-events-none" />

        {/* Image Sequence Canvas */}
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Storytelling Overlays */}
        
        {/* 1. Hero */}
        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-4 drop-shadow-lg">
            Golden Torque Detailing Studio
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white/80 mb-2">
            Protection, perfected.
          </h2>
          <p className="text-white/60 text-lg max-w-lg mt-4">
            Flagship high-gloss paint protection film, re-engineered for a world that never stops.
          </p>
        </motion.div>

        {/* 2. Engineering Reveal */}
        <motion.div 
          style={{ opacity: revealOpacity, y: revealY }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-24"
        >
          <div className="max-w-md">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 mb-6">
              Precision-engineered<br />defense.
            </h2>
            <p className="text-white/60 text-lg mb-4">
              Multi-layered polyurethane construction delivers impenetrable defense against rock chips, road debris, and harsh environments.
            </p>
            <p className="text-white/60 text-lg">
              Every micron is engineered for resilience, durability, and ultimate impact resistance.
            </p>
          </div>
        </motion.div>

        {/* 3. Self-Healing */}
        <motion.div 
          style={{ opacity: healingOpacity, y: healingY }}
          className="absolute inset-0 flex flex-col justify-center items-end text-right px-8 md:px-24"
        >
          <div className="max-w-md">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90 mb-6 drop-shadow-md">
              Advanced<br />self-healing.
            </h2>
            <ul className="space-y-4">
              <li className="text-white/60 text-lg">Thermo-reactive topcoat activates with heat.</li>
              <li className="text-white/60 text-lg">Micro-scratches and swirl marks vanish instantly.</li>
              <li className="text-white/60 text-lg">Your paint stays pristine—mile after mile.</li>
            </ul>
          </div>
        </motion.div>

        {/* 4. Clarity */}
        <motion.div 
          style={{ opacity: clarityOpacity, y: clarityY }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-24"
        >
          <div className="max-w-md">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90 mb-6">
              Invisible shield,<br />ultimate gloss.
            </h2>
            <p className="text-white/60 text-lg mb-4">
              Optically clear top layer enhances the natural depth and color of your factory paint.
            </p>
            <p className="text-white/60 text-lg">
              No orange peel, no yellowing. Just a mirror-like finish that demands attention.
            </p>
          </div>
        </motion.div>

        {/* 5. Reassembly / CTA */}
        <motion.div 
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white/90 mb-4">
            Drive fearlessly.<br />Shine endlessly.
          </h2>
          <p className="text-white/60 text-xl max-w-lg mb-10">
            Golden Torque Detailing Studio. Designed for protection, crafted for perfection.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full p-[2px] focus:outline-none">
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0050FF_0%,#00D6FF_50%,#0050FF_100%)]" />
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-[#050505] px-8 py-3 text-sm font-semibold text-white backdrop-blur-3xl hover:bg-[#0A0A0C] transition-colors">
                Experience Golden Torque
              </span>
            </button>
            <button className="text-sm font-medium text-white/70 hover:text-white transition-colors underline underline-offset-4 decoration-white/30">
              Find an Installer
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
