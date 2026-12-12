
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Insights from "./pages/Insights";
import InsightDetails from "./pages/InsightDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Shared Layout */}
        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/insights" element={<Insights />} />

          <Route
            path="/insights/:postId"
            element={<InsightDetails />}
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;


















































// import LatestInsights from "./components/LatestInsights";
// import ContactForm from "./components/ContactForm";
// import FAQAccordion from "./components/FAQAccordion";
// import Navbar from "./components/Navbar";
// import HeroSection from "./components/HeroSection";
// import FeaturesSection from "./components/FeaturesSection";
// import StatisticCard from "./components/StatisticCard";
// import TestimonialsSection from "./components/TestimonialsSection";
// import CallToAction from "./components/CallToAction";
// import Footer from "./components/Footer";
// import { statistics } from "./data/content";
// import "./App.css";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <HeroSection />
//       <FeaturesSection />

//       <section className="section stats-section" id="statistics">
//         <span className="eyebrow">OUR IMPACT</span>
//         <h2>Numbers that speak</h2>
//         <div className="stats">
//           {statistics.map((stat) => (
//             <StatisticCard
//               key={stat.id}
//               value={stat.value}
//               label={stat.label}
//             />
//           ))}
//         </div>
//       </section>

//       <TestimonialsSection />
      
//       <FAQAccordion />
//       <CallToAction />
//       <LatestInsights/>
//       <ContactForm/>
//       <Footer />
//     </>
//   );
// }

// export default App;

