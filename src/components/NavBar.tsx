
// // import React, { useState } from "react";
// // import { motion } from "framer-motion";
// // import arin from "../assets/images/arin.jpeg";
// // import ContactButton from "../assets/Common/ContactBtn";
// // import { useNavigate } from "react-router-dom";

// // export const Navbar: React.FC = () => {
// //   const navLinks = ["Home", "About", "Projects", "Blogs"];
// //   const [hovered, setHovered] = useState<string | null>(null);
// //   const [active, setActive] = useState("Home");
// // const navigate = useNavigate();

// //   return (
// // <header className="fixed top-0 left-0 w-full flex justify-center px-3 py-6 z-50">
// //       <div className="
// //         flex items-center gap-2
// //         bg-white/90 backdrop-blur-md
// //         border border-gray-200/60
// //         rounded-full
// //         px-2 py-1.5
// //         shadow-lg ring-1 ring-black/5
// //         max-w-full
// //       ">
// //         {/* Avatar */}
// //         <img
// //           src={arin}
// //           alt="Avatar"
// //           className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border shrink-0"
// //         />

// //         {/* Nav links */}
// //         <div className="relative flex items-center gap-1 px-1">
// //           {navLinks.map((name) => {
// //             const isActive = active === name;
// //             const isHovered = hovered === name;

// //             // FINAL animation state
// //             const animateUp = isHovered || isActive;

// //             return (
// //               <button
// //                 key={name}
// //                 onMouseEnter={() => setHovered(name)}
// //                 onMouseLeave={() => setHovered(null)}
// //               onClick={() => {
// //   setActive(name);

// //   if (name === "Home") navigate("/");
// // if (name === "About") navigate("/about");
// // if (name === "Projects") navigate("/project");
// // }}

// //                 className="
// //                   relative px-3 md:px-4 py-2
// //                   text-xs sm:text-sm md:text-[15px]
// //                   font-medium
// //                   focus:outline-none
// //                   select-none
// //                 "
// //               >
// //                 {/* Flip text */}
// //                 <span className="relative block h-[18px] md:h-[20px] overflow-hidden">
// //                   <motion.span
// //                     animate={{ y: animateUp ? "-100%" : "0%" }}
// //                     transition={{
// //                       type: "spring",
// //                       stiffness: 260,
// //                       damping: 22,
// //                     }}
// //                     className="block text-gray-500"
// //                   >
// //                     {name}
// //                   </motion.span>

// //                   <motion.span
// //                     animate={{ y: animateUp ? "-100%" : "0%" }}
// //                     transition={{
// //                       type: "spring",
// //                       stiffness: 260,
// //                       damping: 22,
// //                     }}
// //                     className="block text-black"
// //                   >
// //                     {name}
// //                   </motion.span>
// //                 </span>
// //               </button>
// //             );
// //           })}
// //         </div>

// //         {/* Contact button */}
// //         <ContactButton />
// //       </div>
// //     </header>
// //   );
// // };
// // // import React, { useState } from "react";
// // // import { motion } from "framer-motion";
// // // import arin from "../assets/images/arin.jpeg";
// // // import ContactButton from "../assets/Common/ContactBtn";

// // // export const Navbar: React.FC = () => {
// // //   const navLinks = ["Home", "About", "Projects", "Blogs"];
// // //   const [hovered, setHovered] = useState<string | null>(null);
// // //   const [active, setActive] = useState("Home");

// // //   return (
// // //     <div className="flex justify-center w-full px-3">
// // //       <div className="
// // //         flex items-center gap-2
// // //         bg-white/90 backdrop-blur-md
// // //         border border-gray-200/60
// // //         rounded-full
// // //         px-2 py-1.5
// // //         shadow-lg ring-1 ring-black/5
// // //         max-w-full
// // //       ">
// // //         {/* Avatar */}
// // //         <img
// // //           src={arin}
// // //           alt="Avatar"
// // //           className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border shrink-0"
// // //         />

// // //         {/* Nav links */}
// // //         <div className="relative flex items-center gap-1 px-1">
// // //           {navLinks.map((name) => {
// // //             const isActive = active === name;
// // //             const isHovered = hovered === name;

// // //             // FINAL animation state
// // //             const animateUp = isHovered || isActive;

// // //             return (
// // //               <button
// // //                 key={name}
// // //                 onMouseEnter={() => setHovered(name)}
// // //                 onMouseLeave={() => setHovered(null)}
// // //                 onClick={() => setActive(name)}
// // //                 className="
// // //                   relative px-3 md:px-4 py-2
// // //                   text-xs sm:text-sm md:text-[15px]
// // //                   font-medium
// // //                   focus:outline-none
// // //                   select-none
// // //                 "
// // //               >
// // //                 {/* Flip text */}
// // //                 <span className="relative block h-[18px] md:h-[20px] overflow-hidden">
// // //                   <motion.span
// // //                     animate={{ y: animateUp ? "-100%" : "0%" }}
// // //                     transition={{
// // //                       type: "spring",
// // //                       stiffness: 260,
// // //                       damping: 22,
// // //                     }}
// // //                     className="block text-gray-500"
// // //                   >
// // //                     {name}
// // //                   </motion.span>

// // //                   <motion.span
// // //                     animate={{ y: animateUp ? "-100%" : "0%" }}
// // //                     transition={{
// // //                       type: "spring",
// // //                       stiffness: 260,
// // //                       damping: 22,
// // //                     }}
// // //                     className="block text-black"
// // //                   >
// // //                     {name}
// // //                   </motion.span>
// // //                 </span>
// // //               </button>
// // //             );
// // //           })}
// // //         </div>

// // //         {/* Contact button */}
// // //         <ContactButton />
// // //       </div>
// // //     </div>
// // //   );
// // // };
// // // import React, { useState, useEffect, useRef } from "react";
// // // import { motion } from "framer-motion";
// // // import arin from "../assets/images/arin.jpeg";
// // // import ContactButton from "../assets/Common/ContactBtn";
// // // import theme from "../assets/colors/theme";

// // // export const Navbar: React.FC = () => {
// // //   const navLinks = ["Home", "About", "Projects", "Blogs"];

// // //   const [hovered, setHovered] = useState<string | null>(null);

// // //   // compact = Available for Work mode
// // //   const [compact, setCompact] = useState(false);

// // //   const lastScrollY = useRef(0);

// // //   useEffect(() => {
// // //     const handleScroll = () => {
// // //       const currentY = window.scrollY;

// // //       if (currentY > lastScrollY.current + 5) setCompact(true);
// // //       if (currentY < lastScrollY.current - 5) setCompact(false);

// // //       lastScrollY.current = currentY;
// // //     };

// // //     window.addEventListener("scroll", handleScroll);
// // //     return () => window.removeEventListener("scroll", handleScroll);
// // //   }, []);

// // //   // blinking dot animation
// // //   useEffect(() => {
// // //     const style = document.createElement("style");
// // //     style.innerHTML = `
// // //       @keyframes blinkDot {
// // //         0%,100%{opacity:1}
// // //         50%{opacity:0}
// // //       }
// // //     `;
// // //     document.head.appendChild(style);
// // //     return () => document.head.removeChild(style);
// // //   }, []);

// // //   return (
// // //     <header className="w-full flex justify-center px-3 py-6 fixed top-0 left-0 z-50 pointer-events-none">
// // //       <div className="pointer-events-auto flex items-center gap-2 bg-white/90 backdrop-blur-md border border-gray-200/60 rounded-full px-2 py-1.5 shadow-lg ring-1 ring-black/5">

// // //         <img
// // //           src={arin}
// // //           alt="Avatar"
// // //           className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border"
// // //         />

// // //         {/* MODE 1 — Available for Work */}
// // //         {compact ? (
// // //           <div className="flex items-center gap-2 px-2">
// // //             <span
// // //               className="text-sm font-medium"
// // //               style={{ color: theme.SECONDARY_COLOR }}
// // //             >
// // //               Available for work
// // //             </span>
// // //             <span
// // //               className="w-2.5 h-2.5 rounded-full bg-green-500"
// // //               style={{ animation: "blinkDot 1s infinite" }}
// // //             />
// // //           </div>
// // //         ) : (
// // //           <>
// // //             {/* MODE 2 — Full Navbar */}
// // //             <div className="relative flex items-center gap-1 px-1">
// // //               {navLinks.map((name) => {
// // //                 const isHovered = hovered === name;
// // //                 const animateUp = isHovered;

// // //                 return (
// // //                   <button
// // //                     key={name}
// // //                     onMouseEnter={() => setHovered(name)}
// // //                     onMouseLeave={() => setHovered(null)}
// // //                     className="relative px-3 md:px-4 py-2 text-sm font-medium"
// // //                   >
// // //                     <span className="relative block h-[20px] overflow-hidden">
// // //                       <motion.span
// // //                         animate={{ y: animateUp ? "-100%" : "0%" }}
// // //                         transition={{ type: "spring", stiffness: 260, damping: 22 }}
// // //                         className="block text-gray-500"
// // //                       >
// // //                         {name}
// // //                       </motion.span>

// // //                       <motion.span
// // //                         animate={{ y: animateUp ? "-100%" : "0%" }}
// // //                         transition={{ type: "spring", stiffness: 260, damping: 22 }}
// // //                         className="block"
// // //                         style={{ color: theme.PRIMARY_COLOR }}
// // //                       >
// // //                         {name}
// // //                       </motion.span>
// // //                     </span>
// // //                   </button>
// // //                 );
// // //               })}
// // //             </div>

// // //             <ContactButton />
// // //           </>
// // //         )}
// // //       </div>
// // //     </header>
// // //   );
// // // };

// // import React, { useState, useEffect, useRef } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import arin from "../assets/images/arin.jpeg";
// // import ContactButton from "../assets/Common/ContactBtn";
// // import theme from "../assets/colors/theme";

// // export const Navbar: React.FC = () => {
// //   const navLinks = ["Home", "About", "Projects", "Blogs"];

// //   const [hovered, setHovered] = useState<string | null>(null);
// //   const [compact, setCompact] = useState(false);

// //   const lastScrollY = useRef(0);

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       const y = window.scrollY;

// //       if (y > lastScrollY.current + 5) setCompact(true);   // scroll down
// //       if (y < lastScrollY.current - 5) setCompact(false);  // scroll up

// //       lastScrollY.current = y;
// //     };

// //     window.addEventListener("scroll", handleScroll);
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   return (
// //     <header className="w-full flex justify-center px-3 py-6 fixed top-0 left-0 z-50 pointer-events-none">
// //       <motion.div
// //         layout
// //         transition={{ duration: 0.45, ease: "easeInOut" }}
// //         className="
// //           pointer-events-auto flex items-center gap-2
// //           bg-white/90 backdrop-blur-md border border-gray-200/60
// //           rounded-full px-3 py-1.5 shadow-lg ring-1 ring-black/5
// //         "
// //       >
// //         <img
// //           src={arin}
// //           alt="Avatar"
// //           className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border"
// //         />

// //         <AnimatePresence mode="wait">
// //           {/* ───── AVAILABLE FOR WORK (CENTER-OUT REVEAL) ───── */}
// //           {compact ? (
// //             <motion.div
// //               key="compact"
// //               className="px-2"
// //               initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
// //               animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
// //               exit={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
// //               transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
// //               style={{ overflow: "hidden" }}   // important for reveal
// //             >
// //               <span
// //                 className="text-sm font-medium"
// //                 style={{ color: theme.SECONDARY_COLOR, whiteSpace: "nowrap" }}
// //               >
// //                 Available for work
// //               </span>
// //             </motion.div>
// //           ) : (
// //             /* ───── FULL NAV MODE ───── */
// //             <motion.div
// //               key="full"
// //               layout
// //               initial={{ opacity: 0, scale: 0.96 }}
// //               animate={{ opacity: 1, scale: 1 }}
// //               exit={{ opacity: 0, scale: 0.96 }}
// //               transition={{ duration: 0.35, ease: "easeInOut" }}
// //               className="relative flex items-center gap-1 px-1"
// //             >
// //               {navLinks.map((name) => {
// //                 const isHovered = hovered === name;

// //                 return (
// //                   <button
// //                     key={name}
// //                     onMouseEnter={() => setHovered(name)}
// //                     onMouseLeave={() => setHovered(null)}
// //                     className="relative px-3 md:px-4 py-2 text-sm font-medium"
// //                   >
// //                     <span className="relative block h-[20px] overflow-hidden">
// //                       <motion.span
// //                         animate={{ y: isHovered ? "-100%" : "0%" }}
// //                         transition={{ duration: 0.28, ease: [0.4, 0.0, 0.2, 1] }}
// //                         className="block text-gray-500"
// //                       >
// //                         {name}
// //                       </motion.span>

// //                       <motion.span
// //                         animate={{ y: isHovered ? "-100%" : "0%" }}
// //                         transition={{ duration: 0.28, ease: [0.4, 0.0, 0.2, 1] }}
// //                         className="block"
// //                         style={{ color: theme.PRIMARY_COLOR }}
// //                       >
// //                         {name}
// //                       </motion.span>
// //                     </span>
// //                   </button>
// //                 );
// //               })}

// //               <ContactButton />
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </motion.div>
// //     </header>
// //   );
// // };

// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import arin from "../assets/images/arin.jpeg";
// import ContactButton from "../assets/Common/ContactBtn";
// import theme from "../assets/colors/theme";
// import { useNavigate } from "react-router-dom";

// export const Navbar: React.FC = () => {
//   const navLinks = ["Home", "About", "Projects", "Blogs"];
// const navigate = useNavigate();
//   const [hovered, setHovered] = useState<string | null>(null);
//   const [compact, setCompact] = useState(false);

//   const lastScrollY = useRef(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const y = window.scrollY;

//       if (y > lastScrollY.current + 5) setCompact(true);
//       if (y < lastScrollY.current - 5) setCompact(false);

//       lastScrollY.current = y;
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className="w-full flex justify-center px-3 py-6 fixed top-0 left-0 z-50 pointer-events-none">
//       <motion.div
//         layout
//         transition={{ duration: 0.45, ease: "easeInOut" }}
//         className="
//           pointer-events-auto flex items-center gap-2
//           bg-white/90 backdrop-blur-md border border-gray-200/60
//           rounded-full px-2 py-1.5  ring-1 ring-black/5
//         "
//       >
//         <img
//           src={arin}
//           alt="Avatar"
//           className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border"
//         />

//         <AnimatePresence mode="wait">
//           {/* ─── COMPACT: AVAILABLE FOR WORK ─── */}
//           {compact ? (
//             <>
//               <motion.div
//                 key="compact"
//                 layout
//                 className="flex items-center gap-2 px-3 min-w-[140px]"
//                 // initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
//                 animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
//                 // exit={{ clipPath: "inset(0 50% 0 50%)", opacity: 0.6 }}
//                 transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
//                 style={{ overflow: "hidden", whiteSpace: "nowrap" }}
//               >
//                 {/* Smooth dual green pulse dot */}

//                 <span
//                   className="text-sm font-medium tracking-tight"
//                   style={{ color: theme.SECONDARY_COLOR }}
//                 >
//                   Available for work
//                 </span>
//               </motion.div>
//               <span className="relative flex items-center justify-center mx-1 w-5 h-5">
//                 {/* outer ripple — appears only when blinking */}
//                 <motion.span
//                   animate={{
//                     scale: [1, 1.9],
//                     opacity: [0.6, 0],
//                   }}
//                   transition={{
//                     duration: 0.9, // blink duration
//                     repeat: Infinity,
//                     repeatDelay: 3, // wait 3s before next blink
//                     ease: "easeInOut",
//                   }}
//                   className="absolute rounded-full"
//                   style={{
//                     width: "16px", // slightly larger
//                     height: "16px",
//                     backgroundColor: "rgba(34, 197, 94, 0.35)",
//                     boxShadow: "0 0 10px 5px rgba(34, 197, 94, 0.22)",
//                   }}
//                 />

//                 {/* inner dot — slightly bigger & blinks once */}
//                 <motion.span
//                   animate={{ opacity: [1, 0.2, 1], scale: [1, 1.12, 1] }}
//                   transition={{
//                     duration: 0.9,
//                     repeat: Infinity,
//                     repeatDelay: 1, // synced with ripple
//                     ease: "easeInOut",
//                   }}
//                   className="w-2 h-2 rounded-full" // slightly larger size
//                   style={{ backgroundColor: "#22c55e" }}
//                 />
//               </span>
//             </>
//           ) : (
//             /* ─── FULL NAVBAR MODE ─── */
//             <motion.div
//               key="full"
//               layout
             
//               className="relative flex items-center gap-1 px-1 "
//             >
//               {navLinks.map((name) => {
//                 const isHovered = hovered === name;
//                 return (
//                   <button
//                     key={name}
//                     onMouseEnter={() => setHovered(name)}
//                     onMouseLeave={() => setHovered(null)}
//                   onClick={()=>{
//                     if (name === "Home") navigate("/");
// if (name === "About") navigate("/about");
// if (name === "Projects") navigate("/project");
//                   }}
//                     className="relative px-3 md:px-4 py-2 text-sm font-medium"
//                   >
//                     <span className="relative block h-[20px] overflow-hidden">
//                       <motion.span
//                         animate={{ y: isHovered ? "-100%" : "0%" }}
//                         transition={{
//                           duration: 0.26,
//                           ease: [0.4, 0.0, 0.2, 1],
//                         }}
//                         className="block text-gray-500"
//                       >
//                         {name}
//                       </motion.span>

//                       <motion.span
//                         animate={{ y: isHovered ? "-100%" : "0%" }}
//                         transition={{
//                           duration: 0.26,
//                           ease: [0.4, 0.0, 0.2, 1],
//                         }}
//                         className="block"
//                         style={{ color: theme.PRIMARY_COLOR }}
//                       >
//                         {name}
//                       </motion.span>
//                     </span>
//                   </button>
//                 );
//               })}

//               <ContactButton />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </header>
//   );
// };


import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import arin from "../assets/images/arin.jpeg";
import theme from "../assets/colors/theme";
import { useNavigate } from "react-router-dom";
import ContactButton from "../assets/Common/ContactBtn";

interface NavbarProps {
  contactRef?: React.RefObject<HTMLDivElement>;
}

export const Navbar: React.FC<NavbarProps> = ({ contactRef }) => {
  const navLinks = ["Home", "About", "Projects", "Blogs"];
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > lastScrollY.current + 5) setCompact(true);
      if (y < lastScrollY.current - 5) setCompact(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (name: string) => {
    if (name === "Home") navigate("/");
    if (name === "About") navigate("/about");
    if (name === "Projects") navigate("/project");
    if (name === "Blogs") navigate("/blogs");
  };

  return (
    <header className="w-full flex justify-center px-3 py-6 fixed top-0 left-0 z-50 pointer-events-none">
      <motion.div
        layout
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="
          pointer-events-auto flex items-center gap-2
          bg-white/90 backdrop-blur-md border border-gray-200/60
          rounded-full px-2 py-1.5 ring-1 ring-black/5
        "
      >
        <img
          src={arin}
          alt="Avatar"
          className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border"
        />

        <AnimatePresence mode="wait">
          {compact ? (
            <>
              <motion.div
                key="compact"
                layout
                className="flex items-center gap-2 px-3 min-w-[140px]"
                animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ overflow: "hidden", whiteSpace: "nowrap" }}
              >
                <span
                  className="text-sm font-medium tracking-tight"
                  style={{ color: theme.SECONDARY_COLOR }}
                >
                  Available for work
                </span>
              </motion.div>

              <span className="relative flex items-center justify-center mx-1 w-5 h-5">
                <motion.span
                  animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute rounded-full"
                  style={{
                    width: "16px",
                    height: "16px",
                    backgroundColor: "rgba(34, 197, 94, 0.35)",
                    boxShadow: "0 0 10px 5px rgba(34, 197, 94, 0.22)",
                  }}
                />
                <motion.span
                  animate={{ opacity: [1, 0.2, 1], scale: [1, 1.12, 1] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: "easeInOut",
                  }}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#22c55e" }}
                />
              </span>
            </>
          ) : (
            <motion.div key="full" layout className="relative flex items-center gap-1 px-1 ">
              {navLinks.map((name) => {
                const isHovered = hovered === name;
                return (
                  <button
                    key={name}
                    onMouseEnter={() => setHovered(name)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleNavClick(name)}
                    className="relative px-3 md:px-4 py-2 text-sm font-medium"
                  >
                    <span className="relative block h-[20px] overflow-hidden">
                      <motion.span
                        animate={{ y: isHovered ? "-100%" : "0%" }}
                        transition={{ duration: 0.26, ease: [0.4, 0.0, 0.2, 1] }}
                        className="block text-gray-500"
                      >
                        {name}
                      </motion.span>

                      <motion.span
                        animate={{ y: isHovered ? "-100%" : "0%" }}
                        transition={{ duration: 0.26, ease: [0.4, 0.0, 0.2, 1] }}
                        className="block"
                        style={{ color: theme.PRIMARY_COLOR }}
                      >
                        {name}
                      </motion.span>
                    </span>
                  </button>
                );
              })}

              {/* pass the contactRef down so the button can scroll to the contact section */}
              <ContactButton contactRef={contactRef} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default Navbar;
