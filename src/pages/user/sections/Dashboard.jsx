import { React, useState } from "react";
import FillButton from "../../../components/ui/FillButton";
import InputAll from "../../../components/ui/InputAll";
import ImageHeaderUser from "../../../assets/images/imageuserhome.png";
import ImageTravelUser1 from "../../../assets/images/imagetraveluser1.png";
import ImageTravelUser2 from "../../../assets/images/imagetraveluser2.png";
import ImageTravelUser3 from "../../../assets/images/imagetraveluser3.png";
import CompareResult from "./CompareResult";

const dummyUser = {
  name: "Fulann",
  photo:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLuR5PKWFCU9Lm6xnsIznp7vNosgUMbRaxQXtdnuGfEQ&s=10",
};

const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function Dashboard() {
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let d = 1; d <= totalDays; d++) {
    days.push(new Date(year, month, d));
  }

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const travel = [
    {
      id: 1,
      title: "Nature",
      description: "Discover peaceful landscapes and escapes.",
      image: ImageTravelUser1,
    },
    {
      id: 2,
      title: "Culture",
      description: "Explore local traditions, historic places, and stories.",
      image: ImageTravelUser2,
    },
    {
      id: 3,
      title: "Food",
      description: "Taste authentic local dishes and new flavors.",
      image: ImageTravelUser3,
    },
  ];

  const schedule = [
    {
      id: 1,
      title: "Trip title here",
      place: "Just place sama sub tittle here",
    },
    {
      id: 2,
      title: "Trip title here",
      place: "Just place sama sub tittle here",
    },
    {
      id: 3,
      title: "Trip title here",
      place: "Just place sama sub tittle here",
    },
  ];

  return (
    // [PERBAIKAN 1]: Ditambah max-w-7xl mx-auto w-full agar layout terpusat rapi
    <section className="font-jakarta max-w-7xl mx-auto w-full bg-[#FFF8F4]">
      {/* bagian atas: sapaan + lonceng + profil */}
      <header className="flex items-start justify-between px-10 pt-9 max-sm:px-5">
        <div>
          <h1 className="text-4xl font-semibold font-clash text-grey-light max-sm:text-3xl">
            Hello, {dummyUser.name}!
          </h1>
          <p className="text-base font-jakarta font-normal text-grey-light max-sm:text-sm max-sm:w-96">
            wut i have put in here?, so i’ll just put some random word here
          </p>
        </div>
        <div className="flex items-center gap-5 max-sm:hidden">
          <button className="text-2xl ">
            <i className="fi fi-rr-bell leading-[70%]"></i>
          </button>
          <button className="-mt-2">
            <img
              src={dummyUser.photo}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          </button>
        </div>
      </header>

      {/* pembungkus bagian bawah, dibagi dua deretan */}
      <div className="flex items-stretch gap-6 px-10 pt-12 pb-10 max-md:flex-col max-sm:px-5 max-sm:pt-6">
        {/* deretan pertama: hero + travel interests */}
        <div className="flex min-w-0 flex-1 flex-col gap-5 max-md:w-full">
          {/* bagian hero homeUser */}
          <div className="relative min-h-[250px] max-sm:min-h-[200px] overflow-hidden rounded-3xl bg-dark-brown-new shadow-lg max-md:w-full">
            <img
              src={ImageHeaderUser}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* lapisan gelap supaya teks putih terbaca */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

            <div className="relative z-10 flex h-full flex-col items-start px-6 py-8 max-sm:px-5 max-sm:py-5">
              <h2 className="font-clash text-4xl font-bold text-white max-sm:text-2xl">
                Your Next Journey Awaits!
              </h2>
              <p className="mt-1 max-w-md text-base font-normal font-jakarta text-white max-sm:text-sm">
                Discover amazing destinations and let AI help you create the
                perfect travel itinerary.
              </p>
              <FillButton
                className="mt-12 ring-bright-white text-bright-white px-6 py-3 max-sm:mt-8 max-sm:px-3 max-sm:py-3 max-sm:text-sm max-sm:rounded-xl"
                baseClassName="max-sm:bg-white max-sm:text-grey-light ring-1 ring-inset ring-white"
                fillClassName="bg-bright-white text-dark-brown-new"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <span>Start planning</span>
                  <i className="fi fi-rr-angle-small-right text-[20px] leading-[70%] max-sm:text-base"></i>
                </span>
              </FillButton>
            </div>
          </div>

          {/* bagian travel interests */}
          <div>
            <h2 className="text-xl font-jakarta font-bold text-grey-light mt-6">
              Travel Interests
            </h2>

            <div className="mt-2 grid w-full grid-cols-3 gap-4 max-sm:flex max-sm:overflow-x-auto hide-scrollbar">
              {travel.map((item) => (
                <div
                  key={item.id}
                  className="relative h-[320px] overflow-hidden rounded-2xl bg-dark-brown-new shadow-lg max-sm:w-52 max-sm:h-[280px] max-sm:flex-shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                  <div className="absolute bottom-0 left-0 z-10 px-4 pb-5">
                    <h3 className="font-clash text-4xl font-bold text-white tracking-normal max-sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-tight text-white max-sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* deretan kedua: calendar + schedule */}
        <div className="w-[325px] shrink-0 max-md:w-full">
          {/* bagian kalender */}
          <div className="rounded-4xl border-2 border-grey-label/50 bg-white p-4">
            {/* header kalender */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="h-8 w-8 rounded-full hover:bg-grey-label/50 flex items-center justify-center pt-1"
              >
                <i className="fi fi-rr-angle-small-left text-lg leading-[70%]"></i>
              </button>

              <h3 className="font-jakarta text-base font-semibold text-grey-light">
                {monthNames[month]}
              </h3>

              <button
                type="button"
                onClick={handleNextMonth}
                className="h-8 w-8 rounded-full flex items-center justify-center pt-1"
              >
                <i className="fi fi-rr-angle-small-right text-lg leading-[70%]"></i>
              </button>
            </div>

            {/* garis horizontal */}
            <div className="my-3 border-t border-grey-label/50"></div>

            {/* nama hari */}
            <div className="grid grid-cols-7 text-center">
              {dayNames.map((name) => (
                <p
                  key={name}
                  className="py-2 text-sm font-jakarta font-semibold text-grey-light/50"
                >
                  {name}
                </p>
              ))}
            </div>

            {/* tanggal kalender */}
            <div className="grid grid-cols-7 text-center">
              {days.map((date, index) => {
                if (!date) return <div key={index}></div>;

                const isSelected =
                  selectedDate &&
                  date.toDateString() === selectedDate.toDateString();

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedDate(date)}
                    className={`h-9 rounded-full text-base font-jakarta font-medium text-grey-light/80 ${
                      isSelected
                        ? "bg-[#F4A289] text-white"
                        : "text-grey-light hover:bg-grey-label/30"
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* bagian schedule */}
          <div className="mt-8">
            <h2 className="text-xl font-jakarta font-bold text-grey-light">
              Schedule
            </h2>

            <div className="mt-3 flex flex-col gap-3">
              {schedule.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 rounded-2xl border-2 border-grey-label/80 bg-white px-3 py-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dark-blue text-white">
                    <i className="fi fi-rr-marker text-sm leading-[70%]"></i>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-jakarta font-semibold leading-tight text-grey-light">
                      {item.title}
                    </h3>
                    <p className="text-sm font-jakarta font-normal text-grey-light/80">
                      {item.place}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* bagian compare */}
      <div className="px-10 pt-10">
        <h2 className="font-clash font-semibold text-3xl text-black">
          Compare
        </h2>
        <p className="font-jakarta font-normal text-base text-dark-description w-[458px]">
          Torn between two places? Put them head to head and let the data
          decide.
        </p>

        {/* bagian input compare */}
        <div className="bg-white w-auto min-h-[220px] rounded-3xl border border-grey-label mt-6 mb-6 px-8 py-6 flex flex-col justify-between gap-5">
          <div className="flex items-end gap-4">
            {/* input 01 */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-jakarta font-semibold text-black mb-2">
                Deatination A
              </h3>
              <InputAll
                type="text"
                placeholder="Search city or place"
                className="w-full h-[46px] rounded-xl border border-grey-label/70 bg-white px-4 text-sm placeholder:text-grey-label/70"
              />
            </div>

            {/* badge VS */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-jakarta font-bold text-white mb-[3px]">
              VS
            </div>

            {/* input 02 */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-jakarta font-semibold text-black mb-2">
                Deatination B
              </h3>
              <InputAll
                type="text"
                placeholder="Search city or place"
                className="w-full h-[46px] rounded-xl border border-grey-label/70 bg-white px-4 text-sm placeholder:text-grey-label/70"
              />
            </div>
          </div>

          <div className="flex items-end gap-4">
            {/* budget */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-jakarta font-semibold text-black mb-2">
                Budget
              </h3>
              <InputAll
                type="text"
                placeholder="-"
                className="w-full h-[46px] rounded-xl border border-grey-label/70 bg-white px-4 text-sm placeholder:text-grey-label/70"
              />
            </div>

            {/* travelers */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-jakarta font-semibold text-black mb-2">
                Travelers
              </h3>
              <InputAll
                type="text"
                placeholder="-"
                className="w-full h-[46px] rounded-xl border border-grey-label/70 bg-white px-4 text-sm placeholder:text-grey-label/70"
              />
            </div>

            {/* day */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-jakarta font-semibold text-black mb-2">
                Day
              </h3>
              <InputAll
                type="text"
                placeholder="-"
                className="w-full h-[46px] rounded-xl border border-grey-label/70 bg-white px-4 text-sm placeholder:text-grey-label/70"
              />
            </div>

            {/* tombol compare */}
            <button
              type="button"
              onClick={() => setShowResult(true)}
              className="h-[46px] shrink-0 rounded-full bg-dark-description px-6 text-base font-jakarta font-medium text-white transition-colors hover:bg-dark-description/90"
            >
              Compare
            </button>
          </div>
        </div>
      </div>

      {/* bagian compare muncul */}
      <div className="px-10 pt-10">
        {showResult ? (
          <CompareResult />
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#CFE0F4] text-neutral-900">
              <i className="fi fi-rr-exchange text-xl leading-none"></i>
            </div>

            <h3 className="mt-5 font-jakarta text-2xl font-bold text-black">
              Your comparison will appear here
            </h3>

            <p className="mt-2 max-w-md font-jakarta text-base font-normal leading-relaxed text-dark-description">
              Pick two destinations and a budget, then press Compare. You&apos;ll
              see costs side by side, what each place has, and Setapak&apos;s
              pick.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;