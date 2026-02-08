import "./App.css";
import Navbar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import UnifiedInboxMockup from "./components/UnifiedInboxMockup";
import HowItWorks from "./components/HowItWorks";
import PainPoints from "./components/PainPoints";
import TrustSection from "./components/TrustSection";
import FAQSection from "./components/FAQSection";
import FooterCTA from "./components/FooterCTA";
function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white z-50">
        <Navbar />
      </header>
      <main className="pt-16">
        <div className="flex min-w-0">
          <div className="flex-1">
            <HeroSection />
          </div>
          <div className="px-6 py-12 md:py-20 flex-1">
            <UnifiedInboxMockup />
          </div>
        </div>
        <PainPoints />
        <HowItWorks />
        <TrustSection />
        <FAQSection />
        <FooterCTA />
      </main>
    </div>
  );
}

export default App;
