import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "../../assets/images/logosetapak.png";
import { getSectionTop } from "../../utils/scroll";
import FillButton from "../ui/FillButton";

const navLinks = [
  { label: "About", href: "#About" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionBg, setActiveSectionBg] = useState("");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);

      const probeY = Math.min(window.innerHeight * 0.2, 140);
      let matchedBg = "";

      for (let i = navLinks.length - 1; i >= 0; i -= 1) {
        const id = navLinks[i].href.slice(1);
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= 0) {
          const computedBg = window.getComputedStyle(el).backgroundColor;
          if (
            computedBg &&
            computedBg !== "rgba(0, 0, 0, 0)" &&
            computedBg !== "transparent"
          ) {
            matchedBg = computedBg;
            break;
          }
        }
      }

      setActiveSectionBg(matchedBg);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    const top = id === "home" ? 0 : getSectionTop(target);
    window.scrollTo({ top, behavior: "smooth" });
    setMenuOpen(false);
  };

  // Efek Floating Glass Pill saat di-scroll vs Transparan saat di atas
  const barClass = scrolled
    ? "max-w-6xl mx-auto mt-3 px-6 py-3.5 flex items-center justify-between rounded-2xl bg-black/20 backdrop-blur-xl shadow-2xl transition-all duration-300 max-lg:max-w-4xl max-lg:px-5 max-lg:py-3 max-md:mt-2 max-md:px-4 max-md:py-3 max-sm:mx-0 max-sm:mt-0 max-sm:max-w-none max-sm:rounded-none max-sm:px-4 max-sm:py-3 max-sm:shadow-none max-sm:backdrop-blur-md"
    : "max-w-6xl mx-auto px-6 py-8 flex items-center justify-between bg-transparent transition-all duration-300 max-lg:max-w-4xl max-lg:px-4 max-lg:py-6 max-md:px-3 max-md:py-5 max-sm:px-4 max-sm:py-4";

  const mobileDynamicStyle =
    scrolled && activeSectionBg
      ? { backgroundColor: activeSectionBg }
      : undefined;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.4, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 px-4 max-lg:px-2 max-md:px-3 max-sm:px-0 ${
          menuOpen ? "max-sm:hidden" : ""
        }`}
      >
        <div
          style={mobileDynamicStyle}
          className={`${barClass} ${
            scrolled && activeSectionBg
              ? "max-sm:bg-none"
              : scrolled
              ? "max-sm:bg-black/35"
              : "max-sm:bg-transparent"
          }`}
        >
          {/* Kiri: gambar logo */}
          <a
            href="#home"
            onClick={(e) => handleClick(e, "#home")}
            className="flex items-center shrink-0"
          >
            <img
              src={Logo}
              alt="SETAPAK"
              className="h-8 w-auto object-contain max-lg:h-7 max-md:h-[27px] max-sm:h-6"
            />
          </a>

          {/* Tengah: tulisan navigasi */}
          <nav className="flex items-center gap-8 max-lg:relative max-lg:left-auto max-lg:translate-x-0 max-lg:gap-6 max-md:gap-4 max-sm:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-jakarta text-base font-bold text-white whitespace-nowrap max-lg:text-[15px] max-md:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* tombol sign up + burger (max-sm) */}
          <div className="shrink-0 flex items-center gap-3">
            <FillButton
              className="ring-bright-white text-bright-white max-lg:px-5 max-lg:py-2 max-lg:text-[15px] max-md:px-4 max-md:py-2 max-md:text-sm max-sm:px-4 max-sm:py-1.5 max-sm:text-xs"
              fillClassName="bg-bright-white text-dark-brown-new"
            >
              Sign Up
            </FillButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="hidden max-sm:flex w-9 h-9 items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              <i
                aria-hidden="true"
                className="fi fi-rr-menu-burger text-xl leading-none"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile full width turun dari atas ke bawah (tanpa logo Setapak) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={activeSectionBg ? { backgroundColor: activeSectionBg } : undefined}
            className={`hidden max-sm:flex fixed top-0 left-0 right-0 z-50 w-full max-sm:rounded-b-3xl max-sm:overflow-hidden px-5 py-5 flex-col gap-4 shadow-xl ${
              activeSectionBg ? "" : "bg-[#FFF8F4]"
            }`}
          >
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center rounded-lg text-blue-dark hover:bg-black/5 transition-colors"
              >
                <i
                  aria-hidden="true"
                  className="fi fi-rr-cross-small text-2xl leading-none"
                />
              </button>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-jakarta text-base font-bold text-blue-dark"
              >
                {link.label}
              </a>
            ))}

            <FillButton
              className="mt-2 w-full justify-center ring-blue-dark text-blue-dark px-5 py-3 text-sm"
              fillClassName="bg-blue-dark text-white"
            >
              Sign Up
            </FillButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;