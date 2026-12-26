import React from "react";
import { Link } from "react-router-dom"; // 1. Tambahkan import Link di sini
import OutlineButton from "../../../components/ui/OutlineButton";
import FillButton from "../../../components/ui/FillButton";

// data sementara karna Ai belom jadi
const DATA_DUMMY = [
  {
    id: 1,
    title: "Trip to Jakarta",
    location: "Jakarta",
    date: "Nov 16 - 20",
    duration: "5 days",
    travelers: "2 Travelers",
    status: "Planned",
    budgetUsed: 1.65,
    budgetTotal: 2,
    image:
      "https://i.pinimg.com/1200x/2c/6e/47/2c6e47da70dd05bebe32fb04a1225ea0.jpg",
  },
  {
    id: 2,
    title: "Trip to Switzerland",
    location: "Switzerland",
    date: "Date not set",
    duration: "5 days",
    travelers: "2 Travelers",
    status: "Draft",
    budgetUsed: 0,
    budgetTotal: 2,
    image:
      "https://i.pinimg.com/1200x/ea/c8/d6/eac8d6651afd6db5f79fc06e7bc08fd2.jpg",
  },
  {
    id: 3,
    title: "Trip to Italy",
    location: "Italy",
    date: "Aug 12 - Sep 1",
    duration: "21 days",
    travelers: "2 Travelers",
    status: "Past",
    budgetUsed: 1.65,
    budgetTotal: 2,
    image:
      "https://i.pinimg.com/1200x/92/ac/41/92ac411789973a80c8ea6aba9acccd5f.jpg",
  },
];

function YourPlan() {
  return (
    <div className="px-10 py-9 w-full min-h-screen">
      {/* Header & Filter Buttons */}
      <h1 className="font-jakarta font-bold text-4xl text-grey-light">
        Your Plan
      </h1>
      <p className="font-jakarta font-normal text-base text-grey-light mt-1">
        All your travel ideas and itineraries, organized in one place.
      </p>

      <div className="flex gap-3 pt-7">
        <OutlineButton
          title="All"
          className="bg-dark-blue text-white border-none px-8 py-2 font-semibold text-base"
        />

        <OutlineButton
          title="Upcoming"
          className="border-2 border-dark-blue text-dark-blue px-8 py-2 font-semibold text-base"
        />

        <OutlineButton
          title="Past"
          className="border-2 border-dark-blue text-dark-blue px-8 py-2 font-semibold text-base"
        />

        <OutlineButton
          title="Draft"
          className="border-2 border-dark-blue text-dark-blue px-8 py-2 font-semibold text-base"
        />
      </div>

      {/* Mapping Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
        {DATA_DUMMY.map((trip) => (
          // 2. Ubah div menjadi Link dan tambahkan 'to' serta class hover agar terlihat bisa diklik
          <Link
            to={`/trip/${trip.id}`}
            key={trip.id}
            className="flex flex-col border border-grey-label/60 rounded-2xl overflow-hidden font-jakarta cursor-pointer hover:shadow-md transition-shadow duration-200"
          >
            {/* Bagian Gambar */}
            <div className="relative w-full h-40">
              <img
                src={trip.image}
                alt={trip.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 bg-bright-white text-grey-light font-jakarta text-xs font-bold px-3 py-1 rounded-full">
                {trip.status}
              </span>
            </div>

            {/* Bagian Teks & Konten Bawah */}
            <div className="p-5 flex flex-col flex-1 bg-white">
              <h3 className="font-jakarta font-bold text-xl text-grey-light">
                {trip.title}
              </h3>
              <p className="font-jakarta font-normal text-sm text-grey-light/80 mb-4">
                {trip.location} - {trip.date}
              </p>

              <div className="flex gap-2 mb-8">
                <OutlineButton
                  title={trip.duration}
                  className="border-grey-label text-grey-light/80 px-3 py-1 text-sm font-jakarta font-semibold min-w-0"
                />

                <OutlineButton
                  title={trip.travelers}
                  className="border-grey-label text-grey-light/80 px-3 py-1 text-sm font-semibold font-jakarta min-w-0"
                />
              </div>

              {/* Logika Bawah: Tombol (jika Draft) atau Progress Bar */}
              <div className="mt-auto">
                {trip.status === "Draft" ? (
                  <div className="flex justify-center w-full">
                    <FillButton className="w-full" baseClassName="ring-1 fing-inset ring-dark-blue text-dark-blue" fillClassName="bg-dark-blue text-white">Continue Planing</FillButton>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between text-xs text-gray-500 mb-2 font-medium">
                      <span>Planed</span>
                      <span>
                        Rp. {trip.budgetUsed} / {trip.budgetTotal} jt
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-dark-blue h-1.5 rounded-full"
                        style={{
                          width: `${(trip.budgetUsed / trip.budgetTotal) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}

        {/* Tambahan Card: Start a new trip */}
        <div className="border-2 border-dashed border-grey-label/70 rounded-2xl flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-grey-label/20 transition-colors min-h-[350px] font-jakarta">
          <div className="bg-arctic-blue/30 rounded-full w-10 h-10 flex items-center justify-center mb-4">
            <i className="fi fi-rr-plus-small text-2xl flex items-center justify-center "></i>
          </div>
          <h3 className="font-jakarta font-bold text-xl text-grey-light mb-1">
            Start a new trip
          </h3>
          <p className="font-jakarta font-normal text-sm text-grey-light/70 w-44">
            Tell Setapak where you want to go.
          </p>
        </div>
      </div>
    </div>
  );
}

export default YourPlan;