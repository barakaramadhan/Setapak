import { motion } from "framer-motion";
import ImageBali from "../../../assets/images/compare/bali.webp";
import ImageLombok from "../../../assets/images/compare/lombok.webp";

function CompareSection() {
  return (
    <section className="bg-badge-red px-16 py-28 max-lg:px-8 max-lg:py-16 max-md:px-6 max-md:pt-14 max-md:pb-20 max-md:h-auto max-md:overflow-x-clip max-sm:px-5 max-sm:py-12 max-sm:mb-20">
      <div className="flex items-center gap-9 max-lg:gap-6 max-md:flex-row max-md:items-center max-md:justify-between max-md:gap-6 max-sm:flex-col max-sm:items-start max-sm:gap-6">
        <div className="min-w-0 flex-1 max-md:w-full">
          <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
            COMPARE
          </h3>
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-clash font-bold text-5xl text-dark-blue max-w-[789px] max-lg:text-[42px] max-lg:leading-[1.06] max-lg:max-w-[460px] max-md:max-w-none max-md:text-[42px] max-md:leading-[1.03] max-sm:text-[38px] max-sm:leading-[1.02]"
          >
            Bali or Lombok? Let the data decide.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="font-jakarta font-normal text-base text-dark-description max-w-[617px] pt-6 max-lg:text-sm max-lg:pt-4 max-lg:max-w-[420px] max-md:max-w-none max-md:text-[15px] max-md:pt-3 max-sm:text-sm max-sm:pt-4"
          >
            Pick two destinations and enter your budget. Setapak compares costs
            and atmosphere, then tells you which one fits.
          </motion.p>
        </div>

        <div className="relative w-[489px] h-[230px] mt-4 shrink-0 max-lg:w-[410px] max-lg:h-[195px] max-lg:mt-0 max-md:w-auto max-md:h-auto max-md:mt-0 max-md:self-center max-sm:!hidden">
          <svg
            width="489"
            height="230"
            viewBox="0 0 489 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative w-full h-full max-md:hidden"
          >
            <path
              className="stroke-[#B84C3E]"
              d="M1.5 146.6C25 173 52 190 80 195C100 199 120 197 138 193C165 186 182 163 182 135C182 115 171 104 158 104C143 104 134 116 134 132C134 160 155 180 188 180C235 180 292 148 292 98C292 45 325 18 374 18C392 18 409 22 425 27.5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="3 8"
            />
            <path
              className="fill-[#D2AE72]"
              d="M474.308 7.64052L444.764 2.43107C437.149 1.08843 429.888 6.17279 428.545 13.7873L423.336 43.3315C421.993 50.9461 427.078 58.2073 434.692 59.5499L464.237 64.7594C471.851 66.102 479.112 61.0177 480.455 53.4031L485.664 23.8589C487.007 16.2444 481.923 8.98317 474.308 7.64052Z"
            />
            <path
              className="stroke-[#152032]"
              d="M452.547 44.6742C452.547 44.6742 462.51 38.5614 463.66 32.037C464.063 29.7516 463.542 27.3998 462.211 25.4988C460.879 23.5978 458.848 22.3035 456.562 21.9005C454.277 21.4975 451.925 22.0189 450.024 23.35C448.123 24.6811 446.829 26.7128 446.426 28.9982C445.275 35.5225 452.547 44.6742 452.547 44.6742Z"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="stroke-[#152032]"
              d="M458.12 31.0603C457.821 32.76 456.2 33.8949 454.5 33.5952C452.8 33.2955 451.665 31.6747 451.965 29.975C452.265 28.2753 453.886 27.1404 455.585 27.4401C457.285 27.7398 458.42 29.3606 458.12 31.0603Z"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="fill-[#2A466B]"
              d="M118.425 166.59L90.8508 171.452C83.2363 172.794 78.1519 180.056 79.4946 187.67L84.3567 215.245C85.6993 222.859 92.9606 227.944 100.575 226.601L128.15 221.739C135.764 220.396 140.849 213.135 139.506 205.52L134.644 177.946C133.301 170.331 126.04 165.247 118.425 166.59Z"
            />
            <path
              d="M118.964 183.08L108.554 197.947M108.554 197.947L97.4035 195.174L118.964 183.08L114.973 207.477L108.554 197.947Z"
              strokeWidth="2.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="white"
            />
          </svg>
          <div className="bg-cream w-[250px] h-[130px] py-6 px-7 rounded-3xl absolute left-[150px] top-[38px] -rotate-4 max-lg:w-[215px] max-lg:h-[112px] max-lg:py-4 max-lg:px-5 max-lg:left-[124px] max-lg:top-[32px] max-md:static max-md:shrink-0 max-md:w-[250px] max-md:h-[130px] max-md:py-6 max-md:px-7 max-md:-rotate-4">
            <p className="font-jakarta font-normal text-sm text-blue-dark pb-2 max-lg:text-xs max-lg:pb-1">
              Your budget
            </p>
            <h2 className="font-clash font-bold text-3xl text-blue-dark pb-3 max-lg:text-2xl max-lg:pb-2">
              IDR 3.0M
            </h2>
            <div className="bg-red-muted w-[148px] h-[10px] rounded-full max-lg:w-[122px] max-lg:h-[8px]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-16 max-lg:gap-6 max-lg:pt-12 max-md:grid-cols-2 max-md:gap-5 max-md:pt-10 max-md:max-w-[660px] max-md:mx-auto max-sm:grid-cols-1 max-sm:max-w-none max-sm:gap-6 max-sm:pt-8">
        {/* compare bali to lombok */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="bg-blue-dark rounded-2xl overflow-hidden shadow-md"
        >
          <img
            src={ImageBali}
            alt="Bali"
            className="w-full h-36 object-cover object-center transition-transform duration-500 hover:scale-105 max-md:h-32 max-sm:h-40"
          />
          <div className="px-6 py-8 max-lg:px-5 max-lg:py-6 max-md:px-5 max-md:py-5 max-sm:px-5 max-sm:py-6">
            <h2 className="font-clash font-bold text-3xl text-white mb-2 max-lg:text-2xl max-sm:mb-4">
              Bali
            </h2>
            <div className="flex items-center justify-between max-sm:pb-3 max-sm:border-b max-sm:border-white/15">
              <h3 className="font-jakarta font-normal text-sm text-white">
                Estimated total
              </h3>
              <p className="font-jakarta font-bold text-sm text-white">
                IDR 3.8M
              </p>
            </div>
            <div className="flex items-center justify-between py-2 max-sm:py-3 max-sm:border-b max-sm:border-white/15">
              <h3 className="font-jakarta font-normal text-sm text-white">
                Stay per night
              </h3>
              <p className="font-jakarta font-bold text-sm text-white">
                IDR 450K
              </p>
            </div>
            <div className="flex items-center justify-between py-2 max-sm:pt-3 max-sm:pb-0">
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
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="relative bg-brown-muted rounded-2xl shadow-md"
        >
          <div className="bg-red-muted px-6 py-2 rounded-full absolute -top-4 right-8 z-10 max-lg:px-4 max-lg:py-1.5 max-lg:right-5 max-md:px-4 max-md:py-1.5 max-md:right-4 max-sm:top-4 max-sm:right-4 max-sm:px-3.5 max-sm:py-1">
            <p className="font-jakarta font-bold text-base text-white text-center max-lg:text-sm max-md:text-xs max-sm:text-xs">
              Fits your budget
            </p>
          </div>
          <div className="overflow-hidden rounded-t-2xl">
            <img
              src={ImageLombok}
              alt="Lombok"
              className="w-full h-36 object-cover object-center transition-transform duration-500 hover:scale-105 max-md:h-32 max-sm:h-40"
            />
          </div>
          <div className="px-6 py-8 max-lg:px-5 max-lg:py-6 max-md:px-5 max-md:py-5 max-sm:px-5 max-sm:py-6">
            <h2 className="font-clash font-bold text-3xl text-blue-dark mb-2 max-lg:text-2xl max-sm:mb-4">
              Lombok
            </h2>
            <div className="flex items-center justify-between max-sm:pb-3 max-sm:border-b max-sm:border-blue-dark/15">
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">
                Estimated total
              </h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                IDR 2.9M
              </p>
            </div>
            <div className="flex items-center justify-between py-2 max-sm:py-3 max-sm:border-b max-sm:border-blue-dark/15">
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">
                Stay per night
              </h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                IDR 320K
              </p>
            </div>
            <div className="flex items-center justify-between py-2 max-sm:pt-3 max-sm:pb-0">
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
