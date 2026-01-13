import React from "react";
import profileImg from "../assets/images/arin.jpeg";
import theme from "../assets/colors/theme";
import Portrait from "../assets/Common/Potrait";

const HeroSection: React.FC = () => {
  return (
    <section className="min-h-screen bg-background relative overflow-hidden">
      {/* Full width wrapper */}
      <div className="w-screen min-h-screen align-middle flex items-center justify-center">
        {/* Inner grid area */}
        <div className="grid grid-cols-1 lg:grid-cols-9 gap-2 lg:gap-8 items-center px-4 sm:px-6 md:px-9 ">
          {/* LEFT */}
          <div className="lg:col-span-3 relative z-10">
            <span
              className="font-antonio tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-normal flex justify-start"
              style={{ color: theme.SMALLTEXT_COLOR }}
            >
              ARIN BHALODIYA
            </span>

            <div className="h-full flex items-center justify-start lg:justify-end lg:pr-6 mt-2 sm:mt-3 md:mt-4">
              <h1
                style={{
                  color: theme.SECONDARY_COLOR,
                  fontFamily: "Antonio, sans-serif",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-tight sm:leading-tight md:leading-none"
              >
                MOBILE APP
              </h1>
            </div>
          </div>

          {/* MIDDLE GAP */}
          <div className="hidden lg:block lg:col-span-3"></div>

          {/* RIGHT */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-center z-10 mt-4 lg:mt-0 lg:pl-10 xl:pl-7">
            <h1
              style={{
                color: theme.SECONDARY_COLOR,
                fontFamily: "Antonio, sans-serif",
                fontWeight: 700,
                letterSpacing: "0.02em",
              }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-tight sm:leading-tight md:leading-none"
            >
              DEVELOPER
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
