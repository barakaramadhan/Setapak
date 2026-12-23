import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";
import ImageFull from "../../../assets/images/fullimagehero.webp";
import ImageGapura from "../../../assets/images/gapuraimage.webp";
import SwapButton from "../../../components/ui/SwapButton";

function Letters() {
  return (
    <span className="flex overflow-hidden">
      {[..."SETAPAK"].map((huruf, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", rotate: i % 2 ? 14 : -14 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.45, duration: 1.1, delay: 0.3 + i * 0.14 }}
        >
          {huruf}
        </motion.span>
      ))}
    </span>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <section className="relative h-[95vh] w-full overflow-hidden rounded-b-4xl bg-black">
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src={ImageFull}
        alt="full image"
        className="absolute -inset-px size-[calc(100%+2px)] max-w-none object-cover object-bottom"
      />

      {/* text full color */}
      <h1 className="absolute inset-0 z-10 flex items-center justify-center font-clash-static font-bold text-[180px] max-lg:text-[120px] max-sm:text-[64px] text-white/79">
        <Letters />
      </h1>

      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src={ImageGapura}
        alt="gapura & orang"
        className="absolute -inset-px z-20 size-[calc(100%+2px)] max-w-none object-cover object-bottom"
      />

      {/* text border doang */}
      <h1
        aria-hidden="true"
        className="absolute inset-0 z-30 flex items-center justify-center font-clash-static font-bold text-[180px] max-lg:text-[120px] max-sm:text-[64px] text-transparent [-webkit-text-stroke:1.5px_white]"
      >
        <Letters />
      </h1>

      {/* desc and button */}
      <div className="absolute bottom-12 left-0 right-0 z-40 flex items-center justify-between px-14 max-sm:flex-col max-sm:items-start max-sm:gap-5 max-sm:px-5 max-sm:bottom-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: "easeOut" }} className="max-w-[500px] text-base font-jakarta font-semibold text-white">
          Every journey starts with a plan. Let SETAPAK turn your travel ideas
          into personalized itineraries, tailored to your budget and
          preferences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
          whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
        >
        <SwapButton onClick={() => navigate("/chats")}>
          Let's Go
        </SwapButton>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
