import { useState } from "react";
import ImageStep1 from "../../../assets/images/how-it-works/step-1.webp";
import ImageStep2 from "../../../assets/images/how-it-works/step-2.webp";

const steps = [
  {
    number: "01",
    title: "Enter the basics",
    description: "Destination, dates, and budget. That's all we need to get started.",
    maxW: "",
  },
  {
    number: "02",
    title: "Get your itinerary",
    description: "Setapak plans each day for you, complete with cost estimates.",
    maxW: "",
  },
  {
    number: "03",
    title: "Make it yours",
    description:
      "The plan is just a starting point. Edit anything, save it, then share it with everyone coming along.",
    maxW: "max-w-[484px]",
  },
];

function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-cream px-16 py-28 flex items-center justify-between gap-12 rounded-t-4xl max-lg:px-8 max-lg:py-16 max-lg:gap-6 max-md:px-6 max-md:py-16 max-md:gap-12 max-md:items-center max-sm:flex-col max-sm:items-stretch max-sm:gap-8 max-sm:px-5 max-sm:py-12">
      <div className="min-w-0 flex-1">
        <h3 className="font-jakarta font-bold text-sm pb-2.5 text-red-muted">HOW IT WORKS</h3>
        <h1 className="font-clash font-bold text-5xl text-blue-dark max-w-[451px] max-lg:text-[42px] max-lg:leading-[1.05] max-md:text-[42px] max-md:leading-[1.03] max-md:max-w-[360px] max-sm:text-[38px] max-sm:leading-[1.02] max-sm:max-w-none">
          Three steps to your trip
        </h1>

        <div className="pt-10 max-lg:pt-7 max-md:pt-7 max-sm:pt-6">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={step.number}
                onClick={() => setActiveIndex(index)}
                className={`flex items-start mb-8 rounded-3xl cursor-pointer border-2 transition-all duration-300 ease-out max-lg:mb-5 max-lg:rounded-2xl max-md:mb-5 max-sm:mb-5 max-sm:gap-4 max-sm:p-0 max-sm:!border-transparent max-sm:rounded-none ${
                  isActive
                    ? "border-red-muted p-6 gap-0 max-lg:p-4 max-lg:pr-10 max-md:p-5 max-md:pr-10"
                    : "border-transparent p-0 gap-6 max-lg:gap-4 max-md:gap-4"
                }`}
              >
                <h3
                  className={`rounded-full bg-red-muted text-white font-jakarta font-bold text-xl flex items-center justify-center shrink-0 overflow-hidden transition-all duration-300 ease-out max-lg:text-base max-md:text-lg max-sm:!w-10 max-sm:!h-10 max-sm:!opacity-100 max-sm:!scale-100 max-sm:text-base ${
                    isActive
                      ? "w-0 h-0 opacity-0 scale-75"
                      : "w-12 h-12 opacity-100 scale-100 max-lg:w-10 max-lg:h-10 max-md:w-11 max-md:h-11"
                  }`}
                >
                  {step.number}
                </h3>
                <div className="min-w-0 transition-all duration-300 ease-out">
                  <h2 className="font-jakarta font-bold text-xl text-black max-lg:text-lg max-md:text-lg max-sm:text-base">
                    {step.title}
                  </h2>
                  <p
                    className={`font-jakarta text-base text-dark-description font-normal max-lg:text-sm max-md:text-[15px] max-md:leading-snug max-sm:text-sm max-sm:leading-snug max-sm:max-w-none ${step.maxW}`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* image */}
      <div className="relative w-[520px] h-[440px] shrink-0 max-lg:w-[410px] max-lg:h-[365px] max-md:w-[335px] max-md:h-[360px] max-sm:w-full max-sm:h-[260px]">
        <img
          src={ImageStep1}
          alt="Step 1"
          className={`absolute top-0 left-4 w-64 h-96 object-cover rounded-3xl shadow-xl max-lg:left-2 max-lg:w-52 max-lg:h-80 max-lg:rounded-2xl max-md:top-2 max-md:left-0 max-md:w-44 max-md:h-68 max-md:rounded-3xl max-sm:top-2 max-sm:left-0 max-sm:w-[56%] max-sm:h-56 max-sm:rounded-2xl transition-all duration-700 ${activeIndex !== 1 ? "z-20 scale-105 -rotate-3" : "z-10 scale-95 -rotate-12"}`}
        />
        <img
          src={ImageStep2}
          alt="Step 2"
          className={`absolute bottom-2 right-12 w-56 h-80 object-cover rounded-3xl shadow-2xl max-lg:bottom-1 max-lg:right-3 max-lg:w-48 max-lg:h-68 max-lg:rounded-2xl max-md:bottom-2 max-md:right-0 max-md:w-40 max-md:h-60 max-md:rounded-3xl max-sm:bottom-1 max-sm:right-0 max-sm:w-[52%] max-sm:h-48 max-sm:rounded-2xl transition-all duration-700 ${activeIndex === 1 ? "z-20 scale-105 rotate-12" : "z-10 scale-95 rotate-6"}`}
        />
      </div>
    </section>
  );
}

export default HowItWorksSection;
