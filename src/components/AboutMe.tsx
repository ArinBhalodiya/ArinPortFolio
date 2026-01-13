import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Portrait from "../assets/Common/Potrait";
import profileImg from "../assets/images/arin.jpeg";
import StoryButton from "../assets/Common/StoryButton";
import theme from "../assets/colors/theme";

const leftVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const Stat: React.FC<{ value: number | string; label: string }> = ({
  value,
  label,
}) => (
  <div className="flex flex-col items-start md:items-center">
    <div className="text-[56px] md:text-[72px] font-inter leading-none text-[#5E67E6]">
      {value}
    </div>
    <div
      className="mt-1 font-inter text-[#303030]"
      style={{ fontWeight: "bold" }}
    >
      {label}
    </div>
  </div>
);

const AboutMeSection: React.FC = () => {
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { margin: "-80px" });

  // Simple animated counter
  const animateCount = (
    from: number,
    to: number,
    duration: number,
    setter: any
  ) => {
    const start = performance.now();
    const diff = to - from;
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setter(Math.round(from + diff * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (inView) {
      animateCount(0, 1, 1400, setYears);
      animateCount(0, 10, 1800, setProjects);
      animateCount(0, 30, 1500, setClients);
    } else {
      setYears(0);
      setProjects(0);
      setClients(0);
    }
  }, [inView]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full bg-white min-h-[90vh] flex items-center py-16 lg:py-24"
      style={{ fontFamily: "Antonio, Inter, system-ui, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full">
        {/* LEFT */}
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={leftVariants}
        >
          <h2
            className="font-antonio text-[48px] md:text-[60px] tracking-tight mb-4 text-gray-900"
            style={{ lineHeight: 0.95 }}
          >
            ABOUT ME
          </h2>

          <p className="text-[#303030] opacity-90 max-w-xl mb-8 text-md font-inter">
            Hi, I'm Arin — a full-stack developer creating mobile and web apps,
            robust backends, and flexible CMS solutions. I focus on building
            scalable, performant, and user-friendly digital experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Stat value={years} label="Years of Experience" />
            <Stat value={projects} label="Completed Projects" />
            <Stat value={`${clients}+`} label="Clients Worldwide" />
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div>
              <div className="text-md font-bold text-[#303030]">
                Call Today :
              </div>
              <div className="text-[#303030] opacity-90 font-inter py-1 hover:text-indigo-400 transition-colors duration-300">
                +91 9104605682
              </div>
            </div>

            <div>
              <div className="text-md font-bold text-[#303030]">Email :</div>
              <div className="text-[#303030] opacity-90 py-1 font-inter hover:text-indigo-400 transition-colors duration-300">
                aarinbhalodiya4680@gmail.com
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6 mb-8">
            {/* keep your social icons as you prefer - placeholders here */}
            <a
              className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
              href="https://x.com"
              aria-label="X"
            >
              X
            </a>
            <a
              className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
              href="https://instagram.com"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
              href="https://behance.net"
              aria-label="Behance"
            >
              BE
            </a>
            <a
              className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
              href="https://dribbble.com"
              aria-label="Dribbble"
            >
              DB
            </a>
          </div>

          <StoryButton />
        </motion.div>

        {/* RIGHT (portrait) — same size used for services */}
        {/* <div className="flex items-center justify-center">
          <Portrait
            imageSrc={profileImg}
            imageAlt="Arin Bhalodiya"
            sizeClass="w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[420px]"
            showLeftIcon={true}
            waveDuration={1500}
            hiDuration={3000}
          />
        </div> */}
      </div>
    </section>
  );
};

export default AboutMeSection;
