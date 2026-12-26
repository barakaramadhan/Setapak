import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import React, { useRef } from "react";

function ProblemSection() {
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const lineY = useTransform(scrollYProgress, [0, 1], [15, -15]);
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#FFF8F4] flex px-16 py-28 gap-40 max-lg:gap-20 max-lg:px-8 max-lg:py-16">
      <div className="min-w-0 max-lg:w-[54%] max-lg:shrink-0">
        <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
          THE PROBLEM
        </h3>
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[495px] font-clash font-bold text-5xl text-black max-lg:text-[40px] max-lg:leading-[1.08]"
        >
          The hard part isn't just choosing where to go.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-dark-description font-jakarta text-base font-normal pt-6 max-w-[500px] max-lg:text-sm max-lg:pt-4 max-lg:max-w-[430px]"
        >
          The budget is hard to control, everyone wants something different, and
          the ideas are scattered everywhere.
        </motion.p>

        {/* Hanya bagian ini yang diubah */}
        <div
          ref={visualRef}
          className="relative w-[720px] h-[240px] mt-8 max-lg:w-full max-lg:h-[175px] max-lg:mt-6"
        >
          <motion.svg
            style={{ y: reduceMotion ? 0 : lineY }}
            className="w-full h-full"
            width="719"
            height="221"
            viewBox="0 0 719 221"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M94.1 109.9C111.9 89.6 133.3 74.9 157.3 74.9C197.8 74.9 228.5 110.5 259.8 127.7C274.5 137.5 286.8 145.5 300.3 145.5C326.7 145.5 339 130.1 355 104.4C382 61.4 403.5 26.4 429.9 26.4C440.3 26.4 444.6 35.6 444.6 49.1C444.6 92.1 417 135.1 417 171.9C417 196.4 431.1 208.7 452.6 208.7C510.9 208.7 578.4 153.5 596.2 100.1"
              stroke="#C0473A"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeDasharray="2.6 12"
            />
          </motion.svg>

          {/* card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
            className="absolute left-0 top-12 flex items-center bg-dark-blue w-[210px] h-[105px] gap-3 px-5 py-4 rounded-3xl -rotate-12 shadow-sm max-lg:top-8 max-lg:w-[32%] max-lg:h-[78px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl"
          >
            <i className="fi fi-sr-play text-white text-lg shrink-0 max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-white leading-tight max-lg:text-[11px]">
                Saved TikTok
              </h2>
              <p className="font-jakarta font-normal text-sm text-white mt-1 max-lg:text-[9.5px] max-lg:mt-0.5">
                “Hidden beach!”
              </p>
            </div>
          </motion.div>

          {/* card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
            className="absolute left-[245px] top-16 flex items-center bg-white w-[215px] h-[102px] gap-3 px-5 py-4 rounded-3xl rotate-3 border-2 border-crimson-muted max-lg:left-[34%] max-lg:top-10 max-lg:w-[33%] max-lg:h-[76px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl"
          >
            <i className="fi fi-sr-marker text-dark-blue text-xl shrink-0 max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight max-lg:text-[11px]">
                Map pin
              </h2>
              <p className="font-jakarta font-normal text-sm text-dark-blue max-lg:text-[9.5px]">
                “12 places saved”
              </p>
            </div>
          </motion.div>

          {/* card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
            className="absolute left-[495px] top-10 flex items-center bg-[#CFA967] w-[220px] h-[112px] gap-3 px-5 py-4 rounded-3xl rotate-12 max-lg:left-[68.5%] max-lg:top-7 max-lg:w-[32.5%] max-lg:h-[82px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl"
          >
            <i className="fi fi-sr-note-sticky text-dark-blue text-lg shrink-0 max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight max-lg:text-[11px]">
                Note
              </h2>
              <p className="font-jakarta font-normal text-sm text-black text-dark-blue leading-snug max-lg:text-[9px]">
                Mom : Beach <br />
                Dad : City tour?
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        {/* 01 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-lg:gap-4 max-lg:mb-6"
        >
          <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px]">
            01
          </h3>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-lg:text-base max-lg:pb-1">
              The budget is hard to control
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none">
              You only realize the total is too high after logging every ticket,
              hotel, and meal one by one.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px] w-fit max-lg:text-[11px]">
              48% of survey respondents
            </p>
          </div>
        </motion.div>
        {/* 02 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-lg:gap-4 max-lg:mb-6"
        >
          <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px]">
            02
          </h3>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-lg:text-base max-lg:pb-1">
              Hard to bring everyone's wishes together
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none">
              One wants the beach, another wants the city, and the plan never
              comes together in one place.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px] w-fit max-lg:text-[11px]">
              43% of survey respondents
            </p>
          </div>
        </motion.div>
        {/* 03 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-lg:gap-4 max-lg:mb-0"
        >
          <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px]">
            03
          </h3>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-lg:text-base max-lg:pb-1">
              Saved TikToks, Maps pins, and notes don't connect
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none">
              The ideas are all there, but they're scattered and never become
              one plan.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px] w-fit max-lg:text-[11px]">
              48% of survey respondents
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProblemSection;