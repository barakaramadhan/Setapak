import React from "react";
import ImageBali from "../../../assets/images/bali.png";
import ImageLombok from "../../../assets/images/lombok.png";

function CompareSection() {
  return (
    <section className="bg-[#FFE6DC] px-16 py-28">
      <div>
        <h3 className="text-red-muted font-jakarta font-bold text-sm pb-2.5">
          COMPARE
        </h3>
        <h1 className="font-clash font-bold text-5xl text-dark-blue max-w-[789px]">
          Bali or Lombok? Let the data decide.
        </h1>
        <p className="font-jakarta font-normal text-base text-dark-description max-w-[789px] pt-6">
          Pick two destinations and enter your budget. Setapak compares costs
          and atmosphere, then tells you which one fits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-16">
        {/* compare bali to lombok */}
        <div className="bg-blue-dark rounded-2xl overflow-hidden shadow-md">
          <img
            src={ImageBali}
            alt="Bali"
            className="w-full h-36 object-cover object-center"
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
              <h3 className="font-jakarta font-normal text-sm text-white">Vibe</h3>
              <p className="font-jakarta font-bold text-sm text-white">
                Lively, crowded
              </p>
            </div>
          </div>
        </div>

        <div className="bg-brown-muted rounded-2xl overflow-hidden shadow-md">
          <img
            src={ImageLombok}
            alt="Lombok"
            className="w-full h-36 object-cover object-center"
          />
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
              <h3 className="font-jakarta font-normal text-sm text-blue-dark">Vibe</h3>
              <p className="font-jakarta font-bold text-sm text-blue-dark">
                Calm, scenic
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompareSection;
