// import { motion, useMotionValue, useReducedMotion } from "framer-motion";
// import { useRef, useState } from "react";

// const StoryButton = () => {
//   const ref = useRef<HTMLButtonElement>(null);
//   const prefersReducedMotion = useReducedMotion();

//   // Hover fill origin
//   const fillX = useMotionValue("-120%");
//   const fillY = useMotionValue("120%");

//   // Click ripple
//   const [ripples, setRipples] = useState<
//     { x: number; y: number; id: number }[]
//   >([]);

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!ref.current || prefersReducedMotion) return;

//     const rect = ref.current.getBoundingClientRect();
//     fillX.set(`${((e.clientX - rect.left) / rect.width) * 100}%`);
//     fillY.set(`${((e.clientY - rect.top) / rect.height) * 100}%`);
//   };

//   const handleMouseLeave = () => {
//     fillX.set("120%");
//     fillY.set("-120%");
//   };

//   const handleClick = (e: React.MouseEvent) => {
//     if (!ref.current || prefersReducedMotion) return;

//     const rect = ref.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const id = Date.now();
//     setRipples((prev) => [...prev, { x, y, id }]);

//     setTimeout(() => {
//       setRipples((prev) => prev.filter((r) => r.id !== id));
//     }, 600);
//   };

//   return (
// <motion.button
//   ref={ref}
//   onMouseMove={handleMouseMove}
//   onMouseLeave={handleMouseLeave}
//   onClick={handleClick}
//   className="
//     group relative flex items-center justify-center overflow-hidden
//     bg-white text-white w-40 h-16 rounded-full text-xl font-antonio
//     cursor-pointer select-none border-indigo-400 border-2 transition-colors duration-300
//   "
// >
//   {/* Hover gradient fill */}
//   {!prefersReducedMotion && (
//     <motion.span
//       className="
//         absolute w-[200%] h-[200%] rounded-full rotate-12
//         bg-gradient-to-r from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
//       "
//       style={{ x: fillX, y: fillY }}
//       transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
//     />
//   )}

//   {/* Click ripple */}
//   {!prefersReducedMotion &&
//     ripples.map((ripple) => (
//       <motion.span
//         key={ripple.id}
//         initial={{ scale: 0, opacity: 0.6 }}
//         animate={{ scale: 4, opacity: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="absolute bg-white/30 rounded-full"
//         style={{
//           width: 25,
//           height: 25,
//           left: ripple.x - 12.5,
//           top: ripple.y - 12.5,
//         }}
//       />
//     ))}

//   {/* Text with delayed hover */}
//   <span className="relative z-10 font-antonio text-indigo-600 transition-colors duration-300 delay-150 group-hover:text-white">
//     My Story
//   </span>
// </motion.button>

//   );
// };

// // export default StoryButton;
// import { motion, useReducedMotion } from "framer-motion";
// import { useRef, useState } from "react";

// const StoryButton = () => {
//   const ref = useRef<HTMLButtonElement>(null);
//   const prefersReducedMotion = useReducedMotion();
//   const [isHovered, setIsHovered] = useState(false);

//   // Click ripple
//   const [ripples, setRipples] = useState<
//     { x: number; y: number; id: number }[]
//   >([]);

//   const handleClick = (e: React.MouseEvent) => {
//     if (!ref.current || prefersReducedMotion) return;

//     const rect = ref.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const id = Date.now();
//     setRipples((prev) => [...prev, { x, y, id }]);

//     setTimeout(() => {
//       setRipples((prev) => prev.filter((r) => r.id !== id));
//     }, 600);
//   };

//   return (
//     <div className="flex items-center  ">
//       <motion.button
//         ref={ref}
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//         onClick={handleClick}
//         className="
//           group relative flex items-center justify-center overflow-hidden
//           bg-white text-white w-40 h-16 rounded-full text-xl
//           cursor-pointer select-none border-indigo-400 border-2 transition-colors duration-300
//         "
//         style={{ fontFamily: 'Antonio, sans-serif' }}
//       >
//         {/* Left-to-right fill gradient */}
//         {!prefersReducedMotion && (
//           <motion.span
//             initial={{ x: "-100%" }}
//             animate={{ x: isHovered ? "0%" : "-100%" }}
//             transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
//             className="
//               absolute inset-0 w-full h-full
//               bg-gradient-to-r from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
//             "
//           />
//         )}

//         {/* Click ripple */}
//         {!prefersReducedMotion &&
//           ripples.map((ripple) => (
//             <motion.span
//               key={ripple.id}
//               initial={{ scale: 0, opacity: 0.6 }}
//               animate={{ scale: 4, opacity: 0 }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//               className="absolute bg-white/30 rounded-full"
//               style={{
//                 width: 25,
//                 height: 25,
//                 left: ripple.x - 12.5,
//                 top: ripple.y - 12.5,
//               }}
//             />
//           ))}

//         {/* Text with hover color change */}
//         <motion.span
//           animate={{ color: isHovered ? "#ffffff" : "#5E67E6" }}
//           transition={{ duration: 0.3, delay: 0.1 }}
//           className="relative z-10 font-bold"
//           style={{ fontFamily: 'Antonio, sans-serif' }}
//         >
//           My Story
//         </motion.span>
//       </motion.button>
//     </div>
//   );
// };

// export default StoryButton;

import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface StoryButtonProps {
  /** Button label text */
  label?: string;
  /** width in pixels or any CSS unit (e.g. 160, "10rem", "100%") */
  width?: number | string;
  /** height in pixels or any CSS unit */
  height?: number | string;
  /** optional click handler */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** enable the ripple effect on click (false to disable) */
  enableRipple?: boolean;
  /** rounded class or fallback (e.g. 'full', 'md', '2xl') - used in Tailwind style string */
  rounded?: string;
  /** extra tailwind classes to merge */
  className?: string;
  /** aria label (defaults to label) */
  ariaLabel?: string;
}

/**
 * Reusable, configurable StoryButton component.
 * - Smooth hover gradient fill
 * - Optional click ripple
 * - Respects prefers-reduced-motion
 * - Works with tailwind utility classes
 */
export default function StoryButton({
  label = "My Story",
  width = 160,
  height = 56,
  onClick,
  enableRipple = true,
  rounded = "full",
  className = "",
  ariaLabel,
}: StoryButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  // cleanup any lingering timeouts when component unmounts
  useEffect(() => {
    return () => {
      // clear ripples by emptying state (timeouts are cleared individually below)
      setRipples([]);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);

    if (!ref.current || prefersReducedMotion || !enableRipple) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.floor(Math.random() * 1000);

    setRipples((p) => [...p, { x, y, id }]);

    // remove ripple after animation duration
    const t = window.setTimeout(() => {
      setRipples((p) => p.filter((r) => r.id !== id));
      window.clearTimeout(t);
    }, 650);
  };

  // numeric px values are converted to strings
  const sizeToCss = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

  // framer-motion variants for hover and idle
const bgMotion = prefersReducedMotion
  ? { x: "-120%", y: "40%", scale: 1 }
  : isHovered
  ? {
      x: "0%",
      y: "0%",
      scale: 1.25,
    }
  : {
      x: "-120%",
      y: "40%",
      scale: 1,
    };


  const labelVariants = {
    idle: { color: "#5E67E6" },
    hover: { color: "#FFFFFF" },
  };

  return (
    <div className={`inline-flex items-center ${className}`}>
      <motion.button
        ref={ref}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        aria-label={ariaLabel ?? label}
        type="button"
        // accessible focus ring via Tailwind
        className={`relative overflow-hidden border-2 border-indigo-400 select-none focus:outline-none focus:ring-2 focus:ring-indigo-300 flex items-center justify-center ${
          rounded === "full" ? "rounded-full" : `rounded-${rounded}`
        }`}
        style={{
          width: sizeToCss(width),
          height: sizeToCss(height),
          background: "transparent",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        {/* Sliding gradient fill */}
      {!prefersReducedMotion && (
  <motion.span
    aria-hidden
    initial={{ x: "-120%", y: "40%", scale: 1 }}
    animate={bgMotion}
    transition={{
      duration: 1.9,
       ease: [0.16, 1, 0.3, 1],
    }}
    className="
      absolute
      rounded-full
      bg-gradient-to-r from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
    "
    style={{
      width: "220%",
      height: "220%",
      left: "-60%",
      top: "-60%",
    }}
  />
)}
        {/* subtle hover lift + shadow */}
        <motion.span
          layout
          animate={isHovered ? { scale: prefersReducedMotion ? 1 : 1.03 } : { scale: 1 }}
        transition={{
  type: "spring",
  stiffness: 170,
  damping: 26,
}}
          className="relative z-10 font-bold text-lg"
          style={{ fontFamily: "Antonio, sans-serif" }}
        >
          {/* label color transitions handled separately so contrast stays good */}
          <motion.span
            variants={labelVariants}
            initial="idle"
            animate={isHovered ? "hover" : "idle"}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {label}
          </motion.span>
        </motion.span>

        {/* Ripples */}
{/* Ripples */}
{!prefersReducedMotion && (
  <motion.span
    aria-hidden
    initial={{ x: "-120%", y: "40%", scale: 1 }}
    animate={bgMotion}
    transition={{
      duration: 1.6,               // ⬅️ slow here
      ease: [0.16, 1, 0.3, 1],
    }}
    className="
      absolute
      rounded-full
      bg-gradient-to-r from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
    "
    style={{
      width: "240%",
      height: "240%",
      left: "-70%",
      top: "-70%",
    }}
  />
)}


      </motion.button>
    </div>
  );
}
