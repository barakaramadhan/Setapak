import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

function ProblemSection() {
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const lineY = useTransform(scrollYProgress, [0, 1], [15, -15]);
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-cream flex px-16 py-28 gap-40 max-xl:gap-16 max-xl:px-12 max-xl:py-24 max-lg:gap-20 max-lg:px-8 max-lg:py-16 max-md:flex-col max-md:gap-12 max-md:px-6 max-md:py-16 max-sm:px-5 max-sm:py-12 max-sm:gap-10">
      <div className="min-w-0 max-xl:w-[56%] max-xl:shrink-0 max-lg:w-[54%] max-md:w-full">
        <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">THE PROBLEM</h3>
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[495px] font-clash font-bold text-5xl text-black max-lg:text-[40px] max-lg:leading-[1.08] max-md:max-w-[520px] max-md:text-[44px] max-md:leading-[1.02] max-sm:text-[38px] max-sm:leading-[1.02]"
        >
          The hard part isn't just choosing where to go.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-dark-description font-jakarta text-base font-normal pt-6 max-w-[500px] max-lg:text-sm max-lg:pt-4 max-lg:max-w-[430px] max-md:max-w-none max-md:text-[15px] max-sm:text-sm max-sm:pt-4"
        >
          The budget is hard to control, everyone wants something different, and the ideas are
          scattered everywhere.
        </motion.p>

        {/* Hanya bagian ini yang diubah */}
        <div
          ref={visualRef}
          className="relative w-[720px] h-[240px] mt-8 max-xl:w-full max-xl:h-[205px] max-xl:mt-6 max-lg:h-[175px] max-md:h-[195px] max-md:mt-8 max-sm:hidden"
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
            <mask id="problem-line" maskUnits="userSpaceOnUse">
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, delay: 0.9, ease: "easeInOut" }}
                d="M94.1 109.9C111.9 89.6 133.3 74.9 157.3 74.9C197.8 74.9 228.5 110.5 259.8 127.7C274.5 137.5 286.8 145.5 300.3 145.5C326.7 145.5 339 130.1 355 104.4C382 61.4 403.5 26.4 429.9 26.4C440.3 26.4 444.6 35.6 444.6 49.1C444.6 92.1 417 135.1 417 171.9C417 196.4 431.1 208.7 452.6 208.7C510.9 208.7 578.4 153.5 596.2 100.1"
                stroke="#fff"
                strokeWidth="10"
              />
            </mask>
            <path
              mask="url(#problem-line)"
              className="stroke-[#C0473A]"
              d="M94.1 109.9C111.9 89.6 133.3 74.9 157.3 74.9C197.8 74.9 228.5 110.5 259.8 127.7C274.5 137.5 286.8 145.5 300.3 145.5C326.7 145.5 339 130.1 355 104.4C382 61.4 403.5 26.4 429.9 26.4C440.3 26.4 444.6 35.6 444.6 49.1C444.6 92.1 417 135.1 417 171.9C417 196.4 431.1 208.7 452.6 208.7C510.9 208.7 578.4 153.5 596.2 100.1"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeDasharray="2.6 12"
            />
          </motion.svg>

          {/* card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -90, y: -90, rotate: -25 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.45, duration: 1.2, delay: 0.15 }}
            drag
            dragSnapToOrigin
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-0 top-12 flex items-center bg-dark-blue w-[210px] h-[105px] gap-3 px-5 py-4 rounded-3xl -rotate-12 shadow-sm max-xl:top-10 max-xl:w-[32%] max-xl:h-[90px] max-xl:gap-2.5 max-xl:px-4 max-xl:py-3 max-lg:top-8 max-lg:h-[78px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl max-md:top-9 max-md:h-[86px] max-md:px-3.5"
          >
            <i className="fi fi-sr-play text-white text-lg shrink-0 max-xl:text-sm max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-white leading-tight max-xl:text-sm max-lg:text-[11px] max-md:text-xs">
                Saved TikTok
              </h2>
              <p className="font-jakarta font-normal text-sm text-white mt-1 max-xl:text-xs max-lg:text-[9.5px] max-lg:mt-0.5 max-md:text-[10.5px]">
                “Hidden beach!”
              </p>
            </div>
          </motion.div>

          {/* card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 110, rotate: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.45, duration: 1.2, delay: 0.4 }}
            drag
            dragSnapToOrigin
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-[245px] top-16 flex items-center bg-white w-[215px] h-[102px] gap-3 px-5 py-4 rounded-3xl rotate-3 border-2 border-crimson-muted max-xl:left-[34%] max-xl:top-12 max-xl:w-[33%] max-xl:h-[88px] max-xl:gap-2.5 max-xl:px-4 max-xl:py-3 max-lg:top-10 max-lg:h-[76px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl max-md:top-11 max-md:h-[84px] max-md:px-3.5"
          >
            <i className="fi fi-sr-marker text-dark-blue text-xl shrink-0 max-xl:text-sm max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight max-xl:text-sm max-lg:text-[11px] max-md:text-xs">
                Map pin
              </h2>
              <p className="font-jakarta font-normal text-sm text-dark-blue max-xl:text-xs max-lg:text-[9.5px] max-md:text-[10.5px]">
                “12 places saved”
              </p>
            </div>
          </motion.div>

          {/* card 3 */}
          <motion.div
            initial={{ opacity: 0, x: 110, y: -80, rotate: 28 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.45, duration: 1.2, delay: 0.65 }}
            drag
            dragSnapToOrigin
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-[495px] top-10 flex items-center bg-[#CFA967] w-[220px] h-[112px] gap-3 px-5 py-4 rounded-3xl rotate-12 max-xl:left-[68.5%] max-xl:top-9 max-xl:w-[32.5%] max-xl:h-[96px] max-xl:gap-2.5 max-xl:px-4 max-xl:py-3 max-lg:top-7 max-lg:h-[82px] max-lg:gap-2 max-lg:px-3 max-lg:py-2.5 max-lg:rounded-2xl max-md:top-8 max-md:h-[92px] max-md:px-3.5"
          >
            <i className="fi fi-sr-note-sticky text-dark-blue text-lg shrink-0 max-xl:text-sm max-lg:text-xs"></i>
            <div className="min-w-0">
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight max-xl:text-sm max-lg:text-[11px] max-md:text-xs">
                Note
              </h2>
              <p className="font-jakarta font-normal text-sm text-black text-dark-blue leading-snug max-xl:text-[11px] max-lg:text-[9px] max-md:text-[10px]">
                Mom : Beach <br />
                Dad : City tour?
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 min-w-0 max-md:grid max-md:grid-cols-3 max-md:gap-5 max-md:items-stretch max-sm:grid-cols-1 max-sm:gap-5">
        {/* 01 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-xl:gap-5 max-xl:mb-7 max-lg:gap-4 max-lg:mb-6 max-md:flex-col max-md:gap-3 max-md:border-b-0 max-md:border-r-2 max-md:border-badge-red max-md:pr-5 max-md:pb-0 max-md:mb-0 max-sm:flex-row max-sm:gap-4 max-sm:pr-0 max-sm:pb-5 max-sm:border-r-0 max-sm:border-b-2 max-sm:border-badge-red"
        >
          <div className="flex items-start max-md:pb-1 max-md:w-full max-sm:w-auto max-sm:pb-0">
            <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px] max-md:leading-none">
              01
            </h3>
            <h2 className="hidden max-md:block max-sm:hidden font-jakarta font-bold text-base text-black leading-snug max-md:pl-3">
              The budget is hard to control
            </h2>
          </div>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-xl:text-lg max-lg:text-base max-lg:pb-1 max-md:hidden max-sm:block max-sm:text-base max-sm:pb-1.5">
              The budget is hard to control
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none max-md:pb-3 max-sm:pb-3">
              You only realize the total is too high after logging every ticket, hotel, and meal one
              by one.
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
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-xl:gap-5 max-xl:mb-7 max-lg:gap-4 max-lg:mb-6 max-md:flex-col max-md:gap-3 max-md:border-b-0 max-md:border-r-2 max-md:border-badge-red max-md:pr-5 max-md:pb-0 max-md:mb-0 max-sm:flex-row max-sm:gap-4 max-sm:pr-0 max-sm:pb-5 max-sm:border-r-0 max-sm:border-b-2 max-sm:border-badge-red"
        >
          <div className="flex items-start max-md:pb-1 max-md:w-full max-sm:w-auto max-sm:pb-0">
            <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px] max-md:leading-none">
              02
            </h3>
            <h2 className="hidden max-md:block max-sm:hidden font-jakarta font-bold text-base text-black leading-snug max-md:pl-3">
              Hard to bring everyone's wishes together
            </h2>
          </div>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-xl:text-lg max-lg:text-base max-lg:pb-1 max-md:hidden max-sm:block max-sm:text-base max-sm:pb-1.5">
              Hard to bring everyone's wishes together
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none max-md:pb-3 max-sm:pb-3">
              One wants the beach, another wants the city, and the plan never comes together in one
              place.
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
          className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8 max-xl:gap-5 max-lg:gap-4 max-lg:mb-0 max-md:flex-col max-md:gap-3 max-md:border-b-0 max-md:border-r-0 max-md:pr-0 max-md:pb-0 max-sm:flex-row max-sm:gap-4 max-sm:pb-0 max-sm:border-b-0"
        >
          <div className="flex items-start max-md:pb-1 max-md:w-full max-sm:w-auto max-sm:pb-0">
            <h3 className="font-clash font-bold text-4xl text-crimson-muted shrink-0 max-lg:text-[28px] max-md:leading-none">
              03
            </h3>
            <h2 className="hidden max-md:block max-sm:hidden font-jakarta font-bold text-base text-black leading-snug max-md:pl-3">
              Saved TikToks, Maps pins, and notes don't connect
            </h2>
          </div>
          <div className="min-w-0">
            <h2 className="font-jakarta font-bold text-xl text-black pb-2 max-xl:text-lg max-lg:text-base max-lg:pb-1 max-md:hidden max-sm:block max-sm:text-base max-sm:pb-1.5">
              Saved TikToks, Maps pins, and notes don't connect
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2 max-lg:text-xs max-lg:max-w-none max-md:pb-3 max-sm:pb-3">
              The ideas are all there, but they're scattered and never become one plan.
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
