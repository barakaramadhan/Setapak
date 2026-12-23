import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

export default function CountUp({ to, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const run = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => (ref.current.textContent = v.toFixed(decimals)),
    });
    return () => run.stop();
  }, [inView, to, decimals]);
  return <span ref={ref}>{to.toFixed(decimals)}</span>;
}
