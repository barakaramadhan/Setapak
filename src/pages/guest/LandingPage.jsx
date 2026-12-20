import Home from "./sections/Home";
import ProblemSection from "./sections/ProblemSection";
import About from "./sections/About";
import HowItWorks from "./sections/HowItWorks";

// Menyusun semua section landing page. Tambah section baru di sini.
function LandingPage() {
  return (
    <>
      <div id="home">
        <Home />
      </div>
      <div id="problem">
        <ProblemSection />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
    </>
  );
}

export default LandingPage;
