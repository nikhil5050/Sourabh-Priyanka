"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const TARGET_DATE = new Date("2026-07-03T12:43:00");

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (value !== prev) {
      setFlip(true);
      const t = setTimeout(() => {
        setPrev(value);
        setFlip(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [value, prev]);

  const display = String(value).padStart(2, "0");
  const prevDisplay = String(prev).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-2 sm:gap-4">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 glass-dark rounded-xl sm:rounded-2xl gold-border flex items-center justify-center overflow-hidden animate-gold-pulse">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-[#D4AF70]/20" />

        <AnimatePresence mode="wait">
          <motion.span
            key={flip ? "prev" : "curr"}
            initial={{ y: flip ? -40 : 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: flip ? 40 : -40, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold gold-gradient select-none"
          >
            {flip ? prevDisplay : display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-montserrat text-[8px] sm:text-[10px] uppercase tracking-widest text-[#D4AF70]/80">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft());
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="relative py-20 sm:py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#120816] to-[#060104]" />

      {/* Mandala BG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600">
          {[80, 140, 200, 260].map((r, i) => (
            <circle key={i} cx="300" cy="300" r={r} stroke="#D4AF70" strokeWidth="1" fill="none"
              strokeDasharray={i % 2 === 0 ? "8 4" : "none"} />
          ))}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            const rad = (angle * Math.PI) / 180;
            return (
              <line key={i} x1={300} y1={300}
                x2={300 + 260 * Math.cos(rad)} y2={300 + 260 * Math.sin(rad)}
                stroke="#D4AF70" strokeWidth="0.5" opacity="0.5" />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-4 md:px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF70] mb-3 sm:mb-4 mt-10"
        >
          Counting Down To
        </motion.p>
       <motion.h2
  initial={{ opacity: 0, y: 40 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="font-script text-4xl sm:text-5xl md:text-7xl gold-gradient mb-10 sm:mb-16 md:mb-20"
>
  Our Special Day
</motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8 flex-wrap">
            <FlipUnit value={time.days} label="Days" />
            <span className="font-cormorant text-2xl sm:text-4xl text-[#D4AF70]/60 font-light mb-4">:</span>
            <FlipUnit value={time.hours} label="Hours" />
            <span className="font-cormorant text-4xl text-[#D4AF70]/60 font-light mb-4">:</span>
            <FlipUnit value={time.minutes} label="Minutes" />
            <span className="font-cormorant text-4xl text-[#D4AF70]/60 font-light mb-4">:</span>
            <FlipUnit value={time.seconds} label="Seconds" />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="font-cormorant text-base sm:text-xl text-[#FDF9F2]/60 italic mt-6 sm:mt-8 px-2"
          >
            ०३ जुलै २०२६ · दु. १२ वा. ४३ मि. · R.K. मंगल कार्यालय, लेंगरे-विटा , सांगली
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
