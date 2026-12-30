import { MotionConfig } from "framer-motion";
import { useRef } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import BackToTop from "../ui/BackToTop";
import useScrollAnimations from "../../hooks/useScrollAnimations";

function GuestLayout() {
  const mainRef = useRef(null);
  const footerRef = useRef(null);

  useScrollAnimations(mainRef, footerRef);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main ref={mainRef} className="overflow-x-clip">
        <Outlet />
      </main>
      <div ref={footerRef} className="overflow-hidden">
        <Footer />
      </div>
      <BackToTop />
    </MotionConfig>
  );
}

export default GuestLayout;
