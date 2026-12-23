import CountUp from "../../../components/ui/CountUp";
import { motion } from "framer-motion";
import React from "react";
import ImageBali from "../../../assets/images/bali.webp";
import ImageLombok from "../../../assets/images/lombok.webp";

function CompareSection() {
  return (
    <section className="bg-[#FFE6DC] px-16 py-28 max-md:px-5 max-md:py-16">
      <div className="flex items-center gap-9 max-xl:flex-col max-xl:items-start">
        <div>
          <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
            COMPARE
          </h3>
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }} className="font-clash font-bold text-5xl max-sm:text-4xl text-dark-blue max-w-[789px]">
            Bali or Lombok? Let the data decide.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }} className="font-jakarta font-normal text-base text-dark-description max-w-[617px] pt-6">
            Pick two destinations and enter your budget. Setapak compares costs
            and atmosphere, then tells you which one fits.
          </motion.p>
        </div>

        <div className="relative w-[489px] h-[230px] mt-4 max-sm:[zoom:0.68]">
          <svg
            width="489"
            height="230"
            viewBox="0 0 489 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative"
          >
            <path
              d="M1.5 146.6C25 173 52 190 80 195C100 199 120 197 138 193C165 186 182 163 182 135C182 115 171 104 158 104C143 104 134 116 134 132C134 160 155 180 188 180C235 180 292 148 292 98C292 45 325 18 374 18C392 18 409 22 425 27.5"
              stroke="#B84C3E"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="3 8"
            />
            <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} whileHover={{ scale: 1.15, rotate: 8 }} whileTap={{ scale: 0.9 }} transition={{ type: "spring", bounce: 0.55, delay: 0.3 }}>
            <path
              d="M474.308 7.64052L444.764 2.43107C437.149 1.08843 429.888 6.17279 428.545 13.7873L423.336 43.3315C421.993 50.9461 427.078 58.2073 434.692 59.5499L464.237 64.7594C471.851 66.102 479.112 61.0177 480.455 53.4031L485.664 23.8589C487.007 16.2444 481.923 8.98317 474.308 7.64052Z"
              fill="#D2AE72"
            />
            <path
              d="M452.547 44.6742C452.547 44.6742 462.51 38.5614 463.66 32.037C464.063 29.7516 463.542 27.3998 462.211 25.4988C460.879 23.5978 458.848 22.3035 456.562 21.9005C454.277 21.4975 451.925 22.0189 450.024 23.35C448.123 24.6811 446.829 26.7128 446.426 28.9982C445.275 35.5225 452.547 44.6742 452.547 44.6742Z"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="#152032"
            />
            <path
              d="M458.12 31.0603C457.821 32.76 456.2 33.8949 454.5 33.5952C452.8 33.2955 451.665 31.6747 451.965 29.975C452.265 28.2753 453.886 27.1404 455.585 27.4401C457.285 27.7398 458.42 29.3606 458.12 31.0603Z"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="#152032"
            />
            </motion.g>
            <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} whileHover={{ scale: 1.15, rotate: 8 }} whileTap={{ scale: 0.9 }} transition={{ type: "spring", bounce: 0.55, delay: 0.5 }}>
            <path
              d="M118.425 166.59L90.8508 171.452C83.2363 172.794 78.1519 180.056 79.4946 187.67L84.3567 215.245C85.6993 222.859 92.9606 227.944 100.575 226.601L128.15 221.739C135.764 220.396 140.849 213.135 139.506 205.52L134.644 177.946C133.301 170.331 126.04 165.247 118.425 166.59Z"
              fill="#2A466B"
            />
            <path
              d="M118.964 183.08L108.554 197.947M108.554 197.947L97.4035 195.174L118.964 183.08L114.973 207.477L108.554 197.947Z"
              strokeWidth="2.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="white"
            />
            </motion.g>
          </svg>
          <div className="bg-[#FFF8F4] w-[250px] h-[130px] py-6 px-7 rounded-3xl absolute left-[150px] top-[38px] -rotate-4">
            <p className="font-jakarta font-normal text-sm text-blue-dark pb-2">
              Your budget
            </p>
            <h2 className="font-clash font-bold text-3xl text-blue-dark pb-3">
              IDR <CountUp to={3} decimals={1} />M
            </h2>
            <motion.div initial={{ width: 0 }} whileInView={{ width: 148 }} transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }} className="bg-red-muted h-[10px] rounded-full"></motion.div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-16">
        {/* compare bali to lombok */}
        <motion.div
          initial={{ opacity: 0, x: -80, rotate: -6 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.35, duration: 1.1 }}
          whileHover={{ y: -12, scale: 1.03, rotate: -1.5 }} whileTap={{ scale: 0.98 }} className="bg-blue-dark rounded-2xl overflow-hidden shadow-md">
          <img
            src={ImageBali}
            alt="Bali"
            className="w-full h-36 object-cover object-center transition-transform duration-500 hover:scale-105"
          />
          <div className="px-6 py-8">
            <h2 className="font-clash font-bold text-3xl text-white mb-2">
              Bali
            </h2>
            <div className="flex items-center justify-between">
              <h3 className="font-jakarta font-normal text-sm text-white">
                Estimated total
              </h3>
              <p className="font-jakarta font-bold text-sm text-white">
                IDR 3.8M
              </p>
            </div>
            <div className="flex items-center justify-between py-2">
              <h3 className="font-jakarta font-normal text-sm text-white">
                Stay per night
              </h3>
              <p className="font-jakarta font-bold text-sm text-white">
                IDR 450K
              </p>
            </div>
            <div className="flex items-center justify-between py-2">
              <h3 className="font-jakarta font-normal text-sm text-white">
                Vibe
              </h3>
              <p className="font-jakarta font-bold text-sm text-white">
                Lively, crowded
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hanya bagian ini yang diubah */}
        <motion.div
          initial={{ opacity: 0, x: 80, rotate: 6 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.35, duration: 1.1 }}
          whileHover={{ y: -12, scale: 1.03, rotate: 1.5 }} whileTap={{ scale: 0.98 }} className="relative bg-brown-muted rounded-2xl shadow-md">
          <motion.div initial={{ opacity: 0, scale: 2.5, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: -4 }} viewport={{ once: true }} transition={{ type: "spring", bounce: 0.5, delay: 1.1 }} className="bg-red-muted px-6 py-2 rounded-full absolute -top-4 right-8 z-10">
            <p className="font-jakarta font-bold text-base text-white text-center">
              Fits your budget
            </p>
          </motion.div>
          <div className="overflow-hidden rounded-t-2xl">
            <img
            src={ImageLombok}
            alt="Lombok"
            className="w-full h-36 object-cover object-center transition-transform duration-500 hover:scale-105"
          />
          </div>
          <div className="px-6 py-8">
            <h2 className="font-clash font-bold text-3xl text-blue-dark mb-2">
              Lombok
            </h2>
            <div className="flex items-center justify-between">
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">
                Estimated total
              </h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                IDR 2.9M
              </p>
            </div>
            <div className="flex items-center justify-between py-2">
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">
                Stay per night
              </h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                IDR 320K
              </p>
            </div>
            <div className="flex items-center justify-between py-2">
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">
                Vibe
              </h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                Calm, scenic
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CompareSection;