import Fillbutton from"../../../components/ui/FillButton"

const dummyCompare = [
  {
    city: "Bali",
    image:
      "https://i.pinimg.com/1200x/76/93/26/769326ea313b4d17da94fdef60f1cf61.jpg",
    total: "IDR 3.8M",
    note: "IDR 800K over your IDR 3M budget",
    noteColor: "text-red-600",
    has: [
      "Nightlife and beach clubs",
      "Many direct flights",
      "Temples and cultural sites",
    ],
    notHave: ["Quiet, uncrowded beaches", "Fits your IDR 3M budget"],
  },
  {
    city: "Lombok",
    image:
      "https://i.pinimg.com/1200x/8f/26/cc/8f26cc47249648ff6ec94542f58863ab.jpg",
    total: "IDR 2.9M",
    note: "IDR 100K under your IDR 3M budget",
    noteColor: "text-green-700",
    has: [
      "IDR 900K cheaper overall",
      "Quiet, uncrowded beaches",
      "Fits your IDR 3M budget",
    ],
    notHave: ["Nightlife and beach clubs", "Many cultural sites"],
  },
];

function CompareResult() {
  return (
    <div className="pb-10 font-jakarta">
      {/* dua kartu kota */}
      <div className="grid grid-cols-2 gap-5">
        {dummyCompare.map((item) => (
          <div
            key={item.city}
            className="overflow-hidden rounded-2xl border border-grey-label/50 bg-white"
          >
            <div className="relative flex h-28 items-center justify-center">
              <img
                src={item.image}
                alt={item.city}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* lapisan gelap supaya nama kota terbaca */}
              <div className="absolute inset-0 bg-black/40"></div>
              <h3 className="relative font-clash text-3xl font-semibold text-white">
                {item.city}
              </h3>
            </div>

            <div className="px-6 py-4">
              <div className="flex justify-between gap-2">
                <p className="text-sm font-jakarta font-normal text-grey-label">
                  Estimated total
                </p>
                <div className="text-right">
                  <p className="text-2xl font-jakart font-bold text-black">
                    {item.total}
                  </p>
                  <p
                    className={`text-xs font-jakarta font-bold ${item.noteColor}`}
                  >
                    {item.note}
                  </p>
                </div>
              </div>

              <p className="mb-2 mt-3 text-xs font-bold text-grey-label font-jakarta">
                HAS
              </p>
              <div className="flex flex-wrap gap-2">
                {item.has.map((text) => (
                  <span
                    key={text}
                    className="flex items-center gap-2 rounded-full bg-[#FBF3E3] px-3 py-2 text-sm font-jakarta font-semibold text-dark-description"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brown-muted text-dark-description">
                      <i className="fi fi-br-check text-xs leading-none"></i>
                    </span>
                    {text}
                  </span>
                ))}
              </div>

              <p className="mb-2 mt-4 text-xs font-bold text-grey-label font-jakarta">
                DOESN'T HAVE
              </p>
              <div className="flex flex-wrap gap-2">
                {item.notHave.map((text) => (
                  <span
                    key={text}
                    className="flex items-center gap-2 rounded-full bg-[#F1F1F3] px-3 py-2 text-xs font-bold text-dark-description/70 font-jakarta"
                  >
                    <i className="fi fi-br-cross-small text-base leading-none"></i>
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* bar bawah */}
      <div className="mt-4 flex items-center justify-between gap-3 bg-[#EAF2FB] p-4 rounded-2xl">
        <h3 className="font-jakarta font-normal text-base text-grey-label"><span className="font-bold text-black pr-1">Ready to go?</span>Turn your pick into a day-by-day itinerary.</h3>
        <div className="flex gap-2">
          <Fillbutton className="rounded-full" baseClassName="ring-1 ring-inset ring-grey-light text-grey-light" fillClassName="bg-grey-light text-white">
            Plan to bali
          </Fillbutton>
          <button
            type="button"
            className="rounded-full bg-grey-light px-4 py-2 text-base font-jakarta font-semibold text-white"
          >
            Plan to Lombok
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompareResult;
