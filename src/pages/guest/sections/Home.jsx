import React from "react";
import ImageFull from "../../../assets/images/fullimagehero.png";
import ImageGapura from "../../../assets/images/gapuraimage.png";
import SwapButton from "../../../components/ui/SwapButton";

function Home() {
  return (
    <section className="relative h-[95vh] w-full overflow-hidden rounded-b-4xl bg-black">
      <img
        src={ImageFull}
        alt="full image"
        className="absolute -inset-px size-[calc(100%+2px)] max-w-none object-cover object-bottom"
      />

      {/* text full color */}
      <h1 className="absolute inset-0 z-10 flex items-center justify-center font-clash-static font-bold text-[180px] text-white/79">
        SETAPAK
      </h1>

      <img
        src={ImageGapura}
        alt="gapura & orang"
        className="absolute -inset-px z-20 size-[calc(100%+2px)] max-w-none object-cover object-bottom"
      />

      {/* text border doang */}
      <h1
        aria-hidden="true"
        className="absolute inset-0 z-30 flex items-center justify-center font-clash-static font-bold text-[180px] text-transparent [-webkit-text-stroke:1.5px_white]"
      >
        SETAPAK
      </h1>

      {/* desc and button */}
      <div className="absolute bottom-12 left-0 right-0 z-40 flex items-center justify-between px-14">
        <p className="max-w-[500px] text-base font-jakarta font-semibold text-white">
          Every journey starts with a plan. Let SETAPAK turn your travel ideas
          into personalized itineraries, tailored to your budget and
          preferences.
        </p>

        <SwapButton>
          Let's Go
        </SwapButton>
      </div>
    </section>
  );
}

export default Home;
