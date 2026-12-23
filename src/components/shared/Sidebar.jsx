import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import LogoSetapak from "../../assets/images/footer/logosetapakfooter.png";

const navigasiMenu = [
  { label: "Dashboard", to: "/dashboard", icon: "fi fi-rr-house-blank" },
  { label: "Chats", to: "/chats", icon: "fi fi-rr-beacon" },
  { label: "Trip", to: "/trip", icon: "fi fi-rr-briefcase-blank" },
  { label: "Settings", to: "/settings", icon: "fi fi-rr-settings" }, // <--- BENAR
];

// posisi kotak aktif, urutannya sama dengan menu di atas
const posisiKotak = [
  "translate-y-0",
  "translate-y-12 max-sm:translate-y-14",
  "translate-y-24 max-sm:translate-y-28",
  "translate-y-36 max-sm:translate-y-42",
];

function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // cari menu ke berapa yang sedang dibuka
  const { pathname } = useLocation();
  const menuAktif = navigasiMenu.findIndex((m) => pathname.startsWith(m.to));

  return (
    <aside
      className={`sticky top-4 flex h-[785px] w-72 shrink-0 flex-col overflow-hidden rounded-r-3xl border-2 border-l-0 border-grey-label/50 bg-white transition-[width] duration-300 ease-in-out max-sm:left-0 max-sm:top-0 max-sm:rounded-r-2xl max-sm:border-0 ${
        isMobileOpen
          ? "max-sm:fixed max-sm:z-50 max-sm:h-dvh max-sm:w-[300px] max-sm:shadow-2xl"
          : "max-sm:absolute max-sm:z-20 max-sm:h-16 max-sm:w-[260px] max-sm:bg-transparent"
      }`}
    >
      <div className="relative h-[76px] shrink-0 max-sm:h-16">
        <span
          className={`absolute left-5 top-6 overflow-hidden whitespace-nowrap text-3xl font-clash text-dark-brown-new font-bold transition-all duration-300 ${
            isMobileOpen ? "max-sm:left-4" : "max-sm:left-[72px]"
          } max-sm:top-1/2 max-sm:max-w-[200px] max-sm:-translate-y-1/2 max-sm:opacity-100 max-w-[200px] opacity-100`}
        >
          <img
            src={LogoSetapak}
            alt="SETAPAK"
            className="h-11 w-auto object-contain max-sm:h-7"
          />
        </span>

        {/* tombol menu khusus mobile: hamburger (tertutup) <-> X (terbuka) */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`absolute top-1/2 hidden -translate-y-1/2 max-sm:block ${
            isMobileOpen ? "right-5" : "left-5"
          }`}
        >
          <i
            className={`${
              isMobileOpen
                ? "fi fi-br-cross text-xl"
                : "fi fi-rr-bars-staggered text-2xl"
            } text-grey-light leading-none`}
          />
        </button>
      </div>

      <div className="px-4 pb-4 pt-8 max-sm:hidden">
        <NavLink
          to="/plan"
          className="flex w-full items-center justify-center overflow-hidden rounded-full bg-dark-blue py-3 text-base font-jakarta font-medium text-white transition-colors duration-300 ease-in-out hover:bg-dark-blue/90"
        >
          <span className="mr-2 max-w-[120px] overflow-hidden whitespace-nowrap opacity-100 transition-all duration-300">
            New Chat
          </span>
          <i className="fi fi-br-plus shrink-0 text-base leading-none" />
        </NavLink>
      </div>

      <nav
        className={`relative flex flex-col gap-1 px-4 pt-3 max-sm:gap-3 ${
          isMobileOpen ? "" : "max-sm:hidden"
        }`}
      >
        {/* kotak biru yang meluncur ke menu aktif */}
        {menuAktif !== -1 && (
          <div
            className={`absolute left-4 right-4 top-3 h-11 rounded-2xl bg-dark-blue transition-transform duration-300 ease-in-out ${posisiKotak[menuAktif]}`}
          />
        )}

        {navigasiMenu.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            onClick={() => setIsMobileOpen(false)}
            className={({ isActive }) =>
              `relative flex items-center gap-3 overflow-hidden rounded-xl px-3.5 py-2.5 text-base font-jakarta font-medium transition-colors duration-300 max-sm:gap-2 max-sm:px-0 ${
                isActive
                  ? "text-white"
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
                      ? m.icon.replace("fi-rr-", "fi-sr-") + " text-white"
                      : m.icon
                  } shrink-0 text-xl leading-none`}
                />
                <span className="whitespace-nowrap opacity-100 transition-opacity duration-300 max-sm:opacity-100">
                  {m.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mx-10 my-6 border-t-2 border-grey-label transition-all duration-300 max-sm:hidden" />

      <p className="whitespace-nowrap px-5 text-center font-jakarta font-semibold text-base text-grey-label opacity-100 transition-opacity duration-300 max-sm:hidden">
        No chat yet.
      </p>

      <div
        className={`mt-auto px-4 pb-6 ${isMobileOpen ? "" : "max-sm:hidden"}`}
      >
        <button
          type="button"
          onClick={() => {}}
          className="flex w-full items-center gap-3 overflow-hidden border-2 border-grey-label/90 rounded-xl px-3.5 py-2.5 text-base font-jakarta font-medium text-grey-light hover:bg-neutral-100 max-sm:gap-2 max-sm:border-0 max-sm:px-0"
        >
          <i className="fi fi-rr-sign-out-alt shrink-0 text-xl leading-none" />
          <span className="whitespace-nowrap opacity-100 transition-opacity duration-300 max-sm:opacity-100 font-jakarta font-medium text-base text-grey-light">
            Log out
          </span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;