import React, { useRef } from "react";
import { Navbar } from "./components/Navbar";

import { Route, Routes } from "react-router-dom";
import AboutMePage from "./Pages/AboutMePage";
import FeaturedProjectsPage from "./Pages/FeaturedProjectsPage";
import SmoothCursor from "./Custom/CustomCursor";

import ScrollToTop from "./assets/Common/ScrollToTop";

import HomePage from "./Pages/HomePage";
import SingleProjectPage from "./Pages/SingleProjectPage";

const App: React.FC = () => {
  const contactRef = useRef<HTMLDivElement>(null);

  return (
    console.log("hiiii"),
    
    <div className="min-h-screen bg-white">
      <SmoothCursor />
      <Navbar contactRef={contactRef} />

      {/* MUST be above Routes */}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutMePage />} />
        <Route path="/project" element={<FeaturedProjectsPage />} />
        <Route path="/projects/:slug" element={<SingleProjectPage />} />
      </Routes>
    </div>
  );
};

export default App;
