"use client";
import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";

// Placeholder gallery items — replace src with real image URLs
const photos = [
  { id: 1, src: "", alt: "Priyanka & Nikhil — Candid 1", height: "h-40 sm:h-48 md:h-64" },
  { id: 2, src: "", alt: "Priyanka & Nikhil — Candid 2", height: "h-48 sm:h-56 md:h-48" },
  { id: 3, src: "", alt: "Priyanka & Nikhil — Candid 3", height: "h-56 sm:h-64 md:h-72" },
  { id: 4, src: "", alt: "Priyanka & Nikhil — Candid 4", height: "h-44 sm:h-52 md:h-56" },
  { id: 5, src: "", alt: "Priyanka & Nikhil — Candid 5", height: "h-40 sm:h-48 md:h-64" },
  { id: 6, src: "", alt: "Priyanka & Nikhil — Candid 6", height: "h-48 sm:h-56 md:h-48" },
  { id: 7, src: "", alt: "Priyanka & Nikhil — Candid 7", height: "h-56 sm:h-64 md:h-80" },
  { id: 8, src: "", alt: "Priyanka & Nikhil — Candid 8", height: "h-44 sm:h-52 md:h-52" },
  { id: 9, src: "", alt: "Priyanka & Nikhil — Candid 9", height: "h-40 sm:h-48 md:h-64" },
];

const placeholderColors = [
  "from-[#1A2E1A] to-[#0D1F0D]",
  "from-[#2E1A0A] to-[#1A0A00]",
  "from-[#1A1A2E] to-[#0D0D1F]",
  "from-[#2E1A1A] to-[#1F0D0D]",
  "from-[#1A2E2E] to-[#0D1F1F]",
  "from-[#2A1A2E] to-[#1A0D1F]",
  "from-[#1A2E1A] to-[#0D1F0D]",
  "from-[#2E2A1A] to-[#1F1A0D]",
  "from-[#2E1A1A] to-[#1F0D0D]",
];

export default function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section id="gallery" className="relative py-20 sm:py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050d05] via-[#0a1a0a] to-[#050d05]" />

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-14 md:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#C9A84C] mb-3 sm:mb-4"
          >
            Captured Moments
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-script text-4xl sm:text-5xl md:text-7xl gold-gradient mb-4 sm:mb-6"
          >
            Our Gallery
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="ornament-line max-w-xs mx-auto"
          >
            <span className="font-cormorant text-[#C9A84C] text-xl">♦</span>
          </motion.div>
        </div>

        {/* Masonry */}
        <div className="masonry-grid">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(photo.id)}
              className="masonry-item relative cursor-pointer rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden group"
            >
              <div className={`w-full ${photo.height} bg-gradient-to-br ${placeholderColors[i % placeholderColors.length]} gold-border rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center relative overflow-hidden`}>
                {/* Placeholder ornament */}
                <div className="flex flex-col items-center gap-2 opacity-30">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#C9A84C">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                  <span className="font-montserrat text-[8px] uppercase tracking-widest text-[#C9A84C]">Photo {i + 1}</span>
                </div>
                {/* Shimmer overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A84C]/0 via-[#C9A84C]/5 to-[#C9A84C]/0 group-hover:via-[#C9A84C]/15 transition-all duration-500" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="w-12 h-12 rounded-full glass-dark gold-border flex items-center justify-center"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#C9A84C">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-4 md:p-8 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl h-64 sm:h-80 md:h-96 glass rounded-lg sm:rounded-2xl md:rounded-3xl overflow-hidden gold-border"
            >
              <div className="w-full h-full bg-gradient-to-br from-[#1A2E1A] to-[#0D1F0D] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 opacity-40">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="#C9A84C">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                  <span className="font-script text-2xl text-[#C9A84C]">Priyanka & Nikhil</span>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-dark gold-border flex items-center justify-center"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
