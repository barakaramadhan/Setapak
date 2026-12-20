import React from "react";

function ProblemSection() {
  return (
    <section className="relative bg-[#FFF8F4] flex  px-16 py-28 gap-80">
      <div>
        <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
          THE PROBLEM
        </h3>
        <h1 className="max-w-[495px] font-clash font-bold text-5xl text-black">
          The hard part isn't just choosing where to go.
        </h1>
        <p className="text-dark-description font-jakarta text-base font-normal pt-6 max-w-[500px]">
          The budget is hard to control, everyone wants something different, and
          the ideas are scattered everywhere.
        </p>
      </div>

      <div>
        {/* 01 */}
        <div className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            01
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              The budget is hard to control
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              You only realize the total is too high after logging every ticket,
              hotel, and meal one by one.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              48% of survey respondents
            </p>
          </div>
        </div>
        {/* 02 */}
        <div className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            02
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              Hard to bring everyone's wishes together
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              One wants the beach, another wants the city, and the plan never
              comes together in one place.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              43% of survey respondents
            </p>
          </div>
        </div>
        {/* 03 */}
        <div className="flex gap-6 border-b-2 border-badge-red pb-3 mb-8">
          <h3 className="font-clash font-bold text-4xl text-crimson-muted">
            03
          </h3>
          <div>
            <h2 className="font-jakarta font-bold text-xl text-black pb-2">
              Saved TikToks, Maps pins, and notes don't connect
            </h2>
            <p className="font-jakarta font-normal text-sm text-dark-description max-w-[365px] pb-2">
              The ideas are all there, but they're scattered and never become
              one plan.
            </p>
            <p className="font-jakarta font-semibold text-xs text-dark-description bg-badge-red px-2 py-1 rounded-full max-w-[175px]">
              48% of survey respondents
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
