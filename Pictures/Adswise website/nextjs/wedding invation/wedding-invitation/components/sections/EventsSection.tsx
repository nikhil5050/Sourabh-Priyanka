"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  {
    title: "हळदी समारंभ",
    subtitle: "Haldi Ceremony",
    date: "०३ जुलै २०२६",
    dateEn: "03 July 2026",
    day: "शुक्रवार · Friday",
    time: "सकाळी ९:३० मि.",
    timeEn: "9:30 AM",
    venue: "R.K. मंगल कार्यालय",
    address: "पार्थ पेट्रोल पंपासमोर, लेंगरे , ता. खानापूर, जि. सांगली",
    color: "#F4C430",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20c4 0 4-2 8-2s4 2 8 2v-2c-4 0-4-2-8-2c-1.42 0-2.4.23-3.28.48C14.06 12.82 16 10.07 17 8z" />
      </svg>
    ),
  },
  {
    title: "शुभविवाह",
    subtitle: "Wedding Ceremony",
    date: "०३ जुलै २०२६",
    dateEn: "03 July 2026",
    day: "शुक्रवार · Friday",
    time: "दु. १२ वा. ४३ मि.",
    timeEn: "12:43 PM",
    venue: "R.K. मंगल कार्यालय",
    address: "पार्थ पेट्रोल पंपासमोर, लेंगरे , ता. खानापूर, जि. सांगली",
    color: "#D4AF70",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    title: "स्वागत समारंभ",
    subtitle: "Reception",
    date: "०३ जुलै २०२६",
    dateEn: "03 July 2026",
    day: "शुक्रवार · Friday",
    time: "२ वा. ०० मि.",
    timeEn: "2:00 PM",
    venue: "R.K. मंगल कार्यालय",
    address: "पार्थ पेट्रोल पंपासमोर, लेंगरे , ता. खानापूर, जि. सांगली",
    color: "#C87090",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" opacity="0.9" />
      </svg>
    ),
  },
];

export default function EventsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section id="events" className="relative py-20 sm:py-24 md:py-32 overflow-hidden w-full">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#1C0818]/70 to-[#060104]" />

      {/* Ambient orb */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4AF70] blur-[130px] pointer-events-none"
      />

      {/* Decorative Rings */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
        <div className="w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] rounded-full border border-[#D4AF70]" />
        <div className="absolute w-[160px] h-[160px] sm:w-[250px] sm:h-[250px] md:w-[400px] md:h-[400px] rounded-full border border-[#D4AF70]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#D4AF70] mb-2"
          >
            Save the Dates
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F0D090] mb-3"
            style={{ textShadow: "0 0 30px rgba(232,201,122,0.15)" }}
          >
            Event Details
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-3 max-w-xs mx-auto"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF70]/50" />
            <span className="font-cormorant text-[#D4AF70] text-sm select-none">♦</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF70]/50" />
          </motion.div>
        </div>

        {/* Cards container: Flex column stacked & centered on mobile, Grid on desktop */}
        <div className="flex flex-col items-center justify-center gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8 w-full">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass rounded-2xl md:rounded-3xl overflow-hidden group border w-full max-w-[325px] sm:max-w-none backdrop-blur-md shadow-xl text-left"
              style={{ borderColor: `${event.color}25` }}
            >
              {/* Top highlight line */}
              <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, transparent, ${event.color}, transparent)` }} />

              {/* Increased card padding (p-6 on mobile) to create safe space on left and right borders */}
              <div className="p-6 sm:p-8 flex flex-col items-start justify-start">
                
                {/* Icon Wrapper Container */}
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 select-none"
                  style={{ background: `${event.color}15`, color: event.color }}
                >
                  {event.icon}
                </div>

                {/* Event Heading Titles */}
                <h3 className="font-cormorant text-xl sm:text-2xl md:text-3xl font-bold text-[#FDF9F2] mb-0.5 leading-snug">
                  {event.title}
                </h3>
                <p className="font-cormorant text-xs sm:text-sm md:text-base text-[#FDF9F2]/50 italic mb-3">
                  {event.subtitle}
                </p>
                <p className="font-montserrat text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium mb-6" style={{ color: event.color }}>
                  {event.day}
                </p>

                {/* Info List with proper padding gaps */}
                <div className="space-y-4 w-full">
                  
                  {/* Date section */}
                  <div className="flex items-start gap-3.5 w-full">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={event.color} opacity="0.7" className="flex-shrink-0 mt-0.5">
                      <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z" />
                    </svg>
                    <div className="min-w-0 flex-1 leading-normal">
                      <span className="font-cormorant text-[#FDF9F2]/90 text-sm sm:text-base block font-medium">{event.date}</span>
                      <span className="font-cormorant text-[#FDF9F2]/40 text-xs sm:text-sm">({event.dateEn})</span>
                    </div>
                  </div>

                  {/* Time section */}
                  <div className="flex items-start gap-3.5 w-full">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={event.color} opacity="0.7" className="flex-shrink-0 mt-0.5">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
                    </svg>
                    <div className="min-w-0 flex-1 leading-normal">
                      <span className="font-cormorant text-[#FDF9F2]/90 text-sm sm:text-base block font-medium">{event.time}</span>
                      <span className="font-cormorant text-[#FDF9F2]/40 text-xs sm:text-sm">({event.timeEn})</span>
                    </div>
                  </div>

                  {/* Location section */}
                  <div className="flex items-start gap-3.5 w-full">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={event.color} opacity="0.7" className="flex-shrink-0 mt-0.5">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <div className="min-w-0 flex-1 leading-normal">
                      <p className="font-cormorant text-[#FDF9F2]/95 text-sm sm:text-base font-semibold tracking-wide">{event.venue}</p>
                      <p className="font-cormorant text-[#FDF9F2]/50 text-xs sm:text-sm mt-0.5 leading-relaxed">{event.address}</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}