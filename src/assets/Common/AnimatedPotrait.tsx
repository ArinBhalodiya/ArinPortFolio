import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import profileImgFallback from "../images/arin.jpeg";
import backImgFallback from "../images/stack1.jpg";

type AnimatedPotraitProps = {
  sizeClass?: string;
  showLeftIcon?: boolean;
  frontSrc?: string;
  backSrc?: string;
};

const AnimatedPotrait: React.FC<AnimatedPotraitProps> = ({
  sizeClass = "w-72 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[420px]",
  showLeftIcon = true,
  frontSrc,
  backSrc,
}) => {
  const [phase, setPhase] = useState<"wave" | "hi">("wave");

  useEffect(() => {
    if (phase === "hi") {
      const t = setTimeout(() => setPhase("wave"), 3000);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const hiLetters = () => (
    <motion.span className="inline-flex">
      {"Hi!".split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: -6, rotate: -6, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          transition={{ duration: 0.18, delay: i * 0.06 }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </motion.span>
  );

  const front = frontSrc ?? profileImgFallback;
  const back = backSrc ?? backImgFallback;

  return (
    <div
      className={`${sizeClass} relative`}
      aria-hidden
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
          transformOrigin: "center center",
        }}
      >
        {/* FRONT */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={front}
              alt="Front Portrait"
              className="w-full h-full object-cover object-top"
              draggable={false}
            />
          </div>

          {showLeftIcon && (
            <div className="absolute -bottom-4 -left-4 z-20">
              <div className="w-20 h-20 flex items-center justify-center bg-[#5B6CF8] rounded-full shadow-xl">
                {phase === "wave" ? (
                  <motion.div
                    animate={{ rotate: [0, 18, -18, 18, 0] }}
                    transition={{ duration: 1.5, repeat: 1, ease: "easeInOut" }}
                    onAnimationComplete={() => setPhase("hi")}
                    className="flex items-center justify-center w-full h-full"
                  >
                    👋
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white font-semibold text-3xl"
                  >
                    {hiLetters()}
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* BACK */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="w-full h-full rounded-3xl overflow-hidden">
            <img
              src={back}
              alt="Back Portrait"
              className="w-full h-full object-cover object-top"
              draggable={false}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AnimatedPotrait;
