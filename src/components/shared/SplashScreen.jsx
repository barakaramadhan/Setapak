import { motion } from "framer-motion";
import { useEffect } from "react";
import Logo from "../../assets/images/logo/logo-setapak.webp";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-2 bg-dark-blue"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="font-jakarta text-5xl font-bold text-white max-sm:text-3xl"
      >
        Welcome To
      </motion.p>

      {/* logo muncul setelah tulisan */}
      <motion.img
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
        src={Logo}
        alt="SETAPAK"
        className="w-80 max-md:w-64 max-sm:w-52"
      />

      <p className="absolute inset-x-0 bottom-10 px-5 text-center font-jakarta text-base font-medium text-white/30 max-sm:text-xs">
        LOADING KNOWLEDGE, PLEASE WAIT!
      </p>
    </motion.div>
  );
}

export default SplashScreen;
