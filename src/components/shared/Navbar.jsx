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

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    const top = id === "home" ? 0 : getSectionTop(target);
    window.scrollTo({ top, behavior: "smooth" }); // Ubah ke smooth agar lebih halus
    setMenuOpen(false);
  };

  // Efek Floating Glass Pill saat di-scroll vs Transparan saat di atas
  const barClass = scrolled
    ? "max-w-6xl mx-auto mt-3 px-6 py-3.5 flex items-center justify-between rounded-2xl bg-black/20 backdrop-blur-xl shadow-2xl transition-all duration-300 max-lg:max-w-4xl max-lg:px-5 max-lg:py-3 max-md:mt-2 max-md:px-4 max-md:py-3"
    : "max-w-6xl mx-auto px-6 py-8 flex items-center justify-between bg-transparent transition-all duration-300 max-lg:max-w-4xl max-lg:px-4 max-lg:py-6 max-md:px-3 max-md:py-5";

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.4, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 px-4 max-lg:px-2 max-md:px-3 ${
          menuOpen ? "max-md:hidden" : ""
        }`}
      >
        <div className={barClass}>
          {/* Kiri: gambar logo */}
          <a
            href="#home"
            onClick={(e) => handleClick(e, "#home")}
            className="flex items-center shrink-0"
          >
            <img
              src={Logo}
              alt="SETAPAK"
              className="h-8 w-auto object-contain max-lg:h-7 max-md:h-[27px]"
            />
          </a>

          {/* Tengah: tulisan navigasi */}
          <nav className="flex items-center gap-8 max-lg:relative max-lg:left-auto max-lg:translate-x-0 max-lg:gap-6 max-md:gap-4">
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

          {/* tombol sign up */}
          <div className="shrink-0">
            <FillButton
              className="ring-bright-white text-bright-white max-lg:px-5 max-lg:py-2 max-lg:text-[15px] max-md:px-4 max-md:py-2 max-md:text-sm"
              fillClassName="bg-bright-white text-dark-brown-new"
            >
              Sign Up
            </FillButton>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile/tablet full width dari paling atas viewport */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed top-0 left-0 right-0 z-50 w-full rounded-b-3xl overflow-hidden bg-black/40 backdrop-blur-xl border-b border-white/15 shadow-2xl px-6 py-5 flex flex-col gap-4 max-md:px-5 max-md:py-4"
          >
            <div className="flex items-center justify-end pb-1">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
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
                className="font-jakarta text-base font-bold text-white"
              >
                {link.label}
              </a>
            ))}

            <FillButton
              className="mt-2 w-full justify-center ring-bright-white text-bright-white px-5 py-3 text-sm"
              fillClassName="bg-bright-white text-dark-brown-new"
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