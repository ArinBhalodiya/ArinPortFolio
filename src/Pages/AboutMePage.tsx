import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import Process from "../components/Process";
import ContactUs from "../components/ContactUs";
import stck1 from "../assets/images/stack1.jpg";
import stck2 from "../assets/images/stack2.jpg";
import stck3 from "../assets/images/stack3.jpg";
import stck4 from "../assets/images/stack4.jpg";
import theme from "../assets/colors/theme";
type Service = {
  id: number;
  title: string;
  summary: string;
  details: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    id: 0,
    title: "MOBILE APPS (React Native)",
    summary: "Production-grade cross-platform applications.",
    details:
      "I build scalable React Native apps with native performance, offline support, and a clean architecture — from feature planning and CI to Play Store / App Store release.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 1,
    title: "WEB APPS (React)",
    summary: "Modern, component-driven web applications.",
    details:
      "I deliver fast, maintainable React apps (SPA/SSR/SSG) with robust state management, testing and performance optimizations that scale with your product.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 2,
    title: "BACKEND & INTEGRATIONS",
    summary: "APIs, realtime & payment integrations.",
    details:
      "Design and implement Node/Express APIs, relational DB schemas, authentication, websockets and third-party integrations (payments, email, push) — secure, observable and production-ready.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    id: 3,
    title: "WORDPRESS & CMS",
    summary: "Headless or traditional CMS solutions.",
    details:
      "I architect WordPress as a content source (headless or classic), build custom themes/plugins and wire it to React frontends for flexible editorial workflows and fast publishing.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
];

const IconInstagram: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.6A4.4 4.4 0 107 13a4.4 4.4 0 005-4.4zM18.5 5.6a.9.9 0 11-1.8 0 .9.9 0 011.8 0z"
    />
  </svg>
);

const IconLinkedIn: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 11.001 5.001A2.5 2.5 0 014.98 3.5zM3 8.98h4v12H3v-12zM9 8.98h3.84v1.62h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.85 2.7 4.85 6.2v7.3h-4v-6.47c0-1.54-.03-3.52-2.15-3.52-2.15 0-2.48 1.68-2.48 3.41v6.58H9v-12z"
    />
  </svg>
);

const IconWhatsApp: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2C6.48 2 2 6.48 2 12c0 1.93.5 3.73 1.37 5.3L2 22l4.86-1.34A9.93 9.93 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1.81 14.06c-.24.68-1.4 1.3-1.95 1.39-.5.09-1.13.12-2.28-.28-2.56-.99-4.22-3.93-4.36-4.14-.14-.2-1.13-1.55-1.13-2.96 0-1.41.7-2.11.95-2.4.25-.29.55-.36.74-.36.19 0 .39 0 .59 0 .2 0 .47-.06.73.55.26.61.86 2.1.94 2.26.08.15.13.33.03.54-.11.21-.16.35-.32.53-.16.18-.34.4-.49.62-.16.22-.33.46-.12.9.21.44.94 1.53 2.02 2.47 1.12.97 2.06 1.2 2.35 1.33.29.13.46.11.63-.07.17-.18.73-.84.94-1.12.21-.28.44-.23.74-.14.3.09 1.88.88 2.2 1.04.32.16.53.24.6.37.07.13.07.78-.17 1.46z"
    />
  </svg>
);

// Section images mapping
const SECTION_IMAGES: { [key: string]: string } = {
  about: stck1,
  services: stck2,
  journey: stck3,
  tech: stck4,
};

const AboutMePage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [prevSection, setPrevSection] = useState<string>("about");
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");
  const lastScrollY = useRef(0);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const previewSmall = {
    initial: { opacity: 0, x: 12, scale: 0.95, rotate: -6 },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      x: 12,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine scroll direction
      if (currentScrollY > lastScrollY.current) {
        setScrollDirection("down");
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection("up");
      }
      lastScrollY.current = currentScrollY;

      const sections = ["about", "services", "journey", "tech", "process"];
      const offset = window.innerHeight / 2;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top;
          const elementBottom = rect.bottom;

          // Check if section is in the middle of viewport
          if (elementTop <= offset && elementBottom >= offset) {
            if (sectionId !== activeSection) {
              setPrevSection(activeSection);
              setActiveSection(sectionId);
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);

  // Ultra smooth animation variants with no white space
  const imageVariants = {
    enter: (direction: "down" | "up") => ({
      y: direction === "down" ? "100%" : "-100%",
      opacity: 1,
      scale: 1.05,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        y: {
          type: "spring",
          stiffness: 300,
          damping: 40,
          mass: 0.8,
        },
        opacity: {
          duration: 0.2,
        },
        scale: {
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        },
      },
    },
    exit: (direction: "down" | "up") => ({
      y: direction === "down" ? "-100%" : "100%",
      opacity: 1,
      scale: 0.95,
      transition: {
        y: {
          type: "spring",
          stiffness: 300,
          damping: 40,
          mass: 0.8,
        },
        opacity: {
          duration: 0.2,
          delay: 0.1,
        },
        scale: {
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        },
      },
    }),
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen w-full bg-white"
      style={{ fontFamily: "Antonio, Inter, system-ui, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* LEFT: Scrolling content */}
          <div className="space-y-32 ml-5">
            {/* ABOUT section */}
            <motion.section
              id="about"
              data-section="about"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="min-h-[60vh] flex flex-col justify-center"
            >
              <h1
                className="text-5xl sm:text-6xl lg:text-9xl text-gray-800 font-bold tracking-tight leading-none pb-6"
                style={{
                  color: theme.SECONDARY_COLOR,
                  fontFamily: "Antonio",
                  fontWeight: 700,
                  height: "120px",
                  // letterSpacing: "0.005em",
                }}
              >
                ABOUT ME
              </h1>
              <h2
                className="text-2xl lg:text-3xl text-gray-800 font-semibold  mt-9"
                style={{
                  fontFamily: "Antonio",
                  fontWeight: 500,
                  color: theme.SECONDARY_COLOR,
                }}
              >
                ARIN BHALODIYA
              </h2>
              <div
                className="space-y-3 text-md text-gray-600 leading-relaxed max-w-prose"
                style={{
                  color: theme.SECONDARY_COLOR,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 300,
                  letterSpacing: "0.01em",
                }}
              >
                <p>
                  I'm a full-stack developer specializing in React Native and
                  React, building modern mobile and web applications.
                </p>
                <p>
                  I build high-performance, user-centric digital experiences by
                  turning complex requirements into intuitive interfaces. I
                  combine thoughtful design with reliable backend systems to
                  deliver scalable, high-quality digital products.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-10">
                {/* X / Twitter */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
                >
                  <svg
                    width="29"
                    height="29"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 2H21l-6.52 7.44L22 22h-6.97l-4.52-6.34L4.67 22H2l7.14-8.15L2 2h7.03l4.1 5.77L18.244 2z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full hover:bg-gray-100 transition-colors text-gray-700 hover:text-indigo-600"
                >
                  <svg
                    width="29"
                    height="29"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.65 0 3 1.35 3 3v10c0 1.65-1.35 3-3 3H7c-1.65 0-3-1.35-3-3V7c0-1.65 1.35-3 3-3h10zm-5 3.5A4.5 4.5 0 1016.5 12 4.51 4.51 0 0012 7.5zm0 7.2A2.7 2.7 0 1114.7 12 2.7 2.7 0 0112 14.7zM17.25 6.5a1.25 1.25 0 11-1.25-1.25A1.25 1.25 0 0117.25 6.5z" />
                  </svg>
                </a>

                {/* Behance */}
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="rounded-full hover:bg-gray-100 transition-colors  text-gray-700 hover:text-indigo-600"
                >
                  <svg
                    width="29"
                    height="29"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3 7h5.2c2.3 0 3.8 1.1 3.8 3 0 1.2-.6 2.1-1.8 2.6 1.5.4 2.3 1.5 2.3 3 0 2.1-1.7 3.4-4.2 3.4H3V7zm3.2 4.4h1.7c1 .02 1.6-.4 1.6-1.2 0-.8-.6-1.2-1.6-1.2H6.2v2.4zm0 4.7h2c1.1 0 1.8-.5 1.8-1.4s-.7-1.4-1.8-1.4h-2v2.8zM18.9 9.4c2.2 0 3.6 1.6 3.6 4v.7h-5.8c.2 1.2 1 1.9 2.3 1.9.9 0 1.6-.3 2.3-.9l1.1 1.6c-1 .9-2.3 1.4-3.7 1.4-2.8 0-4.6-1.8-4.6-4.6 0-2.8 1.8-4.1 3.8-4.1zm-2.1 3.2h3.7c-.1-1.1-.7-1.7-1.8-1.7-1 0-1.7.6-1.9 1.7zM14.4 7.3h4.8v1.3h-4.8V7.3z" />
                  </svg>
                </a>

                {/* Dribbble */}
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble"
                  className="rounded-full hover:bg-gray-100 transition-colors  text-gray-700 hover:text-indigo-600"
                >
                  <svg
                    width="29"
                    height="29"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm6.4 6.1a8.2 8.2 0 01-4.7 1.2 32 32 0 00-1.9-3.9 8.3 8.3 0 016.6 2.7zM9.5 4.3A30.8 30.8 0 0111.7 8a8.4 8.4 0 01-6.4-.5 8.3 8.3 0 014.2-3.2zM4.2 9.4a9 9 0 006.8.8 27.5 27.5 0 011.4 3.6 13.2 13.2 0 00-6.6 3.7 8.3 8.3 0 01-1.6-8.1zm3 9.1a11.3 11.3 0 015.6-3 24.2 24.2 0 011.4 4.8 8.2 8.2 0 01-7-.8zm8.6 1a25.8 25.8 0 00-1.5-5 10.4 10.4 0 015.4-.2 8.3 8.3 0 01-3.9 5.2z" />
                  </svg>
                </a>
              </div>
            </motion.section>

            {/* SERVICES section */}
            <motion.section
              id="services"
              data-section="services"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="min-h-[90vh] flex flex-col justify-center"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-gray-900">
                WHAT I CAN DO FOR YOU
              </h2>
              <p className="text-gray-600 max-w-xl mb-12 text-md leading-relaxed font-inter">
                As a React and React Native developer, I create modern
                applications designed to be scalable, maintainable, and
                user-focused.
              </p>
              <div className="space-y-6">
                {SERVICES.map((s, i) => {
                  const isOpen = activeIndex === i;
                  const isHovered = hoverIndex === i;
                  const showSmallPreview = isHovered && activeIndex === null;

                  return (
                    <div key={s.id} className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(isOpen ? null : i)}
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        className="w-full flex items-center justify-between py-6 border-b border-gray-200 group text-left transition-colors hover:border-indigo-300"
                      >
                        <div className="flex items-center gap-6 flex-1">
                          <span className="text-3xl md:text-4xl font-semibold text-indigo-600 min-w-[3rem]">
                            {String(i + 1).padStart(2, "")}.
                          </span>
                          <div className="relative flex-1">
                            <span
                              className={`text-3xl md:text-4xl font-medium tracking-tight transition-colors ${
                                isOpen ? "text-indigo-600" : "text-gray-900"
                              }`}
                            >
                              {s.title}
                            </span>
                            <div className="absolute -right-[200px] top-1/2 transform -translate-y-1/2 pointer-events-none hidden xl:block z-50">
                              <AnimatePresence>
                                {showSmallPreview && (
                                  <motion.img
                                    key={`preview-${s.id}`}
                                    src={s.image}
                                    alt={s.title}
                                    className="w-44 h-28 rounded-xl object-cover shadow-2xl border-2 border-white"
                                    variants={previewSmall}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                  />
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="text-gray-500 ml-4"
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M6 9l6 6 6-6"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </motion.span>
                      </button>
                      <AnimatePresence mode="wait">
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                              transition: {
                                height: { duration: 0.3 },
                                opacity: { duration: 0.25, delay: 0.05 },
                              },
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                              transition: {
                                height: { duration: 0.3 },
                                opacity: { duration: 0.2 },
                              },
                            }}
                            className="overflow-hidden"
                          >
                            <div className="py-6 pl-[4.5rem] font-inter text-md pr-12 text-gray-700 leading-relaxed">
                              <p>{s.details}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* JOURNEY section */}
            <motion.section
              id="journey"
              data-section="journey"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="min-h-[90vh] flex flex-col justify-center"
            >
              <motion.h1
                variants={fadeUp}
                className="text-3xl sm:text-4xl lg:text-5xl text-gray-800 font-bold tracking-tight leading-tight my-3 "
                style={{ color: theme.SECONDARY_COLOR }}
              >
                DISCOVER MY
                <br />
                JOURNEY IN DESIGN
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-gray-700 text-md font-inter mb-12 max-w-prose leading-relaxed"
              >
                From curious creator to full-time developer, my path has been
                shaped by a passion for crafting purposeful, user-centered
                digital experiences.
              </motion.p>
              <div className="space-y-8">
                {[
                  {
                    title: "CREATIVE ART DIRECTOR",
                    company: "NovaWorks Agency",
                    dates: "2023 - Present",
                  },
                  {
                    title: "Senior UI/UX Designer",
                    company: "BrightLabs Digital",
                    dates: "2020 - 2023",
                  },
                  {
                    title: "UI Designer",
                    company: "PixelForge Interactive",
                    dates: "2018 - 2020",
                  },
                  {
                    title: "Graphic Designer",
                    company: "Creative Studio 101",
                    dates: "2016 - 2018",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    className="border-b border-gray-200  hover:border-indigo-300 transition-colors"
                  >
                    <div className="flex justify-between align-center flex-wrap gap-2">
                      <div>
                        <h3
                          className="text-3xl font-semibold  text-gray-900"
                          style={{ color: theme.SECONDARY_COLOR }}
                        >
                          {item.title.toUpperCase()}
                        </h3>
                      </div>
                      <div className="align-center text-right">
                        <span className="text-indigo-600 font-medium font-inter">
                          <span>{item.company}</span>
                          <p className="text-gray-500 text-sm">{item.dates}</p>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* TECH section */}
            <motion.section
              id="tech"
              data-section="tech"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="min-h-[90vh] flex flex-col justify-center"
            >
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl font-bold mb-8 text-gray-900"
              >
                MY TECH STACK
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-lg text-gray-600 mb-12 max-w-2xl leading-relaxed font-inter"
              >
                Tools I use to build fast, beautiful, and scalable digital
                products.
              </motion.p>
              <div className="grid gap-6">
                {[
                  {
                    title: "React & React Native",
                    description: "Building fast, scalable web and mobile apps. scalable web and mobile apps. scalable web and mobile apps.",
                    image: stck1,
                  },
                  {
                    title: "Figma",
                    description: "Design, prototyping, and collaboration hub.",
                    image: stck2,
                  },
                  {
                    title: "Tailwind CSS",
                    description: "Utility-first styling for rapid development.",
                    image: stck3,
                  },
                  {
                    title: "Node.js",
                    description: "Backend APIs and server-side logic.",
                    image: stck1,
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border-b flex align-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="w-12 h-12 rounded mt-1 "
                    />
                    <div className="">
                      <h3 className="text-xl font-semibold text-[#303030] m-0 ">
                        {item.title}
                      </h3>
                      <p className="text-[#4B5563]  font-inter">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* PROCESS section */}
            {/* <motion.section
              id="process"
              data-section="process"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="min-h-[90vh] flex flex-col justify-center pb-32"
            >
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl font-bold mb-8 text-gray-900"
              >
                MY PROCESS
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-lg text-gray-600 mb-12 max-w-2xl leading-relaxed"
              >
                A structured, collaborative approach to deliver exceptional
                results.
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    number: "01",
                    title: "Research & Strategy",
                    description:
                      "Understand your goals, audience, and business needs.",
                  },
                  {
                    number: "02",
                    title: "Ideation & Wireframing",
                    description:
                      "Sketch concepts and create low-fidelity layouts.",
                  },
                  {
                    number: "03",
                    title: "Design & Prototyping",
                    description:
                      "Craft polished visuals and interactive prototypes.",
                  },
                  {
                    number: "04",
                    title: "Development & Testing",
                    description: "Build, test, and refine for performance.",
                  },
                  {
                    number: "05",
                    title: "Launch & Iteration",
                    description: "Deliver and support ongoing improvements.",
                  },
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeUp}
                    className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-5xl font-bold text-indigo-600 opacity-20 block mb-4">
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.section> */}
          </div>

          {/* RIGHT: Sticky image that changes based on active section - HIDDEN ON MOBILE */}
          <div className="hidden lg:block">
            <div className="sticky top-32 w-full max-w-[420px] h-[60vh] rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
              <AnimatePresence initial={false} custom={scrollDirection}>
                <motion.div
                  key={activeSection}
                  custom={scrollDirection}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 w-full h-full"
                  style={{ willChange: "transform" }}
                >
                  <img
                    src={SECTION_IMAGES[activeSection]}
                    alt={`${activeSection} section`}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <Process />
        <ContactUs />
      </div>
    </main>
  );
};

export default AboutMePage;
