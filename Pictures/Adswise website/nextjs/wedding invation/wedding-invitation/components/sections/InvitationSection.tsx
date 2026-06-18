"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const blessings = [
  "।। श्री गजानन प्रसन्न ।।",
  "।। श्री जोतिलींग प्रसन्न ।।",
];



const parents = [
  "सौ. सुवर्णा नानासाहेब मंडलिक",
  "श्री. नानासाहेब बाबूराव मंडलिक",
  "सौ. सारिका सोमनाथ मंडलिक",
  "श्री. सोमनाथ बाबूराव मंडलिक",
];

const wellwishers = [
  "सौ. रंजना व श्री. संजय शिवलिंग मंडलिक",
  "सौ. माधुरी व श्री. प्रमोद रामचंद्र मंडलिक",
  "सौ. माधुरी व श्री. शैलेश संजय मंडलिक",
  "चि. आयुष सोमनाथ मंडलिक",
  "सौ. रंजना व श्री. जगन्नाथ आण्णा मंडलिक",
  "सौ. स्नेहिल व श्री. किरण काशिनाथ मंडलिक",
  "श्री. दिपक प्रकाश मंडलिक",
  "चि. संकेत सोमनाथ मंडलिक",
  "चि. श्रीकांत रघुनाथ विभूते",
  "चि. निखिल नानासाहेब मंडलिक",
];

const welcomers = [
  "अॅड. बाबासाहेब मुळीक",
  "श्री. संजय विभुते",
  "डॉ. विक्रसिंह कदम",
  "श्री. संजय गाताडे",
  "श्री. प्रशांत गुळदगडे",
  "श्री. मयुर मंडलिक",
];

const organizations = [
  "मोरया गणेश मंडळ, लेंगरे",
  "नागनाथ गणेश मंडळ, लेंगरे",
  "निसर्ग फाऊंडेशन, लेंगरे",
];

const firms = [
  "SM. CSC सेंटर, लेंगरे",
  "S.M. टुर्स अॅण्ड ट्रॅव्हल्स",
  "संकेत आयुश बेकरी अॅण्ड कोल्ड्रींक",
];

const youngInvitees = [
  "श्रीतेज, आहील, शुभ्रा, राजरत्न, शिव,",
  "प्रेम, विरेंद्र फिज्जा, दक्ष, देवांशी, मयुर, ऋत्वीक",
];

function Divider() {
  return (
    <div className="flex items-center gap-2 sm:gap-3 my-4 sm:my-6 w-full max-w-md mx-auto px-4">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D4AF70]/40" />
      <span className="text-[#D4AF70] text-[10px] sm:text-xs tracking-wider shrink-0">✦ ✦ ✦</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D4AF70]/40" />
    </div>
  );
}

export default function InvitationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section id="invitation" className="relative py-12 sm:py-20 md:py-32 overflow-hidden w-full min-h-screen bg-[#060104]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060104] via-[#180818] to-[#060104]" />

      {/* Subtle mandala watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] sm:opacity-[0.03] pointer-events-none overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-auto max-w-[90vw] aspect-square">
          {[60, 120, 180, 240, 300].map((r, i) => (
            <circle key={i} cx="350" cy="350" r={r} stroke="#D4AF70" strokeWidth="1.5" fill="none"
              strokeDasharray={i % 2 === 0 ? "10 5" : "none"} />
          ))}
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i * 360) / 24;
            const rad = (a * Math.PI) / 180;
            return (
              <line key={i} x1={350} y1={350}
                x2={350 + 300 * Math.cos(rad)} y2={350 + 300 * Math.sin(rad)}
                stroke="#D4AF70" strokeWidth="0.5" opacity="0.6" />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <div ref={ref} className="text-center mb-8 sm:mb-14 px-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="font-montserrat text-[10px] sm:text-xs uppercase tracking-widest text-[#D4AF70] mb-2 sm:mb-4"
          >
            विवाह पत्रिका
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-script text-3xl sm:text-5xl md:text-7xl gold-gradient mb-3 sm:mb-6 break-words px-2"
          >
            Wedding Invitation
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

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-xl sm:rounded-3xl overflow-hidden mx-auto w-full backdrop-blur-md"
        >
          {/* Gold top border */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent" />

          {/* Fluid structural padding to prevent side clipping */}
          <div className="px-4 py-6 xs:p-6 sm:p-10 md:p-12 flex flex-col justify-center items-center text-center w-full">

            {/* Blessings */}
            <div className="text-center mb-4 sm:mb-6 space-y-1 w-full px-2">
              {blessings.map((b, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="font-cormorant text-xs sm:text-base md:text-lg text-[#D4AF70] leading-relaxed break-words"
                >
                  {b}
                </motion.p>
              ))}
            </div>

            <Divider />

            {/* Intro line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="font-cormorant text-sm sm:text-lg text-[#FDF9F2]/80 text-center italic mb-4 sm:mb-6 leading-relaxed w-full px-2 break-words"
            >
              स.न.वि.वि. श्री कृपेकरुन आमचे घरी
            </motion.p>

            {/* Groom block */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass-dark rounded-xl p-4 sm:p-6 mb-4 sm:mb-5 text-center w-full max-w-xl mx-auto"
            >
              <p className="font-script text-2xl sm:text-4xl md:text-5xl mb-1 sm:mb-2 break-words px-1"
                style={{ color: "#F0D090", textShadow: "0 0 20px rgba(201,168,76,0.2)" }}>
                चि. सौरभ
              </p>
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/60 mb-2 sm:mb-4">Saurabh Mandlik · Groom</p>
              <div className="text-center space-y-1 px-1">
                <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/70 leading-relaxed break-words">
                  (कै. बाबुराव तुकाराम मंडलिक यांचे नातू)
                </p>
                <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/80 leading-relaxed break-words">
                  सौ. सुवर्णा व श्री. नानासाहेब बाबूराव मंडलिक यांचे चिरंजीव
                </p>
                <p className="font-cormorant text-xs sm:text-sm text-[#D4AF70]/70 italic break-words">
                  रा. लेगरे, ता. खानापूर, जि. सांगली
                </p>
              </div>
            </motion.div>

            <div className="text-center my-2 sm:my-4">
              <span className="font-script text-2xl sm:text-4xl text-[#D4AF70]/80">आणि</span>
            </div>

            {/* Bride block */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0 }}
              className="glass-dark rounded-xl p-4 sm:p-6 mb-5 sm:mb-6 text-center w-full max-w-xl mx-auto"
            >
              <p className="font-script text-2xl sm:text-4xl md:text-5xl mb-1 sm:mb-2 break-words px-1"
                style={{ color: "#F0D090", textShadow: "0 0 20px rgba(201,168,76,0.2)" }}>
                चि. सौ. कां. प्रियांका
              </p>
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/60 mb-2 sm:mb-4">Priyanka Kabade · Bride</p>
              <div className="text-center space-y-1 px-1">
                <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/80 leading-relaxed break-words">
                  सौ. संगिता व श्री. अशोक किसन कबाडे यांची सुकन्या
                </p>
                <p className="font-cormorant text-xs sm:text-sm text-[#D4AF70]/70 italic break-words">
                  रा. पंचशील नगर, सांगली
                </p>
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.1 }}
              className="text-center mb-4 sm:mb-5 w-full px-2"
            >
              <p className="font-script text-3xl sm:text-5xl md:text-6xl gold-gradient mb-2 break-words">यांचा शुभविवाह</p>
              <div className="flex items-center justify-center gap-2 mt-1 max-w-xs mx-auto">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF70]/60" />
                <span className="text-[#D4AF70] text-xs shrink-0">卐</span>
                <span className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 shrink-0">Shubh Vivah</span>
                <span className="text-[#D4AF70] text-xs shrink-0">卐</span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF70]/60" />
              </div>
            </motion.div>

            <Divider />

            {/* Poem */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.2 }}
              className="glass-dark rounded-xl p-4 sm:p-6 text-center mb-5 sm:mb-6 w-full max-w-xl mx-auto"
            >
              {poem.split("\n").map((line, i) => (
                <p key={i} className="font-cormorant text-xs sm:text-base md:text-lg text-[#FDF9F2]/80 leading-relaxed italic break-words whitespace-normal px-1">
                  {line}
                </p>
              ))}
            </motion.div> */}

            <p className="font-cormorant text-center text-sm sm:text-lg text-[#FDF9F2]/70 mb-4 sm:mb-5">आपले नम्र</p>

            {/* Parents */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.3 }}
              className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 mb-5 sm:mb-6 w-full px-1"
            >
              {parents.map((p, i) => (
                <p key={i} className="font-cormorant text-xs sm:text-base md:text-lg text-[#F0D090] text-center leading-snug break-words px-1">
                  {p}
                </p>
              ))}
            </motion.div>

            <Divider />

            {/* Well-wishers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.4 }}
              className="w-full"
            >
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 text-center mb-3 sm:mb-4">
                आपले स्नेहांकित
              </p>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-x-2 gap-y-1 w-full px-1">
                {wellwishers.map((w, i) => (
                  <p key={i} className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/75 text-center leading-snug py-1.5 border-b border-[#D4AF70]/10 last:border-0 break-words px-1">
                    {w}
                  </p>
                ))}
              </div>
            </motion.div>

            <Divider />

            {/* Welcomers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5 }}
              className="w-full px-2"
            >
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 text-center mb-2 sm:mb-4">
                आपले स्वागतीत्सुक
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1 w-full text-center">
                {welcomers.map((w, i) => (
                  <span key={i} className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/70 break-words">
                    {w}{i < welcomers.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
            </motion.div>

            <Divider />

            {/* Organizations */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.55 }}
              className="w-full px-2"
            >
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 text-center mb-2">
                कार्यवाहक
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1 mb-4 sm:mb-6 text-center">
                {organizations.map((o, i) => (
                  <span key={i} className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/70 break-words">
                    {o}{i < organizations.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 text-center mb-2">
                फर्म
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1 text-center">
                {firms.map((f, i) => (
                  <span key={i} className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/70 break-words">
                    {f}{i < firms.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>
            </motion.div>

            <Divider />

            {/* Venue box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.6 }}
              className="glass-dark rounded-xl p-4 sm:p-6 text-center mb-5 sm:mb-6 w-full max-w-xl mx-auto"
            >
              <p className="font-script text-xl sm:text-3xl gold-gradient mb-1 break-words px-1">मंडलिक 卐 कबाडे</p>
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70] mb-3 sm:mb-4">शुभविवाह</p>

              <div className="space-y-1.5 px-1">
                <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70">विवाह स्थळ</p>
                <p className="font-cormorant text-base sm:text-lg md:text-xl text-[#FDF9F2]/90 leading-snug break-words">
                  श्री रामकृष्णाई (R.K.) मंगल कार्यालय
                </p>
                <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/60 break-words">
                  पार्थ पेट्रोल पंपासमोर, लेंगरे , ता. खानापूर, जि. सांगली.
                </p>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[#D4AF70]/20 w-full">
                <div className="text-center px-1 border-b xs:border-b-0 xs:border-r border-[#D4AF70]/10 xs:pb-0 pb-3">
                  <p className="font-montserrat text-[8px] sm:text-[10px] uppercase tracking-widest text-[#D4AF70]/60 mb-1">हळदी समारंभ</p>
                  <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/80 break-words">शुक्रवार, दि. ०३/०७/२०२६</p>
                  <p className="font-cormorant text-xs sm:text-sm text-[#D4AF70] font-medium mt-0.5">सकाळी ९.३० मि.</p>
                </div>
                <div className="text-center px-1 pt-1 xs:pt-0">
                  <p className="font-montserrat text-[8px] sm:text-[10px] uppercase tracking-widest text-[#D4AF70]/60 mb-1">विवाह मुहूर्त</p>
                  <p className="font-cormorant text-xs sm:text-xs text-[#FDF9F2]/60 break-words mb-0.5">मिती ज्येष्ठ कृ. ३ शके १९४८</p>
                  <p className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/80 break-words">शुक्रवार दि. ०३/०७/२०२६</p>
                  <p className="font-cormorant text-xs sm:text-sm text-[#D4AF70] font-medium mt-0.5">दु. १२ वा. ४३ मि.</p>
                </div>
              </div>
            </motion.div>

            {/* Young invitees */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.65 }}
              className="text-center mb-4 sm:mb-5 w-full px-2"
            >
              <p className="font-montserrat text-[9px] sm:text-xs uppercase tracking-widest text-[#D4AF70]/70 mb-2">
                छोटे निमंत्रक
              </p>
              {youngInvitees.map((y, i) => (
                <p key={i} className="font-cormorant text-xs sm:text-base text-[#FDF9F2]/70 break-words leading-relaxed">{y}</p>
              ))}
            </motion.div>

            <Divider />

            {/* Closing */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.7 }}
              className="font-script text-xl sm:text-3xl text-center gold-gradient px-2 w-full break-words leading-relaxed"
            >
              "आपली उपस्थिती हाच अनमोल आहेर...!"
            </motion.p>
          </div>

          {/* Gold bottom border */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}