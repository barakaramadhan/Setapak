import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useScrollAnimations(mainRef, footerRef) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // How It Works menimpa section Compare
      const compare = document.getElementById("compare");

      if (compare) {
        ScrollTrigger.create({
          trigger: compare,
          // section lebih pendek dari layar: tahan di atas, kalau lebih tinggi: di bawah
          start: () =>
            compare.offsetHeight < window.innerHeight
              ? "top top"
              : "bottom bottom",
          end: () => `+=${Math.min(compare.offsetHeight, window.innerHeight)}`,
          pin: compare.firstElementChild,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }

      // Footer turun dari balik konten
      gsap.fromTo(
        footerRef.current.firstElementChild,
        { yPercent: -50 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    });

    // Hitung ulang posisi saat tinggi konten berubah (mis. FAQ dibuka)
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(mainRef.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mm.revert();
    };
  }, [mainRef, footerRef]);
}

export default useScrollAnimations;
