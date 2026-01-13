// // "use client";

// // import React, { useEffect, useRef } from "react";
// // import { motion, useMotionValue, useSpring } from "framer-motion";
// // import theme from "../assets/colors/theme";

// // export default function SmoothCursor() {
// //   const mouseX = useMotionValue(-100);
// //   const mouseY = useMotionValue(-100);

// //   // main cursor spring (fast)
// //   const cursorX = useSpring(mouseX, { stiffness: 300, damping: 50 });
// //   const cursorY = useSpring(mouseY, { stiffness: 300, damping: 50 });

// //   // trailing cursor spring (slow)
// //   // const trailX = useSpring(mouseX, { stiffness: 120, damping: 25 });
// //   // const trailY = useSpring(mouseY, { stiffness: 120, damping: 25 });

// //   const trailScale = useSpring(1, { stiffness: 300, damping: 30 });

// //   useEffect(() => {
// //     const move = (e: MouseEvent) => {
// //       mouseX.set(e.clientX);
// //       mouseY.set(e.clientY);
// //     };

// //     window.addEventListener("mousemove", move);
// //     return () => window.removeEventListener("mousemove", move);
// //   }, [mouseX, mouseY]);

// //   // Optional: grow cursor on interactive hover
// //   useEffect(() => {
// //     const addHoverEvents = () => {
// //       document.querySelectorAll("a, button, input, textarea").forEach((el) => {
// //         el.addEventListener("mouseenter", () => {
// //           trailScale.set(1.3);
// //         });
// //         el.addEventListener("mouseleave", () => {
// //           trailScale.set(1);
// //         });
// //       });
// //     };
// //     addHoverEvents();
// //   }, [trailScale]);

// //   return (
// //     <>
// //       {/* MAIN DOT */}
// //       <motion.div
// //         className="fixed top-4 left-5 w-4 h-4 rounded-full  pointer-events-none z-[9999]"
// //         style={{
// //           translateX: cursorX,
// //           translateY: cursorY,
// //           backgroundColor: theme.PRIMARY_COLOR,
// //         }}
// //       />

// //       {/* SMOOTH TRAIL */}
// //       {/* <motion.div
// //         className="fixed top-0 left-0 w-6 h-6 rounded-full border border-gray-800 pointer-events-none z-[9998]"
// //         style={{
// //           translateX: trailX,
// //           translateY: trailY,
// //           scale: trailScale,
// //         }}
// //       /> */}
// //     </>
// //   );
// // }

// "use client";

// import React, { useEffect } from "react";
// import { motion, useMotionValue, useSpring } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import theme from "../assets/colors/theme";
// const SmoothCursor:React.FC = () => {
//   // Raw mouse position
//   const cursorX = useMotionValue(-100);
//   const cursorY = useMotionValue(-100);

//   // Small dot (default cursor) — fast & snappy
//   const dotX = useSpring(cursorX, { stiffness: 600, damping: 60 });
//   const dotY = useSpring(cursorY, { stiffness: 600, damping: 60 });
//   const dotOpacity = useSpring(1, { stiffness: 500, damping: 40 });

//   // Large follower circle — smooth and elegant
//   const followerX = useSpring(cursorX, { stiffness: 180, damping: 32 });
//   const followerY = useSpring(cursorY, { stiffness: 180, damping: 32 });
//   const followerScale = useSpring(0, { stiffness: 400, damping: 35 });
//   const followerOpacity = useSpring(0, { stiffness: 500, damping: 40 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       cursorX.set(e.clientX);
//       cursorY.set(e.clientY);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, [cursorX, cursorY]);

//   // Detect hover on project cards
//   useEffect(() => {
//     const cards = document.querySelectorAll(".scroll-stack-card");

//     const handleMouseEnter = () => {
//       dotOpacity.set(0);           // Hide small dot
//       followerScale.set(1);        // Show big circle
//       followerOpacity.set(0.95);   // Fade in smoothly
//     };

//     const handleMouseLeave = () => {
//       dotOpacity.set(1);           // Show small dot again
//       followerScale.set(0);        // Hide big circle
//       followerOpacity.set(0);
//     };

//     cards.forEach((card) => {
//       card.addEventListener("mouseenter", handleMouseEnter);
//       card.addEventListener("mouseleave", handleMouseLeave);
//     });

//     return () => {
//       cards.forEach((card) => {
//         card.removeEventListener("mouseenter", handleMouseEnter);
//         card.removeEventListener("mouseleave", handleMouseLeave);
//       });
//     };
//   }, [dotOpacity, followerScale, followerOpacity]);

//   return (
//     <>
//       {/* Small primary dot – default cursor */}
//       <motion.div
//         className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 rounded-full"
//         style={{
//           x: dotX,
//           y: dotY,
//           translateX: "-50%",
//           translateY: "-50%",
//           backgroundColor: theme.PRIMARY_COLOR || "#5E67E6",
//           opacity: dotOpacity,
//         }}
//       />

//       {/* Large follower circle with tilted arrow – appears on card hover */}
//       <motion.div
//         className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full bg-[#5E67E6] backdrop-blur-lg shadow-2xl"
//         style={{
//           x: followerX,
//           y: followerY,
//           translateX: "-50%",
//           translateY: "-50%",
//           width: "60px",
//           height: "60px",
//           scale: followerScale,
//           opacity: followerOpacity,
//         }}
//         // Responsive size
//         animate={{
//           width: ["60px", "80px"],
//           height: ["60px", "80px"],
//         }}
//         transition={{ duration: 0.4, ease: "easeOut" }}
//         // className="md:w-20 md:h-20 w-14 h-14" // Tailwind responsive fallback
//       >
//         <motion.div
//           initial={{ rotate: -40 }}
//           animate={{ rotate: -30 }}
//           transition={{ duration: 0.5, ease: "backOut" }}
//         >
//           <ArrowRight
//             className="text-white drop-shadow-md"
//             size={28}
//             strokeWidth={2.5}
//           />
//         </motion.div>
//       </motion.div>
//     </>
//   );
// }
// export default SmoothCursor;
"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import theme from "../assets/colors/theme";

const SmoothCursor: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Small dot — default cursor
  const dotX = useSpring(cursorX, { stiffness: 600, damping: 60 });
  const dotY = useSpring(cursorY, { stiffness: 600, damping: 60 });
  const dotOpacity = useSpring(1, { stiffness: 500, damping: 40 });

  // Large follower circle with arrow
  const followerX = useSpring(cursorX, { stiffness: 180, damping: 32 });
  const followerY = useSpring(cursorY, { stiffness: 180, damping: 32 });
  const followerScale = useSpring(0, { stiffness: 400, damping: 35 });
  const followerOpacity = useSpring(0, { stiffness: 500, damping: 40 });

  const attachedCards = useRef<Set<Element>>(new Set());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  // Dynamically attach hover listeners to .project-card elements (even if added later)
  useEffect(() => {
    const handleMouseEnter = () => {
      dotOpacity.set(0);
      followerScale.set(1);
      followerOpacity.set(0.95);
    };

    const handleMouseLeave = () => {
      dotOpacity.set(1);
      followerScale.set(0);
      followerOpacity.set(0);
    };

    const attachListeners = (element: Element) => {
      if (attachedCards.current.has(element)) return;
      element.addEventListener("mouseenter", handleMouseEnter);
      element.addEventListener("mouseleave", handleMouseLeave);
      attachedCards.current.add(element);
    };

    const detachListeners = (element: Element) => {
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      attachedCards.current.delete(element);
    };

    // Initial scan
    document.querySelectorAll(".project-card").forEach(attachListeners);

    // Watch for new cards being added (critical for ScrollStack)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.classList?.contains("project-card")) {
              attachListeners(node);
            }
            // Also check children
            node.querySelectorAll?.(".project-card").forEach(attachListeners);
          }
        });

        mutation.removedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.classList?.contains("project-card")) {
              detachListeners(node);
            }
            node.querySelectorAll?.(".project-card").forEach(detachListeners);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      attachedCards.current.forEach(detachListeners);
    };
  }, [dotOpacity, followerScale, followerOpacity]);

  return (
    <>
      {/* Small default dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: theme.PRIMARY_COLOR || "#5E67E6",
          opacity: dotOpacity,
        }}
      />

      {/* Large follower circle with arrow */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full bg-[#5E67E6] backdrop-blur-lg shadow-2xl md:w-20 md:h-20 w-14 h-14"
        style={{
          x: followerX,
          y: followerY,
          translateX: "-50%",
          translateY: "-50%",
          scale: followerScale,
          opacity: followerOpacity,
        }}
      >
        <motion.div
          initial={{ rotate: -40 }}
          animate={{ rotate: -30 }}
          transition={{ duration: 0.5, ease: "backOut" }}
        >
          <ArrowRight className="text-white drop-shadow-md" size={28} strokeWidth={2.5} />
        </motion.div>
      </motion.div>
    </>
  );
};

export default SmoothCursor;