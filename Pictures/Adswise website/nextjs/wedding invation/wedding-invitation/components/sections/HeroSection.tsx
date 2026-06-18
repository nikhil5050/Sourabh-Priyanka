"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const COUPLE_PHOTOS = [
  { src: "https://mediumaquamarine-quetzal-462306.hostingersite.com/img1.jpeg", alt: "Couple photo 1" },
  { src: "https://mediumaquamarine-quetzal-462306.hostingersite.com/img-2.jpeg", alt: "Couple photo 2" },
  { src: "https://mediumaquamarine-quetzal-462306.hostingersite.com/img3.jpeg", alt: "Couple photo 3" },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    x: "0%",
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-100%" : "100%",
    opacity: 0,
    scale: 0.92,
  }),
};

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % COUPLE_PHOTOS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (idx: number) => {
    if (idx === current) return;
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = (current - 1 + COUPLE_PHOTOS.length) % COUPLE_PHOTOS.length;
  const next = (current + 1) % COUPLE_PHOTOS.length;

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-16 mx-auto"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#1C0818] to-[#060104]" />

      {/* Animated ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#D4AF70] blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.04, 0.08, 0.04] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#C87090] blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#8B1840] blur-[140px]"
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-30 text-center px-4 max-w-4xl mx-auto w-full flex flex-col items-center">

        {/* Top Label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#D4AF70] mb-8"
        >
          Together With Their Families
        </motion.p>

        {/* Monogram */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6, type: "spring", stiffness: 80 }}
          className="mb-8"
        >
          <div className="relative w-24 h-24 sm:w-32 sm:h-32">
            <svg viewBox="0 0 200 200" className="w-full h-full animate-float">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF70" />
                  <stop offset="50%" stopColor="#F0D090" />
                  <stop offset="100%" stopColor="#D4AF70" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="90" stroke="url(#ringGrad)" strokeWidth="1" fill="none" />
              <text x="100" y="95" textAnchor="middle" fill="#F0D090" style={{ fontFamily: "'Great Vibes', cursive", fontSize: "32px" }}>P</text>
              <text x="100" y="128" textAnchor="middle" fill="#F0D090" style={{ fontFamily: "'Great Vibes', cursive", fontSize: "32px" }}>S</text>
              <line x1="70" y1="103" x2="130" y2="103" stroke="#D4AF70" strokeWidth="0.5" />
            </svg>
          </div>
        </motion.div>

        {/* Name 1 */}
        <div className="mb-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="font-script text-6xl md:text-8xl leading-tight"
            style={{ color: "#F0D090", textShadow: "0 0 40px rgba(212,175,112,0.35)" }}
          >
            Saurabh
          </motion.h1>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center justify-center gap-4 my-6 w-full max-w-xs"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF70]" />
          <span className="font-cormorant text-2xl text-[#D4AF70] italic">&amp;</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF70]" />
        </motion.div>

        {/* Name 2 */}
        <div className="mb-8">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.1 }}
            className="font-script text-6xl md:text-8xl leading-tight mx-auto"
            style={{ color: "#F0D090", textShadow: "0 0 40px rgba(212,175,112,0.35)" }}
          >
            Priyanka
          </motion.h1>
        </div>

        {/* Photo Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="w-full mt-6 mb-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex items-end justify-center gap-3 sm:gap-5 mb-5">

            {/* Left thumbnail — shows prev photo */}
            <motion.div
              className="relative flex-shrink-0 w-20 h-28 sm:w-28 sm:h-40 md:w-32 md:h-48 cursor-pointer"
              style={{ rotate: "-6deg" }}
              whileHover={{ scale: 1.06, rotate: "-3deg", transition: { duration: 0.2 } }}
              onClick={() => { setDirection(-1); goTo(prev); }}
            >
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-[#D4AF70]/30 shadow-xl shadow-black/60 opacity-55 hover:opacity-80 transition-opacity duration-300">
                <img
                  src={COUPLE_PHOTOS[prev].src}
                  alt={COUPLE_PHOTOS[prev].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#D4AF70]/15 pointer-events-none" />
            </motion.div>

            {/* Center — sliding carousel */}
            <div
              className="relative flex-shrink-0 w-32 h-44 sm:w-44 sm:h-60 md:w-52 md:h-72 -mb-2"
            >
              {/* Animated gold glow */}
              <motion.div
                animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-2 rounded-3xl bg-[#D4AF70]/20 blur-xl pointer-events-none"
              />

              {/* Rose glow accent */}
              <motion.div
                animate={{ opacity: [0.08, 0.18, 0.08] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -inset-3 rounded-3xl bg-[#C87090]/15 blur-2xl pointer-events-none"
              />

              <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#D4AF70] shadow-2xl shadow-[#D4AF70]/25">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={COUPLE_PHOTOS[current].src}
                      alt={COUPLE_PHOTOS[current].alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060104]/45 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-[#D4AF70]/40 pointer-events-none" />
            </div>

            {/* Right thumbnail — shows next photo */}
            <motion.div
              className="relative flex-shrink-0 w-20 h-28 sm:w-28 sm:h-40 md:w-32 md:h-48 cursor-pointer"
              style={{ rotate: "6deg" }}
              whileHover={{ scale: 1.06, rotate: "3deg", transition: { duration: 0.2 } }}
              onClick={() => { setDirection(1); goTo(next); }}
            >
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-[#D4AF70]/30 shadow-xl shadow-black/60 opacity-55 hover:opacity-80 transition-opacity duration-300">
                <img
                  src={COUPLE_PHOTOS[next].src}
                  alt={COUPLE_PHOTOS[next].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#D4AF70]/15 pointer-events-none" />
            </motion.div>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2">
            {COUPLE_PHOTOS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === current
                    ? "w-7 bg-[#D4AF70]"
                    : "w-2 bg-[#D4AF70]/30 hover:bg-[#D4AF70]/60"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Invite Text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="font-cormorant text-lg md:text-xl text-[#FDF9F2]/80 italic mb-3 leading-snug"
        >
          Invite You To Celebrate Their
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9 }}
          className="font-montserrat text-xs md:text-sm uppercase tracking-[0.2em] text-[#D4AF70] mb-10"
        >
          शुभविवाह · Shubh Vivah
        </motion.p>

        {/* Date & Venue pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
          className="rounded-full px-6 sm:px-8 py-3 sm:py-4 border border-[#D4AF70]/25 bg-[#2A0818]/55 backdrop-blur-sm mb-12 mx-auto w-max text-center animate-border-glow"
          style={{ boxShadow: "0 0 35px rgba(212,175,112,0.1)" }}
        >
          <span className="font-cormorant text-base sm:text-lg md:text-xl text-[#F0D090]">
            ०३ जुलै २०२६ · लेंगरे-विटा, सांगली
          </span>
        </motion.div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-[#D4AF70]/50">
            Scroll to explore
          </span>
          <motion.div
            animate={{ scaleY: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-[#D4AF70] to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
