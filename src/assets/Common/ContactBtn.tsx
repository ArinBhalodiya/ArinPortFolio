// import {
//   motion,
//   useMotionValue,
//   useReducedMotion,
// } from "framer-motion";
// import { useRef, useState } from "react";

// const ContactButton = () => {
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
//     <motion.button
//       ref={ref}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       onClick={handleClick}
//       className="
//         relative flex items-center justify-center
//         overflow-hidden
//         bg-black text-white
//         px-4 md:px-6 py-2
//         rounded-full
//         text-xs md:text-sm
//         font-medium
//         cursor-pointer
//         select-none
//       "
//     >
//       {/* Hover gradient fill */}
//       {!prefersReducedMotion && (
//         <motion.span
//           className="
//             absolute
//             w-[200%] h-[200%]
//             rounded-full
//             rotate-12
//             bg-gradient-to-r
//           from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
//           "
//           style={{ x: fillX, y: fillY }}
//           transition={{
//             duration: 0.45,
//             ease: [0.4, 0, 0.2, 1],
//           }}
//         />
//       )}

//       {/* Click ripple */}
//       {!prefersReducedMotion &&
//         ripples.map((ripple) => (
//           <motion.span
//             key={ripple.id}
//             initial={{ scale: 0, opacity: 0.6 }}
//             animate={{ scale: 4, opacity: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             className="absolute bg-white/30 rounded-full"
//             style={{
//               width: 20,
//               height: 20,
//               left: ripple.x - 10,
//               top: ripple.y - 10,
//             }}
//           />
//         ))}

//       {/* Text */}
//       <span className="relative z-10 pointer-events-none">
//         Contact
//       </span>
//     </motion.button>
//   );
// };

// export default ContactButton;


import React, { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

interface ContactBtnProps {
  contactRef?: React.RefObject<HTMLDivElement>;
}

const ContactButton: React.FC<ContactBtnProps> = ({ contactRef }) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const fillX = useMotionValue("-120%");
  const fillY = useMotionValue("120%");
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>(
    []
  );

  const navigate = useNavigate();
  const location = useLocation();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || prefersReducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    fillX.set(`${((e.clientX - rect.left) / rect.width) * 100}%`);
    fillY.set(`${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    fillX.set("120%");
    fillY.set("-120%");
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!ref.current || prefersReducedMotion) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    // If contact is on current page and ref exists -> scroll
    if (contactRef?.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    // Otherwise navigate to home first, then scroll after a short delay.
    // (The delay gives React Router time to mount the contact node.)
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        contactRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    } else {
      // we are at "/", but maybe ref not ready yet -> attempt after tiny delay
      setTimeout(() => {
        contactRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="
        relative flex items-center justify-center
        overflow-hidden
        bg-black text-white
        px-4 md:px-6 py-2
        rounded-full
        text-xs md:text-sm
        font-medium
        cursor-pointer
        select-none
      "
    >
      {!prefersReducedMotion && (
        <motion.span
          className="
            absolute
            w-[200%] h-[200%]
            rounded-full
            rotate-12
            bg-gradient-to-r
            from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
          "
          style={{ x: fillX, y: fillY } as any}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        />
      )}

      {!prefersReducedMotion &&
        ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute bg-white/30 rounded-full"
            style={{
              width: 20,
              height: 20,
              left: r.x - 10,
              top: r.y - 10,
            }}
          />
        ))}

      <span className="relative z-10 pointer-events-none">Contact</span>
    </motion.button>
  );
};

export default ContactButton;
