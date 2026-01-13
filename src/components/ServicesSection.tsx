import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Portrait from "../assets/Common/Potrait";
import profileImg from "../assets/images/arin.jpeg";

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

const previewSmall = {
  initial: { opacity: 0, x: 12, scale: 0.95, rotate: -6 },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: -8,
    transition: { duration: 0.28 },
  },
  exit: { opacity: 0, x: 12, transition: { duration: 0.18 } },
};

const ServicesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="w-full bg-white min-h-[90vh] flex items-center py-16 lg:py-24"
      style={{ fontFamily: "Antonio, Inter, system-ui, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start w-full">
        {/* LEFT: services list (same visual weight as AboutMe) */}
        <div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-gray-900">
            WHAT I CAN DO FOR YOU
          </h2>

          <p className="text-gray-600 max-w-xl mb-8 text-md leading-relaxed font-inter">
            As a React and React Native developer, I create modern applications
            designed to be scalable, maintainable, and user-focused.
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
                        {String(i + 1).padStart(2, "0")}.
                      </span>

                      <div className="relative flex-1">
                        <span
                          className={`text-3xl md:text-4xl font-medium tracking-tight ${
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
                                variants={previewSmall as any}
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
                      transition={{ duration: 0.3 }}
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
        </div>

        {/* RIGHT: same portrait component & same size as AboutMe */}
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

export default ServicesSection;
