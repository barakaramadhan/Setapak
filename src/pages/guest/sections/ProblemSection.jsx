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
    <section className="relative bg-[#FFF8F4] flex max-xl:flex-col max-xl:gap-12 px-16 py-28 max-md:px-5 max-md:py-16 gap-40">
      <div>
        <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
          THE PROBLEM
        </h3>
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-[495px] font-clash font-bold text-5xl max-sm:text-4xl text-black">
          The hard part isn't just choosing where to go.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }} className="text-dark-description font-jakarta text-base font-normal pt-6 max-w-[500px]">
          The budget is hard to control, everyone wants something different, and
          the ideas are scattered everywhere.
        </motion.p>

        {/* Hanya bagian ini yang diubah */}
        <div ref={visualRef} className="relative w-[720px] h-[240px] mt-8 max-md:[zoom:0.65] max-sm:[zoom:0.47]">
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
              <motion.path initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.9, ease: "easeInOut" }} d="M94.1 109.9C111.9 89.6 133.3 74.9 157.3 74.9C197.8 74.9 228.5 110.5 259.8 127.7C274.5 137.5 286.8 145.5 300.3 145.5C326.7 145.5 339 130.1 355 104.4C382 61.4 403.5 26.4 429.9 26.4C440.3 26.4 444.6 35.6 444.6 49.1C444.6 92.1 417 135.1 417 171.9C417 196.4 431.1 208.7 452.6 208.7C510.9 208.7 578.4 153.5 596.2 100.1" stroke="#fff" strokeWidth="10" />
            </mask>
            <path
              mask="url(#problem-line)"
              d="M94.1 109.9C111.9 89.6 133.3 74.9 157.3 74.9C197.8 74.9 228.5 110.5 259.8 127.7C274.5 137.5 286.8 145.5 300.3 145.5C326.7 145.5 339 130.1 355 104.4C382 61.4 403.5 26.4 429.9 26.4C440.3 26.4 444.6 35.6 444.6 49.1C444.6 92.1 417 135.1 417 171.9C417 196.4 431.1 208.7 452.6 208.7C510.9 208.7 578.4 153.5 596.2 100.1"
              stroke="#C0473A"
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
            drag dragSnapToOrigin whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-0 top-12 flex items-center bg-dark-blue w-[210px] h-[105px] gap-3 px-5 py-4 rounded-3xl -rotate-12 shadow-sm">
            <i className="fi fi-sr-play text-white text-lg shrink-0"></i>
            <div>
              <h2 className="font-clash font-bold text-base text-white leading-tight">
                Saved TikTok
              </h2>
              <p className="font-jakarta font-normal text-sm text-white mt-1">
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
            drag dragSnapToOrigin whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-[245px] top-16 flex items-center bg-white w-[215px] h-[102px] gap-3 px-5 py-4 rounded-3xl rotate-3 border-2 border-crimson-muted">
            <i className="fi fi-sr-marker text-dark-blue text-xl shrink-0"></i>
            <div>
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight">
                Map pin
              </h2>
              <p className="font-jakarta font-normal text-sm text-dark-blue">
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
            drag dragSnapToOrigin whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.15, zIndex: 20 }}
            className="cursor-grab touch-none active:cursor-grabbing absolute left-[495px] top-10 flex items-center bg-[#CFA967] w-[220px] h-[112px] gap-3 px-5 py-4 rounded-3xl rotate-12 ">
            <i className="fi fi-sr-note-sticky text-dark-blue text-lg shrink-0"></i>
            <div>
              <h2 className="font-clash font-bold text-base text-dark-blue leading-tight">
                Note
              </h2>
              <p className="font-jakarta font-normal text-sm text-black text-dark-blue">
                Mom : Beach <br />
                Dad : City tour?
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div>
        {/* 01 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }} className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            01
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              The budget is hard to control
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              You only realize the total is too high after logging every ticket,
              hotel, and meal one by one.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              48% of survey respondents
            </p>
          </div>
        </motion.div>
        {/* 02 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }} className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            02
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              Hard to bring everyone's wishes together
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              One wants the beach, another wants the city, and the plan never
              comes together in one place.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              43% of survey respondents
            </p>
          </div>
        </motion.div>
        {/* 03 */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }} className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            03
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              Saved TikToks, Maps pins, and notes don't connect
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              The ideas are all there, but they're scattered and never become
              one plan.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              48% of survey respondents
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProblemSection;