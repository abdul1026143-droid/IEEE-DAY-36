
import LatestInsights from "./components/LatestInsights";
import ContactForm from "./components/ContactForm";
import FAQAccordion from "./components/FAQAccordion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import StatisticCard from "./components/StatisticCard";
import TestimonialsSection from "./components/TestimonialsSection";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import { statistics } from "./data/content";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />

      <section className="section stats-section" id="statistics">
        <span className="eyebrow">OUR IMPACT</span>
        <h2>Numbers that speak</h2>
        <div className="stats">
          {statistics.map((stat) => (
            <StatisticCard
              key={stat.id}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
      </section>

      <TestimonialsSection />
      
      <FAQAccordion />
      <CallToAction />
      <LatestInsights/>
      <ContactForm/>
      <Footer />
    </>
  );
}

export default App;

