
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

type PortraitProps = {
  imageSrc: string;
  imageAlt?: string;
  secondImageSrc?: string; // optional second image
  secondImageAlt?: string;
  sizeClass?: string; // Tailwind size class for each card
  showLeftIcon?: boolean;
  waveDuration?: number;
  hiDuration?: number;
};

const Portrait: React.FC<PortraitProps> = ({
  imageSrc,
  imageAlt = "Profile",
  secondImageSrc,
  secondImageAlt = "Profile 2",
  sizeClass = "w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[420px]",
  showLeftIcon = true,
  waveDuration = 1500,
  hiDuration = 3000,
}) => {
  const [phase, setPhase] = useState<"wave" | "hi">("wave");

  useEffect(() => {
    let t: number | undefined;
    if (phase === "hi") {
      t = window.setTimeout(() => setPhase("wave"), hiDuration);
    }
    return () => {
      if (t) clearTimeout(t);
    };
  }, [phase, hiDuration]);

  const hiLetters = () => {
    const text = "Hi!";
    return (
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.04 }}
        className="inline-flex"
      >
        {Array.from(text).map((ch, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: -6, rotate: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="inline-block"
          >
            {ch}
          </motion.span>
        ))}
      </motion.span>
    );
  };

  const renderImageCard = (src: string, alt: string, key: string) => (
    <motion.div
      key={key}
      // initial={{ opacity: 0, scale: 0.95 }}
      // animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <div className={`${sizeClass} rounded-3xl overflow-hidden shadow-2xl`}>
        <img src={src} alt={alt} className="w-full h-full object-cover object-top" />
      </div>

      {showLeftIcon && key === "first" && (
        <div className="absolute -bottom-4 -left-4 z-20">
          <div
            style={{ width: 84, height: 84 }}
            className="flex items-center justify-center bg-[#5B6CF8] rounded-full shadow-xl"
          >
            {phase === "wave" ? (
              <motion.div
                key="hand"
                animate={{ rotate: [0, 18, -18, 18, 0] }}
                transition={{ duration: waveDuration / 1000, repeat: 1, ease: "easeInOut" }}
                onAnimationComplete={() => setPhase("hi")}
                className="flex items-center justify-center h-[60px] w-[60px]"
                aria-hidden
              >
                <ion-icon name="hand-left-outline" style={{ fontSize: "44px", color: "white" }} />
              </motion.div>
            ) : (
              <motion.div
                key="hi"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-[60px] w-[60px]"
              >
                <div className="text-white font-semibold text-3xl leading-none">{hiLetters()}</div>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="flex items-center justify-center gap-6">
      {renderImageCard(imageSrc, imageAlt, "first")}
      {secondImageSrc && renderImageCard(secondImageSrc, secondImageAlt, "second")}
    </div>
  );
};

export default Portrait;
