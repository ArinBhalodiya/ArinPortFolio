import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import profileImg from "../images/arin.jpeg";
const AnimatedStorySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

// PHASE 1: visible early, fades out
const phase1Opacity = useTransform(
  scrollYProgress,
  [0.0, 0.25, 0.33],
  [1, 1, 0]
);

// PHASE 2: fades in, holds, fades out
const phase2Opacity = useTransform(
  scrollYProgress,
  [0.3, 0.45, 0.6, 0.7],
  [0, 1, 1, 0]
);

// PHASE 3: fades in and stays
const phase3Opacity = useTransform(
  scrollYProgress,
  [0.65, 0.8],
  [0, 1]
);
// PHASE 1 — IMAGE MOTION
const imageX = useTransform(
  scrollYProgress,
  [0.0, 0.3],
  [120, 0]
);

const imageRotate = useTransform(
  scrollYProgress,
  [0.0, 0.3],
  [18, 0]
);

const imageScale = useTransform(
  scrollYProgress,
  [0.0, 0.3],
  [0.95, 1]
);


  return (
    <>
      {/* PINNED SCROLL STORY */}
      <section
        ref={containerRef}
        className="relative h-[360vh] bg-black text-white"
      >
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* PHASE 1 */}
            <motion.div
  style={{
    opacity: phase1Opacity,
    x: imageX,
    rotateY: imageRotate,
    scale: imageScale,
  }}
  className="absolute right-16 w-[320px] h-[420px] perspective-[1200px]"
>
  <img
    src={profileImg}
    alt="Portrait"
    className="w-full h-full object-cover rounded-xl shadow-2xl"
  />
</motion.div>

            {/* PHASE 2 */}
            <motion.div
              style={{ opacity: phase2Opacity }}
              className="absolute text-4xl font-bold"
            >
              PHASE 2 — Client / Book
            </motion.div>

            {/* PHASE 3 */}
            <motion.div
              style={{ opacity: phase3Opacity }}
              className="absolute text-4xl font-bold"
            >
              PHASE 3 — About / Flip
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AnimatedStorySection;
