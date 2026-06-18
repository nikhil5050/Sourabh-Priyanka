"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const families = [
  {
    side: "वधूपक्ष · Bride's Family",
    coupleName: "चि. सौ. कां. प्रियांका",
    subName: "Priyanka Kabade",
    members: [
      { role: "वडील · Father", name: "श्री. अशोक किसन कबाडे" },
      { role: "आई · Mother", name: "सौ. संगिता अशोक कबाडे" },
      { role: "पत्ता · Address", name: "पंचशील नगर, सांगली" },
    ],
    icon: "🌸",
    color: "#E8A0BF",
  },
  {
    side: "वरपक्ष · Groom's Family",
    coupleName: "चि. सौरभ",
    subName: "Saurabh Mandlik",
    members: [
      { role: "वडील · Father", name: "श्री. नानासाहेब बाबूराव मंडलिक" },
      { role: "आई · Mother", name: "सौ. सुवर्णा नानासाहेब मंडलिक" },
      { role: "पत्ता · Address", name: "लेंगरे, ता. खानापूर, जि. सांगली" },
    ],
    icon: "🌿",
    color: "#7B9E6B",
  },
];

const relatives = [
  "सौ. सारिका व श्री. सोमनाथ बाबूराव मंडलिक",
  "सौ. रंजना व श्री. संजय शिवलिंग मंडलिक",
  "सौ. माधुरी व श्री. प्रमोद रामचंद्र मंडलिक",
  "सौ. माधुरी व श्री. शैलेश संजय मंडलिक",
  "सौ. रंजना व श्री. जगन्नाथ आण्णा मंडलिक",
  "सौ. स्नेहल व श्री. किरण काशिनाथ मंडलिक",
];

export default function FamilySection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-40px" });

  return (
    <section id="family" className="relative py-12 sm:py-24 md:py-32 overflow-hidden w-full bg-[#060104]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#1C0818]/60 to-[#060104]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-10 sm:mb-16 md:mb-20 px-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF70] mb-2 sm:mb-4"
          >
            With Blessings Of
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-script text-3xl sm:text-5xl md:text-7xl gold-gradient mb-3 sm:mb-6 break-words px-1"
          >
            Our Families
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="ornament-line max-w-[150px] sm:max-w-xs mx-auto"
          >
            <span className="font-cormorant text-[#D4AF70] text-lg sm:text-xl">♦</span>
          </motion.div>
        </div>

        {/* Main family cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 mb-8 sm:mb-14">
          {families.map((family, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-xl sm:rounded-3xl overflow-hidden w-full backdrop-blur-md flex flex-col justify-between"
            >
              <div className="relative px-4 py-6 xs:p-6 sm:p-8 pb-3 sm:pb-4 text-center w-full">
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{ background: `radial-gradient(circle at center, ${family.color} 0%, transparent 70%)` }}
                />
                <div className="relative w-full px-1">
                  <span className="text-2xl sm:text-4xl block mb-2 sm:mb-3">{family.icon}</span>
                  <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 mb-1 break-words">{family.side}</p>
                  <h3 className="font-script text-2xl sm:text-4xl leading-tight break-words px-1" style={{ color: family.color }}>{family.coupleName}</h3>
                  <p className="font-montserrat text-[10px] sm:text-xs text-[#FDF9F2]/40 tracking-wider mt-1 break-words">{family.subName}</p>
                </div>
              </div>

              <div className="mx-6 sm:mx-8 h-px bg-gradient-to-r from-transparent via-[#D4AF70]/20 to-transparent" />

              <div className="px-4 py-6 xs:p-6 sm:p-8 pt-3 sm:pt-4 space-y-4 w-full">
                {family.members.map((member, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: j * 0.1 + 0.2 }}
                    className="flex flex-col items-center justify-center text-center gap-1 w-full px-1"
                  >
                    <span className="font-montserrat text-[8px] sm:text-[9px] uppercase tracking-widest text-[#D4AF70]/60 block whitespace-normal break-words">
                      {member.role}
                    </span>
                    <span className="font-cormorant text-base sm:text-lg text-[#FDF9F2]/90 leading-snug block whitespace-normal break-words px-2">
                      {member.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Relatives / Snehankit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-xl sm:rounded-3xl px-4 py-6 xs:p-6 sm:p-8 w-full backdrop-blur-md"
        >
          {/* <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 text-center mb-4 sm:mb-6 px-1 break-words">
            आपले स्नेहांकित · Our Dear Relatives
          </p> */}
          {/* <div className="grid grid-cols-1 xs:grid-cols-2 gap-x-3 gap-y-1 w-full">
            {relatives.map((name, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="font-cormorant text-sm sm:text-base text-[#FDF9F2]/75 text-center leading-snug py-2 border-b border-[#D4AF70]/10 last:border-0 xs:[&:nth-last-child(-n+2)]:border-0 break-words px-1"
              >
                {name}
              </motion.p>
            ))}
          </div> */}
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-10 sm:mt-16 w-full px-4"
        >
          <div className="ornament-line max-w-[180px] sm:max-w-lg mx-auto mb-4">
            <span className="font-cormorant text-[#D4AF70] text-lg sm:text-xl">♦</span>
          </div>
          <p className="font-cormorant text-base sm:text-2xl md:text-3xl italic text-[#FDF9F2]/70 max-w-2xl mx-auto leading-relaxed break-words px-1">
            दोन परिवार, एक हृदय — आनंद, प्रेम आणि कृतज्ञतेत एकत्र.
          </p>
          <div className="ornament-line max-w-[180px] sm:max-w-lg mx-auto mt-4">
            <span className="font-cormorant text-[#D4AF70] text-lg sm:text-xl">♦</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}