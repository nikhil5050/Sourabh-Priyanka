"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ShowerPetal {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
}

export default function FinaleSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [petals, setPetals] = useState<ShowerPetal[]>([]);

  useEffect(() => {
    if (inView) {
      setPetals(
        Array.from({ length: 40 }, (_, i) => ({
          id: i,
          left: `${Math.random() * 100}%`,
          delay: `${Math.random() * 4}s`,
          duration: `${4 + Math.random() * 6}s`,
          size: `${10 + Math.random() * 18}px`,
        }))
      );
    }
  }, [inView]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#1C0818] to-[#000000]" />

      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={inView ? { scale: [0.8, 1.2, 1], opacity: [0, 0.3, 0.2] } : {}}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,112,0.25) 0%, rgba(200,112,144,0.1) 50%, transparent 70%)" }}
        />
      </div>

      {/* Shower petals */}
      {inView && petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-0 pointer-events-none"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animation: `petalsFloat ${p.duration} linear ${p.delay} infinite`,
          }}
        >
          <svg viewBox="0 0 50 50" fill="none">
            <path d="M25 2C25 2 35 15 35 25C35 35 25 48 25 48C25 48 15 35 15 25C15 15 25 2 25 2Z"
              fill="url(#finPetal)" />
            <defs>
              <linearGradient id="finPetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4AF70" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#C87090" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#fff8f0" stopOpacity="0.5" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Top flourish */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-px w-32 bg-gradient-to-r from-transparent to-[#D4AF70]" />
          <span className="text-[#D4AF70] text-2xl">✦</span>
          <div className="h-px w-32 bg-gradient-to-l from-transparent to-[#D4AF70]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-montserrat text-xs uppercase tracking-[0.4em] text-[#D4AF70] mb-6"
        >
          With Love & Gratitude
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6"
          style={{ color: "#F0D090", textShadow: "0 0 40px rgba(201,168,76,0.4)" }}
        >
          We Await Your Presence
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-cormorant text-xl md:text-2xl italic text-[#FDF9F2]/70 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Your blessings and presence will be the greatest gift as we begin this beautiful chapter together.
        </motion.p>

        {/* Couple names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.1 }}
          className="glass rounded-full px-10 py-4 inline-block mb-12"
        >
          <span className="font-script text-3xl md:text-4xl gold-gradient">
            Priyanka &amp; Saurabh
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <div className="ornament-line max-w-xs mx-auto mb-6">
            <span className="font-cormorant text-[#D4AF70] text-xl">♦</span>
          </div>
          <p className="font-montserrat text-xs uppercase tracking-widest text-[#D4AF70]/60">
            ०३ · ०७ · २०२६ &nbsp;|&nbsp; विटा, सांगली, महाराष्ट्र
          </p>
        </motion.div>

        {/* Bottom RSVP CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mt-12"
        >
          <a
            href="#rsvp"
            className="inline-block py-4 px-10 rounded-full bg-gradient-to-r from-[#8B6914] via-[#D4AF70] to-[#8B6914] text-[#0A0A0A] font-montserrat text-sm uppercase tracking-widest font-semibold hover:shadow-2xl hover:shadow-[#D4AF70]/40 transition-all duration-300 hover:scale-105"
          >
            RSVP Now
          </a>
        </motion.div> */}
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="font-montserrat text-[10px] uppercase tracking-widest text-[#D4AF70]/30">
          Made with love · Priyanka &amp; Saurabh · शुभविवाह 2026
        </p>
      </motion.div>
    </section>
  );
}
