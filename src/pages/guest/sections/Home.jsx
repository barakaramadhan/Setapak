import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ImageFull from "../../../assets/images/home/hero-bg.webp";
import ImageGapura from "../../../assets/images/home/hero-gapura.webp";
import SwapButton from "../../../components/ui/SwapButton";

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
      <h1 className="absolute inset-0 z-10 flex items-center justify-center font-clash-static font-bold text-[180px] max-lg:text-[140px] text-white/79 max-md:text-[118px] max-sm:text-[74px]">
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
          >
            SETAPAK
          </motion.span>
        </span>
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
        className="absolute inset-0 z-30 flex items-center justify-center font-clash-static font-bold text-[180px] max-lg:text-[140px] text-transparent [-webkit-text-stroke:1.5px_white] max-md:text-[118px] max-sm:text-[74px]"
      >
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
          >
            SETAPAK
          </motion.span>
        </span>
      </h1>

      {/* desc and button */}
      <div className="absolute bottom-12 left-0 right-0 z-40 flex items-center justify-between px-14 max-md:bottom-8 max-md:px-6 max-md:gap-5 max-sm:bottom-7 max-sm:px-5 max-sm:flex-col max-sm:items-stretch max-sm:gap-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: "easeOut" }}
          className="max-w-[500px] text-base font-jakarta font-semibold text-white max-md:max-w-[400px] max-md:text-sm max-sm:max-w-none max-sm:font-bold max-sm:text-center"
        >
          Every journey starts with a plan. Let SETAPAK turn your travel ideas
          into personalized itineraries, tailored to your budget and
          preferences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
          whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
          className="shrink-0 max-sm:w-full max-sm:flex max-sm:justify-center"
        >
          <div className="max-md:hidden">
            <SwapButton
              onClick={() => navigate("/chats")}
              pillClassName="bg-[#CFA766] text-[#1F1B16] ring-0"
              circleClassName="bg-[#CFA766] text-[#1F1B16] ring-0"
            >
              Let's Go
            </SwapButton>
          </div>

          <button
            onClick={() => navigate("/chats")}
            type="button"
            className="hidden max-md:inline-flex items-center gap-4 rounded-full bg-[#CFA766] px-6 py-3 font-jakarta text-base font-bold text-[#1F1B16] shadow-lg transition-transform active:scale-95 max-sm:flex max-sm:w-[92%] max-sm:justify-center max-sm:gap-2 max-sm:rounded-2xl max-sm:py-3.5"
          >
            <span>Let's Go</span>
            <i
              aria-hidden="true"
              className="fi fi-br-angle-right text-sm leading-none pt-1"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
