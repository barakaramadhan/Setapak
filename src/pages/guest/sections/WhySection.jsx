import React from "react";

function WhySection() {
  return (
    <section className="relative bg-dark-blue px-16 py-28">
      <div>
        <h3 className="font-jakarta font-bold text-sm pb-2.5 text-brown-muted">
          WHY SETAPAK
        </h3>
        <h1 className="font-clash font-bold text-5xl text-white max-w-[565px]">
          Start with your budget, not a mess of open tabs.
        </h1>
        <p className="text-white font-jakarta font-normal text-base pt-6">
          Setapak pulls it all together into one itinerary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-16">
        <div>
          <h3 className="font-jakarta font-bold text-sm text-white mb-4">
            WITHOUT SETAPAK
          </h3>
          <div className="bg-blue-muted px-7 py-5 rounded-xl mb-4">
            <p className="font-jakarta font-bold text-white text-sm">
              You only see the total cost after logging everything
            </p>
          </div>
          <div className="bg-blue-muted px-7 py-5 rounded-xl mb-4">
            <p className="font-jakarta font-bold text-white text-sm">
              Plans scattered across chats and everyone's heads
            </p>
          </div>
          <div className="bg-blue-muted px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-white text-sm">
              Saved TikToks, Maps pins, and notes all over the place
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-jakarta font-bold text-sm text-brown-muted mb-4">
            WITH SETAPAK
          </h3>
          <div className="bg-brown-muted px-7 py-5 rounded-xl mb-4">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              Set your budget upfront and see the estimated total right away
            </p>
          </div>
          <div className="bg-brown-muted px-7 py-5 rounded-xl mb-4">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              One plan you can share with family or friends
            </p>
          </div>
          <div className="bg-brown-muted px-7 py-5 rounded-xl">
            <p className="font-jakarta font-bold text-dark-blue text-sm">
              Everything in one itinerary with an organized route
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhySection;