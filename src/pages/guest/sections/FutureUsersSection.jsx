import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageAtas from "../../../assets/images/future-users/top.webp";
import ImageBawah from "../../../assets/images/future-users/bottom.webp";

gsap.registerPlugin(ScrollTrigger);

// Angka naik dari 0 saat terlihat di layar
function CountUp({ to }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;

    const ctx = gsap.context(() => {
      const count = { value: 0 };

      gsap.to(count, {
        value: to,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => (el.textContent = `${Math.round(count.value)}%`),
      });
    });

    return () => ctx.revert();
  }, [to]);

  return <span ref={ref}>0%</span>;
}
function FutureUsersSection() {
  return (
    <section className="relative overflow-hidden bg-brown-muted px-16 py-28 mx-4 rounded-4xl max-lg:px-8 max-lg:py-16 max-lg:mx-2 max-lg:rounded-3xl max-sm:px-5 max-sm:py-12 max-sm:mx-3 max-sm:rounded-3xl">
      <img
        src={ImageAtas}
        alt=""
        className="pointer-events-none select-none absolute top-0 left-0 w-72 md:w-96 max-lg:w-56 max-sm:w-36 max-sm:opacity-50 object-contain"
      />
      <div className="text-center relative z-10 max-sm:text-left">
        <h3 className="font-jakarta font-bold text-sm pb-2.5 text-blue-dark">
          FROM OUR FUTURE USERS
        </h3>
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-clash font-bold text-5xl text-blue-dark max-w-[789px] mx-auto max-lg:text-[42px] max-lg:leading-tight max-sm:text-[38px] max-sm:leading-[1.02] max-sm:mx-0"
        >
          We asked before we built.
        </motion.h1>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-40 pt-20 text-center max-w-5xl mx-auto max-lg:gap-10 max-lg:pt-12 max-lg:max-w-4xl max-sm:grid-cols-1 max-sm:gap-6 max-sm:pt-8 max-sm:text-left">
        <div className="max-sm:flex max-sm:items-center max-sm:gap-5">
          <h2 className="font-clash font-bold text-7xl text-blue-dark max-lg:text-[54px] max-lg:leading-none max-sm:text-[44px] max-sm:leading-none max-sm:shrink-0">
            <CountUp to={86} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2 max-lg:text-sm max-lg:max-w-[210px] max-lg:pt-3 max-sm:text-sm max-sm:max-w-none max-sm:mx-0 max-sm:pt-0"
          >
            want an automatic total budget estimate
          </motion.p>
        </div>
        <div className="max-sm:flex max-sm:items-center max-sm:gap-5">
          <h2 className="font-clash font-bold text-7xl text-blue-dark max-lg:text-[54px] max-lg:leading-none max-sm:text-[44px] max-sm:leading-none max-sm:shrink-0">
            <CountUp to={57} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2 max-lg:text-sm max-lg:max-w-[210px] max-lg:pt-3 max-sm:text-sm max-sm:max-w-none max-sm:mx-0 max-sm:pt-0"
          >
            want recommendations that match the mood and vibe
          </motion.p>
        </div>
        <div className="max-sm:flex max-sm:items-center max-sm:gap-5">
          <h2 className="font-clash font-bold text-7xl text-blue-dark max-lg:text-[54px] max-lg:leading-none max-sm:text-[44px] max-sm:leading-none max-sm:shrink-0">
            <CountUp to={52} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="font-jakarta font-semibold text-lg text-dark-description max-w-[300px] mx-auto pt-2 max-lg:text-sm max-lg:max-w-[210px] max-lg:pt-3 max-sm:text-sm max-sm:max-w-none max-sm:mx-0 max-sm:pt-0"
          >
            want routes that are ordered automatically
          </motion.p>
        </div>
      </div>
      <img
        src={ImageBawah}
        alt=""
        className="pointer-events-none select-none absolute bottom-0 right-0 w-72 md:w-96 max-lg:w-56 max-sm:w-36 max-sm:opacity-50 object-contain"
      />
    </section>
  );
}

export default FutureUsersSection;
