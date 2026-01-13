import React, { useRef } from "react";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import AboutMeSection from "../components/AboutMe";
import SharedPortrait from "../assets/Common/SharedPortrait";
import WhatMyClientSay from "../components/WhatMyClientSay";
import FrequentlyAskQuestion from "../components/FrequentlyAskQuestion";
import DesingInsight from "../components/DesignInsights";
import ContactUs from "../components/ContactUs";

import profileImg from "../assets/images/arin.jpeg";
import backImgFallback from "../assets/images/stack1.jpg";

const HomePage = () => {
  const contactRef = useRef<HTMLDivElement>(null);
  const portraitScrollRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div ref={portraitScrollRef}>
        <HeroSection />
        <ServicesSection />
        <AboutMeSection />
      </div>

      {/* Shared Portrait — uses scroll container */}
      <SharedPortrait
        containerRef={portraitScrollRef}
        frontSrc={profileImg}
        backSrc={backImgFallback}
      />
      <WhatMyClientSay />
      <FrequentlyAskQuestion />
      <DesingInsight />

      <div ref={contactRef}>
        <ContactUs />
      </div>
    </>
  );
};

export default HomePage;
