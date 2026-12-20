import Home from "./sections/Home";
import ProblemSection from "./sections/ProblemSection";
import WhySection from "./sections/WhySection";
import CompareSection from "./sections/CompareSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import FutureUsersSection from "./sections/FutureUsersSection";
import FaqSection from "./sections/FaqSection";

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
      <div id="why">
        <WhySection />
      </div>
      <div id="compare">
        <CompareSection />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="future">
        <FutureUsersSection />
      </div>
      <div id="faq">
        <FaqSection />
      </div>
    </>
  );
}

export default LandingPage;
