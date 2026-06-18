"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=RK+Mangal+Karyalaya+Vita+Khanapur+Sangli",
      "_blank"
    );
  };

  return (
    <section id="location" className="relative py-12 sm:py-24 md:py-32 overflow-hidden w-full bg-[#060104]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#1A0A16] to-[#060104]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <div ref={ref} className="text-center mb-10 sm:mb-16 px-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF70] mb-2 sm:mb-4"
          >
            Find Us Here
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-script text-3xl sm:text-5xl md:text-7xl gold-gradient mb-3 sm:mb-6 break-words px-1"
          >
            Venue & Location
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center w-full">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-xl sm:rounded-3xl p-5 sm:p-8 md:p-10 w-full backdrop-blur-md"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 mb-6 sm:mb-8">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#D4AF70]/10 gold-border flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#D4AF70">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div className="px-1 break-words">
                <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 mb-1">विवाह स्थळ · Venue</p>
                <h3 className="font-cormorant text-lg sm:text-2xl text-[#FDF9F2] font-medium leading-tight">श्री रामकृष्णाई (R.K.) मंगल कार्यालय</h3>
              </div>
            </div>

            <div className="space-y-5 md:space-y-6 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#D4AF70" className="flex-shrink-0 md:mt-1" opacity="0.7">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <div className="break-words px-2 md:px-0">
                  <p className="font-cormorant text-base sm:text-lg text-[#FDF9F2]/90 leading-snug">पार्थ पेट्रोल पंपासमोर, लेंगरे </p>
                  <p className="font-cormorant text-sm sm:text-base text-[#FDF9F2]/55 mt-0.5">ता. खानापूर, जि. सांगली, महाराष्ट्र</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#D4AF70" className="flex-shrink-0 md:mt-1" opacity="0.7">
                  <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z" />
                </svg>
                <div className="break-words px-2 md:px-0">
                  <p className="font-cormorant text-base sm:text-lg text-[#FDF9F2]/90 leading-snug">शुक्रवार, ०३ जुलै २०२६</p>
                  <p className="font-cormorant text-sm text-[#FDF9F2]/55 mt-0.5">हळदी: सकाळी ९:३० · विवाह: दु. १२:४३</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-2 md:gap-4">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#D4AF70" className="flex-shrink-0 md:mt-1" opacity="0.7">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                <span className="font-cormorant text-base sm:text-lg text-[#FDF9F2]/90 break-words px-2 md:px-0">
                  संपर्क: मंडलिक परिवार, लेंगरे
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDirections}
              className="mt-6 sm:mt-8 w-full py-3 sm:py-4 px-4 rounded-xl bg-gradient-to-r from-[#9A7030] via-[#D4AF70] to-[#9A7030] text-[#060104] font-montserrat text-xs md:text-sm uppercase tracking-wider sm:tracking-widest font-semibold hover:shadow-lg hover:shadow-[#D4AF70]/20 transition-all duration-300 min-h-[44px] flex items-center justify-center cursor-pointer"
            >
              Get Directions · दिशा मिळवा
            </motion.button>
          </motion.div>

          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-xl sm:rounded-3xl overflow-hidden gold-border h-60 sm:h-80 md:h-[400px] w-full relative z-0"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47689.92450723366!2d74.63000845163863!3d17.339474692080884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc15dc81dbc6ce3%3A0x6045bda23bfb9b12!2sRam%20Krushnai%20Mangal%20Karyalay!5e0!3m2!1sen!2sin!4v1781234564149!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}