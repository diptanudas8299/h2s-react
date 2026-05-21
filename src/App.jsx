import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import WhoCanParticipate from "./sections/WhoCanParticipate.jsx";
import WhatIs from "./sections/WhatIs.jsx";
import WhyParticipate from "./sections/WhyParticipate.jsx";
import HowToParticipate from "./sections/HowToParticipate.jsx";
import Challenges from "./sections/Challenges.jsx";
import Schedule from "./sections/Schedule.jsx";
import Rewards from "./sections/Rewards.jsx";
import Faqs from "./sections/Faqs.jsx";

export default function App() {
  return (
    <div className="app">
      <div className="grid-bg" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <WhoCanParticipate />
        <WhatIs />
        <WhyParticipate />
        <HowToParticipate />
        <Challenges />
        <Schedule />
        <Rewards />
        <Faqs />
      </main>
      <Footer />
    </div>
  );
}
