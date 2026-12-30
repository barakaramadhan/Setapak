import { motion } from "framer-motion";
import { useState } from "react";
import ImageFaq from "../../../assets/images/faq/faq.webp";

const faqs = [
  {
    question: "Is Setapak free?",
    answer:
      "Yes, Setapak is free to use while we're in early access. If that changes, we'll let you know first.",
  },
  {
    question: "How accurate are the cost estimates?",
    answer:
      "Setapak gives you a realistic ballpark so you can plan around your budget, but they're estimates, not exact quotes. Prices for hotels, transport, and tickets can change with the date and season, so double-check the big costs before you book.",
  },
  {
    question: "How does Setapak build an itinerary?",
    answer:
      "Enter your destination, dates, and budget. AI plans each day, and you can edit anything afterwards.",
  },
  {
    question: "Can I edit and share it?",
    answer:
      "Yes. The plan is just a starting point. Edit any day or activity, save it, and share it with everyone coming along.",
  },
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(2);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-cream px-16 py-28 flex items-start justify-between gap-16 max-lg:px-8 max-lg:py-16 max-lg:gap-10 max-md:flex-col max-md:items-stretch max-md:gap-6 max-md:px-6 max-md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-lg:w-[370px] max-lg:shrink-0 max-md:contents"
      >
        <div className="max-md:order-1">
          <h3 className="font-jakarta font-bold text-sm pb-2.5 text-red-muted">
            FAQ
          </h3>
          <h1 className="font-clash font-bold text-5xl text-blue-dark max-w-[451px] max-lg:text-[40px] max-lg:leading-[1.06] max-md:max-w-none max-md:text-[40px] max-md:leading-[1.05]">
            Questions people often ask.
          </h1>
        </div>
        <div className="relative overflow-hidden w-[425px] min-h-[248px] bg-badge-red px-7 py-6 rounded-4xl mt-9 max-lg:w-full max-lg:min-h-[210px] max-lg:px-6 max-lg:py-5 max-lg:rounded-3xl max-lg:mt-6 max-md:order-3 max-md:w-full max-md:min-h-[205px] max-md:px-6 max-md:py-6 max-md:rounded-3xl max-md:mt-2">
          <img
            src={ImageFaq}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-0 bottom-0 w-[255px] max-w-none opacity-45 object-contain max-lg:w-[205px] max-md:w-[215px]"
          />
          <div className="relative z-10 flex flex-col items-start">
            <h3 className="font-jakarta font-bold text-[28px] leading-tight text-black mb-2 max-lg:text-2xl max-md:text-2xl">
              Still have questions?
            </h3>
            <p className="font-jakarta font-normal text-lg text-dark-description max-w-[360px] leading-snug mb-6 max-lg:text-sm max-lg:max-w-[310px] max-lg:mb-5 max-md:text-sm max-md:max-w-[380px] max-md:mb-5">
              Can’t find your answer here? Send us a message about your budget
              or itinerary, and we’ll help you sort out your trip.
            </p>
            <button
              onClick={() =>
                (window.location.href = "mailto:setapakinfo@gmail.com")
              }
              className="bg-white font-jakarta font-semibold text-base text-[#5D5454] px-7 py-3.5 rounded-full text-center max-lg:text-sm max-lg:px-5 max-lg:py-2.5"
            >
              Email us
            </button>
          </div>
        </div>
      </motion.div>

      {/* bagian FAQ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="flex-1 min-w-0 max-w-3xl flex flex-col gap-4 max-lg:gap-3 max-md:order-2 max-md:max-w-none max-md:gap-3.5"
      >
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.question}
              className="bg-white rounded-2xl px-7 py-6 max-lg:px-6 max-lg:py-5 max-md:px-6 max-md:py-5"
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between text-left gap-4"
              >
                <span className="font-jakarta font-bold text-base text-blue-dark max-lg:text-[15px]">
                  {item.question}
                </span>
                <i
                  aria-hidden="true"
                  className={`fi fi-rr-angle-down text-blue-dark text-base leading-none shrink-0 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : "rotate-0"}`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p
                    className={`font-jakarta text-base font-normal text-grey-label pt-4 leading-relaxed transition-opacity duration-300 ease-out max-lg:text-sm max-lg:pt-3 ${isOpen ? "opacity-100" : "opacity-0"}`}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default FaqSection;
