import { motion } from "framer-motion";

function WhySection() {
  return (
    <section className="relative bg-dark-blue px-16 max-md:px-6 max-lg:px-8 py-28 max-md:py-14 max-lg:py-16">
      <div className="flex max-md:flex-col items-center max-md:items-start gap-28 max-md:gap-10">
        <div className="max-md:w-full max-lg:w-[32%] min-w-0 max-lg:shrink-0">
          <h3 className="pb-2.5 font-jakarta font-bold text-brown-muted text-sm">
            WHY SETAPAK
          </h3>
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-141.25 max-md:max-w-130 font-clash font-bold text-white max-sm:text-[38px] max-md:text-[42px] max-lg:text-[38px] text-5xl max-md:leading-[1.02] max-lg:leading-[1.03]">
            Start with your budget, not a mess of open tabs.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="pt-6 max-md:pt-3 max-lg:pt-4 font-jakarta font-normal text-white max-md:text-[15px] max-lg:text-xs text-base max-lg:leading-relaxed">
            Setapak pulls it all together into one itinerary.
          </motion.p>
        </div>

        <div className="max-sm:hidden flex max-lg:flex-1 max-md:justify-center max-lg:items-center gap-9 max-md:gap-6 max-md:w-full max-lg:min-w-0 shrink-0">
          <motion.svg
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            width="180"
            height="250"
            viewBox="0 0 195 262"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="max-md:w-31.5 max-lg:w-33 max-lg:h-auto max-lg:shrink-0">
            <motion.g
              className="cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.55, delay: 0.25 }}>
              <rect
                x="5.06445"
                y="11.6904"
                width="84"
                height="84"
                rx="16"
                transform="rotate(-8 5.06445 11.6904)"
                fill="#D2AE73"
              />
              <path
                d="M34.3677 40.5599C34.2324 39.5969 34.4851 38.6196 35.0704 37.843C35.6556 37.0663 36.5254 36.554 37.4883 36.4187L61.0893 33.1018L62.1099 40.3636M34.3677 40.5599L37.1743 60.5299C37.3097 61.4929 37.822 62.3627 38.5986 62.9479C39.3752 63.5331 40.3526 63.7859 41.3155 63.6505L68.5474 59.8233L65.7408 39.8533L62.1099 40.3636M34.3677 40.5599C34.5031 41.5229 35.0154 42.3926 35.792 42.9779C36.5686 43.5631 37.5459 43.8158 38.5089 43.6805L62.1099 40.3636"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#1C2438"
              />
              <path
                d="M61.6976 50.6038C61.8385 51.6064 61.1399 52.5334 60.1373 52.6744C59.1346 52.8153 58.2076 52.1167 58.0667 51.114C57.9258 50.1114 58.6243 49.1844 59.627 49.0434C60.6296 48.9025 61.5567 49.6011 61.6976 50.6038Z"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#1C2438"
              />
            </motion.g>
            <motion.g
              className="cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.55, delay: 0.4 }}>
              <rect
                x="110.933"
                y="56.6311"
                width="84"
                height="84"
                rx="16"
                transform="rotate(7 110.933 56.6311)"
                fill="#3B5A82"
              />
              <path
                d="M145.386 119.296C145.386 119.296 133.989 106.815 135.106 97.7164C135.521 94.3383 137.261 91.2632 139.943 89.1678C142.625 87.0724 146.029 86.1282 149.407 86.543C152.786 86.9578 155.861 88.6975 157.956 91.3796C160.051 94.0616 160.996 97.4662 160.581 100.844C159.464 109.943 145.386 119.296 145.386 119.296Z"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#E2BF85"
              />
              <path
                d="M152.392 99.8391C152.084 102.351 149.797 104.138 147.285 103.83C144.772 103.521 142.985 101.234 143.294 98.7219C143.602 96.2095 145.889 94.4229 148.402 94.7314C150.914 95.0399 152.701 97.3267 152.392 99.8391Z"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#E2BF85"
              />
            </motion.g>
            <motion.g
              className="cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.55, delay: 0.55 }}>
              <rect
                x="7.32129"
                y="119.936"
                width="84"
                height="84"
                rx="16"
                transform="rotate(5 7.32129 119.936)"
                fill="#3B5A82"
              />
              <path
                d="M63.9178 149.983L42.0706 168.315M42.0706 168.315L29.9255 159.891L63.9178 149.983L48.2574 181.738L42.0706 168.315Z"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#E2BF85"
              />
            </motion.g>
            <motion.g
              className="cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.55, delay: 0.7 }}>
              <rect
                x="97.3408"
                y="178.057"
                width="84"
                height="84"
                rx="16"
                transform="rotate(-6 97.3408 178.057)"
                fill="#D2AE73"
              />
              <path
                d="M130.451 209.267L155.977 206.584C157.991 206.372 159.795 207.833 160.007 209.847L161.54 224.433C161.751 226.447 160.29 228.251 158.276 228.463L132.751 231.146C130.737 231.357 128.933 229.896 128.721 227.882L127.188 213.296C126.976 211.283 128.437 209.478 130.451 209.267Z"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#1C2438"
              />
              <path
                d="M137.744 208.5L137.169 203.031L148.109 201.881L148.683 207.351M135.921 208.692L138.22 230.571M150.507 207.159L152.806 229.038"
                strokeWidth="3.29994"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="#1C2438"
              />
            </motion.g>
          </motion.svg>
          <motion.div
            initial={{ opacity: 0, y: 30, clipPath: "inset(15% 0% 0% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.35, ease: "easeOut" }}
            className="bg-white px-7 max-md:px-6 max-lg:px-5 py-5 max-md:py-5 max-lg:py-4 rounded-3xl w-95 max-lg:w-full max-w-95 max-md:max-w-90 max-lg:max-w-77.5 rotate-6 max-md:rotate-3">
            <h2 className="mb-2 pb-3 max-lg:pb-2 border-line border-b-2 font-jakarta font-bold text-blue-dark max-lg:text-base text-xl">
              Bali, day 1
            </h2>
            <motion.div
              whileHover={{ x: 8, scale: 1.03 }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.8 }}
              className="flex items-center gap-5 max-lg:gap-3 mb-2 pb-3 max-lg:pb-2 border-line border-b-2">
              <h3 className="font-jakarta font-bold text-red-muted max-lg:text-base text-xl">
                09:00
              </h3>
              <p className="font-jakarta font-normal text-blue-dark max-lg:text-sm text-base">
                Melasti Beach
              </p>
            </motion.div>
            <motion.div
              whileHover={{ x: 8, scale: 1.03 }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 1.15 }}
              className="flex items-center gap-5 max-lg:gap-3 mb-2 pb-3 max-lg:pb-2 border-line border-b-2">
              <h3 className="font-jakarta font-bold text-red-muted max-lg:text-base text-xl">
                12:00
              </h3>
              <p className="font-jakarta font-normal text-blue-dark max-lg:text-sm text-base">
                Lunch in Jimbaran
              </p>
            </motion.div>
            <motion.div
              whileHover={{ x: 8, scale: 1.03 }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 1.5 }}
              className="flex items-center gap-5 max-lg:gap-3 mb-2 pb-3 max-lg:pb-2">
              <h3 className="font-jakarta font-bold text-red-muted max-lg:text-base text-xl">
                15:00
              </h3>
              <p className="font-jakarta font-normal text-blue-dark max-lg:text-sm text-base">
                Uluwatu Temple sunset
              </p>
            </motion.div>
            <motion.div
              whileHover={{ x: 8, scale: 1.03 }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 1.85 }}
              className="bg-brown-muted px-3 py-2 rounded-2xl">
              <h3 className="font-jakarta font-bold text-blue-dark max-lg:text-xs text-base">
                Estimated total: IDR 3.8M
              </h3>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="gap-8 grid grid-cols-1 md:grid-cols-2 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}>
          <h3 className="mb-4 font-jakarta font-bold text-white text-sm">
            WITHOUT SETAPAK
          </h3>
          <div className="bg-blue-muted mb-4 px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-white text-sm">
              You only see the total cost after logging everything
            </p>
          </div>
          <div className="bg-blue-muted mb-4 px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-white text-sm">
              Plans scattered across chats and everyone's heads
            </p>
          </div>
          <div className="bg-blue-muted px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-white text-sm">
              Saved TikToks, Maps pins, and notes all over the place
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}>
          <h3 className="mb-4 font-jakarta font-bold text-brown-muted text-sm">
            WITH SETAPAK
          </h3>
          <div className="bg-brown-muted mb-4 px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              Set your budget upfront and see the estimated total right away
            </p>
          </div>
          <div className="bg-brown-muted mb-4 px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              One plan you can share with family or friends
            </p>
          </div>
          <div className="bg-brown-muted px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              Everything in one itinerary with an organized route
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhySection;
