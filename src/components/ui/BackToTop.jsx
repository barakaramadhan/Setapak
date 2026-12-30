import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useState } from "react";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  // tombol muncul setelah user scroll lebih dari 100px
  const lenis = useLenis(({ scroll }) => setVisible(scroll > 100));

  if (!visible) return null;

  return (
    <motion.button
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      type="button"
      aria-label="Back to top"
      onClick={() => lenis?.scrollTo(0)}
      className="fixed bottom-8 right-8 z-40 flex size-12 cursor-pointer items-center justify-center rounded-full bg-dark-blue text-white shadow-lg max-sm:bottom-5 max-sm:right-5 max-sm:size-10"
    >
      <i
        aria-hidden="true"
        className="fi fi-rr-arrow-up text-lg leading-none max-sm:text-base"
      />
    </motion.button>
  );
}

export default BackToTop;
