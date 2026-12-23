import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/useAuth";
import Logo from "../../assets/images/logosetapak.png";
import { getSectionTop } from "../../utils/scroll";
import FillButton from "../ui/FillButton";

const navLinks = [
  { label: "About", href: "#why" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const cta = user ? "Dashboard" : "Sign Up";
  const goCta = () => navigate(user ? "/dashboard" : "/sign-up");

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
    ? "max-w-6xl mx-auto mt-3 px-6 py-3.5 flex items-center justify-between rounded-2xl bg-black/20 backdrop-blur-xl shadow-2xl transition-all duration-300"
    : "max-w-6xl mx-auto px-6 py-8 flex items-center justify-between bg-transparent transition-all duration-300";

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.4, ease: "easeOut" }} className="fixed top-0 left-0 right-0 z-50 px-4">
      <div className={barClass}>
        {/* Kiri: gambar logo */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="flex items-center"
        >
          <img
            src={Logo}
            alt="SETAPAK"
            className="h-8 w-auto object-contain"
          />
        </a>

        {/* Tengah: tulisan navigasi */}
        <nav className="hidden md:flex items-center gap-8">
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
        </nav>

        {/* tombol sign up */}
        <div className="hidden md:block">
          <FillButton
            onClick={goCta}
            className="ring-bright-white text-bright-white"
            fillClassName="bg-bright-white text-dark-brown-new"
          >
            {cta}
          </FillButton>
        </div>

        {/* Tombol menu mobile (disesuaikan agar kontras & glass) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden px-3.5 py-1.5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md text-sm font-medium text-white"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Menu mobile ikut menggunakan efek dark glass */}
      {menuOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/15 shadow-2xl px-6 py-5 flex flex-col gap-4">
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
            onClick={goCta}
            className="mt-2 ring-bright-white text-bright-white max-sm:px-4 max-sm:py-3"
            fillClassName="bg-bright-white text-dark-brown-new"
          >
            {cta}
          </FillButton>
        </div>
      )}
    </motion.header>
  );
}

export default Navbar;