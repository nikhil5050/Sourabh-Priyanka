"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    year: "2019",
    title: "First Meeting",
    description: "Two souls crossed paths at a friend's gathering in Mumbai. One glance, one smile — the universe knew.",
    icon: "✨",
    side: "left",
  },
  {
    year: "2020",
    title: "Becoming Friends",
    description: "Through countless coffee conversations and long walks, what began as friendship quietly blossomed into something deeper.",
    icon: "☕",
    side: "right",
  },
  {
    year: "2022",
    title: "Falling in Love",
    description: "Amidst the chaos of life, they found each other — a quiet certainty, a home in each other's hearts.",
    icon: "❤️",
    side: "left",
  },
  {
    year: "2024",
    title: "The Proposal",
    description: "Under a sky full of stars, surrounded by roses and music, he knelt down and she said yes to forever.",
    icon: "💍",
    side: "right",
  },
  {
    year: "2025",
    title: "Engagement Ceremony",
    description: "Now they invite their loved ones to witness the sacred beginning of their beautiful journey together.",
    icon: "🌸",
    side: "left",
  },
];

function TimelineItem({ item, index }: { item: typeof milestones[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className={`flex items-center gap-0 md:gap-8 ${item.side === "right" ? "flex-row-reverse" : ""}`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: item.side === "left" ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 glass rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8"
      >
        <span className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#C9A84C] mb-2 block">{item.year}</span>
        <h3 className="font-cormorant text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#FAF7F0] mb-2 sm:mb-3">{item.title}</h3>
        <p className="font-cormorant text-[#FAF7F0]/70 text-base sm:text-lg leading-relaxed italic">{item.description}</p>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3, type: "spring" }}
        className="relative z-10 flex-shrink-0 w-12 h-12 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full glass-dark gold-border flex items-center justify-center text-xl sm:text-2xl"
      >
        {item.icon}
        <div className="absolute inset-0 rounded-full animate-gold-pulse opacity-50" />
      </motion.div>

      {/* Empty spacer for opposite side */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export default function StorySection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="story" className="relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050d05] via-[#0a1a0a] to-[#050d05]" />

      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-4 md:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#C9A84C] mb-3 sm:mb-4"
          >
            Our Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl gold-gradient mb-4 sm:mb-6"
          >
            How We Met
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={titleInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="ornament-line max-w-xs mx-auto"
          >
            <span className="font-cormorant text-[#C9A84C] text-xl">♦</span>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent hidden md:block" />

          <div className="flex flex-col gap-8 sm:gap-10 md:gap-12">
            {milestones.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
