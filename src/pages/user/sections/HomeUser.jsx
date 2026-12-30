import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FillButton from "../../../components/ui/FillButton";
import CalendarCard from "./CalendarCard";
import ScheduleCard from "./ScheduleCard";
import TripModal from "./TripModal";
import Compare from "./Compare";
import ImageHeaderUser from "../../../assets/images/imageuserhome.webp";
import ImageTravelUser1 from "../../../assets/images/imagetraveluser1.webp";
import ImageTravelUser2 from "../../../assets/images/imagetraveluser2.webp";
import ImageTravelUser3 from "../../../assets/images/imagetraveluser3.webp";
import { useAuth, displayName } from "../../../store/useAuth";
import { useSettings } from "../../../store/useSettings";
import { useTrips } from "../../../store/useTrips";
import { toDateKey } from "../../../utils/tripDate";

function HomeUser() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { homeCity, photo } = useSettings();
  const {
    trips,
    tripsByDate,
    addTrip,
    updateTrip,
    deleteTrip,
    loading: loadingTrips,
    error: errorTrips,
  } = useTrips();

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [prefillLokal, setPrefillLokal] = useState(null);
  const [editTrip, setEditTrip] = useState(null);
  const prefillDariChat = location.state?.prefillSchedule;
  const prefill = prefillDariChat || prefillLokal;

  useEffect(() => {
    if (!prefillDariChat) return undefined;
    const id = setTimeout(() => {
      navigate(location.pathname, { replace: true, state: null });
    }, 0);
    return () => clearTimeout(id);
  }, [prefillDariChat, location.pathname, navigate]);

  const pakaiPrefill = useCallback(() => setPrefillLokal(null), []);
  const bukaFormTanggal = useCallback((date) => setPrefillLokal({ date: toDateKey(date) }), []);

  const simpanEdit = async (data) => {
    if (!editTrip) return { error: "Perjalanan tidak ditemukan." };
    return updateTrip(editTrip.id, data);
  };
  const travel = [
    {
      id: 1,
      title: "Nature",
      description: "Gunung, pantai, dan alam terbuka",
      image: ImageTravelUser1,
      prompt: "Rekomendasi tempat alam di [lokasi]",
    },
    {
      id: 2,
      title: "Culture",
      description: "Candi, museum, dan tradisi lokal",
      image: ImageTravelUser2,
      prompt: "Rekomendasi tempat budaya di [lokasi]",
    },
    {
      id: 3,
      title: "Food",
      description: "Kuliner khas yang wajib dicoba",
      image: ImageTravelUser3,
      prompt: "Rekomendasi kuliner di [lokasi]",
    },
  ];

  return (
    <section className="font-jakarta max-w-7xl mx-auto w-full bg-bright-white">
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 pt-6 sm:px-10 sm:pt-9">
        <div>
          <h1 className="font-clash text-3xl font-semibold text-grey-light sm:text-4xl">
            Hello, {displayName(user)}!
          </h1>
          <p className="text-base font-jakarta font-normal text-grey-light">
            {trips.length
              ? `Kamu punya ${trips.length} perjalanan. Ayo lanjutkan rencanamu!`
              : "Belum ada perjalanan. Mau ke mana kita hari ini?"}
          </p>
        </div>
        <div className="flex items-center gap-5">
          <button
            type="button"
            title="Lihat jadwal perjalanan"
            onClick={() => navigate("/trip")}
            className="text-2xl"
          >
            <i className="fi fi-rr-bell"></i>
          </button>
          <button
            type="button"
            title={displayName(user)}
            onClick={() => navigate("/settings")}
            className="-mt-2 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-grey-light text-sm font-bold text-white"
          >
            {photo ? (
              <img src={photo} alt="" className="h-full w-full object-cover" />
            ) : (
              (displayName(user) || "U").slice(0, 1).toUpperCase()
            )}
          </button>
        </div>
      </header>

      <div className="flex items-stretch gap-6 px-5 pt-8 pb-10 sm:px-10 sm:pt-12 max-md:flex-col">
        <div className="flex min-w-0 flex-1 flex-col gap-5 max-md:w-full">
          <div className="relative min-h-62.5 overflow-hidden rounded-3xl bg-[#29241F] shadow-lg max-md:w-full">
            <img
              loading="lazy"
              decoding="async"
              src={ImageHeaderUser}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent"></div>

            <div className="relative z-10 flex h-full flex-col items-start px-6 py-8">
              <h2 className="font-clash text-2xl font-bold text-white sm:text-4xl">
                Your Next Journey Awaits!
              </h2>
              <p className="mt-1 max-w-md text-base font-normal font-jakarta text-white">
                Discover amazing destinations and let AI help you create the perfect travel
                itinerary.
              </p>
              <FillButton
                onClick={() => navigate("/chats")}
                className="mt-7 ring-white text-white px-6 py-2"
                fillClassName="bg-[#FDFDFD] text-[#29241F]"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <span>Start planning</span>
                  <i className="fi fi-rr-angle-small-right leading-none text-[20px] pt-2"></i>
                </span>
              </FillButton>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-jakarta font-bold text-grey-light mt-6">
              Travel Interests
            </h2>

            <div className="mt-2 grid w-full grid-cols-3 gap-4 max-sm:flex max-sm:overflow-x-auto">
              {travel.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => navigate("/chats", { state: { prompt: item.prompt } })}
                  title={`Tanya AI: ${item.prompt}`}
                  className="relative h-80 w-full cursor-pointer max-sm:h-70 max-sm:w-52 max-sm:shrink-0 overflow-hidden rounded-2xl bg-[#29241F] text-left shadow-lg"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>

                  <div className="absolute bottom-0 left-0 z-10 px-4 pb-5">
                    <h3 className="font-clash text-2xl font-bold text-white sm:text-4xl tracking-normal">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-tight text-white">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="w-81.25 shrink-0 max-md:w-full">
          <CalendarCard
            tripsByDate={tripsByDate}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onAddForDate={bukaFormTanggal}
            onEditTrip={setEditTrip}
          />

          <ScheduleCard
            trips={trips}
            prefill={prefill}
            onPrefillUsed={pakaiPrefill}
            addTrip={addTrip}
            deleteTrip={deleteTrip}
            loading={loadingTrips}
            error={errorTrips}
            onEditTrip={setEditTrip}
          />
        </div>
      </div>

      <Compare homeCity={homeCity} />

      <TripModal
        key={editTrip?.id || "edit"}
        trip={editTrip}
        onClose={() => setEditTrip(null)}
        onSave={simpanEdit}
      />
    </section>
  );
}

export default HomeUser;
