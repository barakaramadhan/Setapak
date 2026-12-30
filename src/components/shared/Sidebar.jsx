import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth, displayName } from "../../store/useAuth";
import { useChats } from "../../store/useChats";
import { useSettings } from "../../store/useSettings";
import { useTrips } from "../../store/useTrips";
import InputAll from "../ui/InputAll";
import LogoSetapak from "../../assets/images/logo/logo-setapak-dark.webp";
import LogoSetapak2 from "../../assets/images/logo/logo-tablet.webp";

const navigasiMenu = [
  { label: "Dashboard", to: "/dashboard", icon: "fi fi-rr-house-blank" },
  { label: "Chats", to: "/chats", icon: "fi fi-rr-beacon" },
  { label: "Trip", to: "/trip", icon: "fi fi-rr-briefcase-blank" },
  { label: "Settings", to: "/settings", icon: "fi fi-rr-settings" }, // <--- BENAR
  { label: "About", to: "/about", icon: "fi fi-rr-info" },
];

// posisi kotak aktif, urutannya sama dengan menu di atas
const posisiKotak = [
  "translate-y-0",
  "translate-y-12 max-md:translate-y-14 max-sm:translate-y-14",
  "translate-y-24 max-md:translate-y-28 max-sm:translate-y-28",
  "translate-y-36 max-md:translate-y-42 max-sm:translate-y-42",
  "translate-y-48 max-md:translate-y-56 max-sm:translate-y-56",
];

function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [menuId, setMenuId] = useState(null); // menu titik tiga per chat
  const [riwayat, setRiwayat] = useState(false);
  const { photo } = useSettings();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { trips } = useTrips();
  const { chats, activeId, newChat, openChat, renameChat, togglePin, deleteChat } = useChats();

  const mulaiChatBaru = async () => {
    await newChat();
    navigate("/chats");
  };

  const bukaChat = (id) => {
    openChat(id);
    navigate("/chats");
  };

  const simpanJudul = async (id) => {
    if (editTitle.trim()) await renameChat(id, editTitle);
    setEditingId(null);
  };

  const [isScrolled, setIsScrolled] = useState(false);

  // cek apakah halaman sedang di-scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // cari menu ke berapa yang sedang dibuka
  const { pathname } = useLocation();
  const menuAktif = navigasiMenu.findIndex((m) => pathname.startsWith(m.to));

  const daftarChat = (
    <>
      <p className="sticky top-0 z-10 flex items-center justify-between bg-white px-2 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-wide text-grey-light/60">
            Chats
            <span className="rounded-full bg-grey-label/30 px-2 py-0.5 text-[10px] font-semibold normal-case text-grey-light/70">
              {chats.length}
            </span>
          </p>
          {chats.length === 0 && <p className="px-2 text-xs text-grey-label">Belum ada chat.</p>}
          {menuId && <div className="fixed inset-0 z-10" onClick={() => setMenuId(null)} />}
          <div className="space-y-0.5">
            {[...chats]
              .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned))
              .map((chat, idx, arr) => {
                const trip = trips.find((item) => item.id === chat.tripId);
                const aktif = chat.id === activeId;
                const menuAtas = arr.length > 3 && idx >= arr.length - 2;

                if (editingId === chat.id) {
                  return (
                    <div key={chat.id} className="px-1 py-1">
                      <InputAll
                        autoFocus
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") simpanJudul(chat.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        onBlur={() => simpanJudul(chat.id)}
                        className="w-full px-2! py-1! text-sm"
                      />
                    </div>
                  );
                }

                return (
                  <div key={chat.id}>
                    <div
                      className={`group relative flex items-center rounded-xl transition-colors ${
                        aktif ? "bg-arctic-blue/20" : "hover:bg-grey-label/15"
                      }`}
                    >
                      {aktif && (
                        <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-steel-blue" />
                      )}
                      <button
                        type="button"
                        onClick={() => bukaChat(chat.id)}
                        title={chat.title}
                        className="min-w-0 flex-1 px-3 py-2 text-left"
                      >
                        <span className="flex items-center gap-1.5">
                          {chat.pinned && (
                            <svg
                              viewBox="0 0 24 24"
                              width="12"
                              height="12"
                              className="shrink-0 text-steel-blue"
                              fill="currentColor"
                            >
                              <path d="M9 3h6l-1 7 3 3v2H7v-2l3-3-1-7zM11 15h2v6h-2z" />
                            </svg>
                          )}
                          <span className="truncate text-sm font-medium text-grey-light">
                            {chat.title}
                          </span>
                        </span>
                        {trip && (
                          <span className="mt-0.5 block truncate text-[11px] text-grey-light/50">
                            Trip · {trip.title}
                          </span>
                        )}
                      </button>

                      <div className="relative shrink-0 pr-1">
                        <button
                          type="button"
                          aria-label="Menu chat"
                          onClick={() => setMenuId(menuId === chat.id ? null : chat.id)}
                          className={`flex h-7 w-7 items-center justify-center rounded-lg text-grey-light/60 hover:bg-grey-label/25 focus:opacity-100 ${
                            aktif || menuId === chat.id
                              ? "opacity-100"
                              : "opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                          }`}
                        >
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                            <circle cx="5" cy="12" r="1.8" />
                            <circle cx="12" cy="12" r="1.8" />
                            <circle cx="19" cy="12" r="1.8" />
                          </svg>
                        </button>
                        {menuId === chat.id && (
                          <div
                            className={`absolute right-0 z-20 w-40 overflow-hidden rounded-xl border border-grey-label/50 bg-white py-1 text-sm shadow-lg ${
                              menuAtas ? "bottom-8" : "top-8"
                            }`}
                          >
                            <button
                              type="button"
                              className="block w-full px-3 py-1.5 text-left font-medium text-grey-light hover:bg-grey-label/15"
                              onClick={() => {
                                togglePin(chat.id);
                                setMenuId(null);
                              }}
                            >
                              {chat.pinned ? "Lepas sematan" : "Sematkan"}
                            </button>
                            <button
                              type="button"
                              className="block w-full px-3 py-1.5 text-left font-medium text-grey-light hover:bg-grey-label/15"
                              onClick={() => {
                                setEditingId(chat.id);
                                setEditTitle(chat.title);
                                setMenuId(null);
                              }}
                            >
                              Ganti nama
                            </button>
                            <button
                              type="button"
                              className="block w-full px-3 py-1.5 text-left font-medium text-red-600 hover:bg-red-50"
                              onClick={() => {
                                setConfirmId(chat.id);
                                setMenuId(null);
                              }}
                            >
                              Hapus
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {confirmId === chat.id && (
                      <div className="flex items-center gap-2 px-3 pb-1.5 pt-1 text-xs">
                        <span className="font-medium text-grey-light/80">Hapus chat ini?</span>
                        <button
                          type="button"
                          onClick={() => {
                            deleteChat(chat.id);
                            setConfirmId(null);
                          }}
                          className="rounded-full bg-red-600 px-2.5 py-0.5 font-semibold text-white"
                        >
                          Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          className="rounded-full border border-grey-label px-2.5 py-0.5 font-semibold text-grey-light"
                        >
                          Batal
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
    </>
  );

  const avatar = photo ? (
    <img src={photo} alt="" className="h-8 w-8 rounded-full object-cover" />
  ) : (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-dark-blue text-sm font-bold text-white">
      {(displayName(user) || "U").slice(0, 1).toUpperCase()}
    </span>
  );

  return (
    <>
      {/* top bar khusus max-sm (hamburger + logo + lonceng + profil) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 hidden h-16 items-center justify-between bg-cream px-5 max-sm:flex ${
          isScrolled ? "rounded-b-3xl shadow-md" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setIsMobileOpen(true)}
            className="flex items-center justify-center"
          >
            <i className="fi fi-rr-bars-staggered text-2xl leading-none text-grey-light" />
          </button>

          <img
            src={LogoSetapak}
            alt="SETAPAK"
            className="logo-setapak h-7 w-auto object-contain"
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => navigate("/trip")}
            className="flex items-center justify-center text-2xl text-grey-light"
          >
            <i className="fi fi-rr-bell leading-[70%]" />
          </button>
          <button
            type="button"
            aria-label="Profile"
            onClick={() => navigate("/settings")}
            className="flex items-center justify-center"
          >
            {avatar}
          </button>
        </div>
      </header>

      {/* backdrop saat drawer max-sm terbuka */}
      <div
        onClick={() => setIsMobileOpen(false)}
        className={`fixed inset-0 z-40 hidden bg-black/30 transition-opacity duration-500 ease-out max-sm:block ${
          isMobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`sticky top-4 flex h-[calc(100dvh-2rem)] w-72 shrink-0 flex-col overflow-hidden rounded-r-3xl border-2 border-l-0 border-grey-label/50 bg-white transition-all duration-500 ease-in-out max-lg:top-4 max-lg:h-[calc(100dvh-2rem)] max-lg:w-64 max-lg:rounded-r-3xl max-md:w-20 max-sm:fixed max-sm:inset-y-0 max-sm:left-0 max-sm:top-0 max-sm:z-50 max-sm:h-dvh max-sm:w-[240px] max-sm:rounded-r-2xl max-sm:border-0 max-sm:shadow-2xl ${
          isMobileOpen
            ? "max-sm:translate-x-0"
            : "max-sm:pointer-events-none max-sm:-translate-x-full"
        }`}
      >
        <div className="relative h-[76px] shrink-0 max-md:flex max-md:items-center max-md:justify-center max-sm:flex max-sm:h-16 max-sm:w-full max-sm:items-center max-sm:justify-end max-sm:px-5">
          <span className="absolute left-5 top-6 overflow-hidden whitespace-nowrap text-3xl font-clash font-bold text-dark-brown-new opacity-100 transition-all duration-300 max-md:static max-md:left-auto max-md:top-auto max-md:translate-y-0 max-sm:hidden">
            <img
              src={LogoSetapak}
              alt="SETAPAK"
              className="logo-setapak h-11 w-auto object-contain max-md:hidden"
            />
            <img
              src={LogoSetapak2}
              alt="SETAPAK"
              className="logo-setapak hidden h-10 w-auto object-contain max-md:block"
            />
          </span>

          {/* tombol tutup khusus mobile */}
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsMobileOpen(false)}
            className="hidden items-center justify-center max-sm:flex"
          >
            <i className="fi fi-br-cross text-xl leading-none text-grey-light" />
          </button>
        </div>

        <div className="px-4 pb-4 pt-8 max-lg:pt-6 max-md:flex max-md:justify-center max-md:px-2 max-md:pt-4">
          <button
            type="button"
            onClick={() => {
              setIsMobileOpen(false);
              mulaiChatBaru();
            }}
            className="flex w-full items-center justify-center overflow-hidden rounded-full bg-dark-blue py-3 text-base font-jakarta font-medium text-white transition-colors duration-300 ease-in-out hover:bg-dark-blue/90 max-md:h-12 max-md:w-12 max-md:px-0 max-md:py-0 max-sm:w-full"
          >
            <span className="mr-2 max-w-[120px] overflow-hidden whitespace-nowrap opacity-100 transition-all duration-300 max-md:hidden max-sm:inline">
              New Chat
            </span>
            <i className="fi fi-br-plus shrink-0 text-base leading-none max-md:pt-1 max-md:text-lg" />
          </button>
        </div>

        <nav className="relative flex flex-col gap-1 px-4 pt-3 max-md:gap-2 max-md:px-2 max-md:pt-2 max-sm:gap-3">
          {/* kotak biru yang meluncur ke menu aktif (di-hidden di max-sm) */}
          {menuAktif !== -1 && (
            <div
              className={`absolute left-4 right-4 top-3 h-11 rounded-2xl bg-dark-blue transition-transform duration-300 ease-in-out max-md:left-2.5 max-md:right-2.5 max-md:top-2 max-md:h-12 max-sm:hidden ${posisiKotak[menuAktif]}`}
            />
          )}

          {navigasiMenu.map((m) => (
            <NavLink
              key={m.to}
              to={m.to}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `relative flex items-center gap-3 overflow-hidden rounded-xl px-3.5 py-2.5 text-base font-jakarta font-medium transition-colors duration-300 max-md:h-12 max-md:justify-center max-md:gap-0 max-md:px-0 max-md:py-0 max-sm:justify-start max-sm:gap-3 max-sm:px-3.5 ${
                  isActive
                    ? "text-white max-sm:font-semibold max-sm:text-dark-blue"
                    : "text-grey-light hover:bg-grey-label/15"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* aktif -> ikon solid (fi-sr-) + putih, tidak aktif -> ikon outline (fi-rr-) */}
                  <i
                    className={`${
                      isActive
                        ? m.icon.replace("fi-rr-", "fi-sr-") +
                          " text-white max-sm:text-dark-blue"
                        : m.icon
                    } shrink-0 text-xl leading-none`}
                  />
                  <span className="whitespace-nowrap opacity-100 transition-opacity duration-300 max-md:hidden max-sm:inline max-sm:opacity-100">
                    {m.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mx-10 my-6 border-t-2 border-grey-label max-lg:my-5 max-md:mx-4 max-sm:mx-10" />

        {/* tablet (sidebar ikon): riwayat chat lewat tombol */}
        <button
          type="button"
          aria-label="Riwayat chat"
          onClick={() => setRiwayat((v) => !v)}
          className="mx-auto hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl text-grey-light hover:bg-grey-label/15 max-md:flex max-sm:hidden"
        >
          <i className="fi fi-rr-time-past leading-none" />
        </button>

        <div data-lenis-prevent className="hide-scrollbar min-h-0 flex-1 overflow-y-auto px-3 max-md:hidden max-sm:block">
          {daftarChat}
        </div>

        <div className="mt-auto px-4 pb-6 max-md:flex max-md:justify-center max-md:px-2">
          <button
            type="button"
            onClick={() => signOut()}
            className="flex w-full items-center gap-3 overflow-hidden rounded-xl border-2 border-grey-label/90 px-3.5 py-2.5 text-base font-jakarta font-medium text-grey-light hover:bg-neutral-100 max-md:h-12 max-md:w-12 max-md:justify-center max-md:gap-0 max-md:px-0 max-md:py-0 max-sm:w-full max-sm:justify-start max-sm:gap-3 max-sm:border-2 max-sm:px-3.5"
          >
            <i className="fi fi-rr-sign-out-alt shrink-0 text-xl leading-none" />
            <span className="whitespace-nowrap font-jakarta text-base font-medium text-grey-light opacity-100 transition-opacity duration-300 max-md:hidden max-sm:inline max-sm:opacity-100">
              Log out
            </span>
          </button>
        </div>
      </aside>

      {riwayat && (
        <>
          <div className="fixed inset-0 z-40 md:hidden" onClick={() => setRiwayat(false)} />
          <div
            data-lenis-prevent
            className="fixed bottom-4 left-22 top-4 z-50 w-64 overflow-y-auto rounded-3xl border-2 border-grey-label/50 bg-white p-3 shadow-2xl max-sm:hidden md:hidden"
          >
            {daftarChat}
          </div>
        </>
      )}
    </>
  );
}

export default Sidebar;