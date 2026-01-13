import React, { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";

type WaveHiProps = {
  size?: number; // circle size
  handSize?: number; // hand icon size
  bgColor?: string;
  handColor?: string;
  hiColor?: string;
};

const WAVE_DURATION = 1500; // ms — duration of one wave cycle
const HI_DURATION = 3000; // ms — how long "Hi!" stays visible

const letterVariant: Variants = {
  hidden: { opacity: 0, y: -6, rotate: -6, scale: 0.95 },
  visible: { opacity: 1, y: 0, rotate: 0, scale: 1, transition: { duration: 0.18 } },
};

const hiContainer: Variants = {
  hidden: { transition: { staggerChildren: 0.02, when: "beforeChildren" } },
  visible: { transition: { staggerChildren: 0.04, when: "beforeChildren" } },
};

const WaveHi: React.FC<WaveHiProps> = ({
  size = 84,
  handSize = 44,
  bgColor = "#5B6CF8",
  handColor = "white",
  hiColor = "white",
}) => {
  const [phase, setPhase] = useState<"wave" | "hi">("wave");

  useEffect(() => {
    if (phase === "hi") {
      const t = window.setTimeout(() => setPhase("wave"), HI_DURATION);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const renderHiLetters = () => {
    const text = "Hi!";
    return (
      <motion.span
        variants={hiContainer}
        initial="hidden"
        animate="visible"
        className="inline-flex"
      >
        {Array.from(text).map((ch, i) => (
          <motion.span key={i} variants={letterVariant} className="inline-block">
            {ch}
          </motion.span>
        ))}
      </motion.span>
    );
  };

  return (
    <div
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full shadow-xl"
      // bgColor applied inline
    >
      <div
        style={{ width: size, height: size, backgroundColor: bgColor }}
        className="flex items-center justify-center rounded-full"
      >
        {phase === "wave" ? (
          <motion.div
            key="hand"
            animate={{ rotate: [0, 18, -18, 18, 0] }}
            transition={{ duration: WAVE_DURATION / 1000, repeat: 1, ease: "easeInOut" }}
            onAnimationComplete={() => setPhase("hi")}
            className="flex items-center justify-center"
            style={{ width: size * 0.7, height: size * 0.7 }}
            aria-hidden="true"
          >
            <ion-icon name="hand-left-outline" style={{ fontSize: handSize, color: handColor }} />
          </motion.div>
        ) : (
          <motion.div
            key="hi"
            initial="hidden"
            animate="visible"
            variants={hiContainer}
            className="flex items-center justify-center"
            style={{ width: size * 0.7, height: size * 0.7 }}
            aria-hidden="true"
          >
            <div className="font-semibold text-3xl" style={{ color: hiColor }}>
              {renderHiLetters()}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WaveHi;
