// import React from "react";

// // Replace with your actual images
// import processImage1 from "../assets/images/stack1.jpg"; // Row 1 middle
// import processImage2 from "../assets/images/stack2.jpg"; // Row 2 left
// import processImage3 from "../assets/images/stack3.jpg"; // Row 3 right

// /* ================= Types ================= */

// type Step = {
//   id: number;
//   number?: string;
//   title?: string;       // e.g. "RESEARCH & STRATEGY"
//   description?: string; // main text
//   variant: "dark" | "image" | "blue";
//   image?: string;
// };

// /* ======= Content (now matches your sample) ======= */

// const PROCESS_STEPS: Step[] = [
//   // Row 1
//   {
//     id: 1,
//     number: "01",
//     title: "RESEARCH & STRATEGY",
//     description:
//       "In this phase, I dive deep into understanding your business, target audience, and project goals. Through research and strategic planning, I create a clear roadmap to guide the entire design process.",
//     variant: "dark",
//   },
//   {
//     id: 2,
//     variant: "image",
//     image: processImage1,
//   },
//   {
//     id: 3,
//     number: "02",
//     title: "CONCEPT & IDEATION",
//     description:
//       "Here, I brainstorm and develop creative concepts that align with your vision. Initial sketches and ideas are refined into tangible wireframes, setting the direction for design and functionality.",
//     variant: "blue",
//   },

//   // Row 2
//   {
//     id: 4,
//     number: "03",
//     title: "DESIGN & PROTOTYPING",
//     description:
//       "I craft high-fidelity designs and interactive prototypes that bring concepts to life while ensuring usability and visual appeal.",
//     variant: "dark",
//   },
//   {
//     id: 5,
//     variant: "image",
//     image: processImage2,
//   },
//   {
//     id: 6,
//     number: "04",
//     title: "DEVELOPMENT HANDOVER",
//     description:
//       "I deliver pixel-perfect designs, style guides, and assets, ensuring smooth implementation by developers.",
//     variant: "blue",
//   },

//   // Row 3
//   {
//     id: 7,
//     number: "05",
//     title: "TESTING & ITERATION",
//     description:
//       "I conduct user testing and refine designs based on feedback to achieve the best possible outcome.",
//     variant: "dark",
//   },
//   {
//     id: 8,
//     variant: "image",
//     image: processImage3,
//   },
//   {
//     id: 9,
//     number: "06",
//     title: "LAUNCH & SUPPORT",
//     description:
//       "Final delivery and ongoing support to ensure the design performs perfectly in production.",
//     variant: "blue",
//   },
// ];

// /* ================= Card Component ================= */

// const ProcessCard: React.FC<{ step: Step }> = ({ step }) => {
//   if (step.variant === "image") {
//     return (
//       <article className="rounded-2xl overflow-hidden h-full shadow-sm">
//         {step.image && (
//           <img
//             src={step.image}
//             alt="Process illustration"
//             className="w-full h-full object-cover"
//           />
//         )}
//       </article>
//     );
//   }

//   // Common classes for text cards
//   const isDark = step.variant === "dark";
//   const bgClass = isDark ? "bg-[#303030]" : "bg-indigo-600";
//   const textColor = isDark ? "text-white" : "text-white";
//   const numberColor = isDark ? "text-white" : "text-white/90";

//   return (
//     <article
//       className={`rounded-2xl ${bgClass} p-8 h-full flex flex-col justify-between shadow-sm text-center`}
//     >
//       <div>
//         {step.number && (
//           <div className={`text-7xl md:text-8xl font-extrabold ${numberColor} opacity-30 mb-4`}>
//             {step.number}.
//           </div>
//         )}

//         {step.title && (
//           <h3 className={`text-2xl md:text-3xl font-bold ${textColor} mb-4 tracking-tight`}>
//             {step.title}
//           </h3>
//         )}
//       </div>

//       {step.description && (
//         <p className={`text-base md:text-lg ${textColor} leading-relaxed opacity-90 max-w-md mx-auto`}>
//           {step.description}
//         </p>
//       )}
//     </article>
//   );
// };

// /* ================= Main Component ================= */

// const Process: React.FC = () => {
//   return (
//     <section className="bg-white py-20">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <div className="max-w-5xl mb-12 text-left">
//           <h2 className="text-5xl md:text-6xl lg:text-6xl font-antonio uppercase leading-tight mb-6 text-gray-900">
//             Design with Strategy and Creativity
//           </h2>
//           <p className="text-gray-600 text-lg font-inter">
//             My process blends strategy and creativity to address challenges, craft solutions, and deliver designs that effectively communicate your message.
//           </p>
//         </div>

//         {/* Grid - 3 columns on lg+, auto height */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {PROCESS_STEPS.map((step) => (
//             <div key={step.id} className="h-[420px] lg:h-[480px]">
//               <ProcessCard step={step} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Process;
import React from "react";

// Replace with your actual images
import processImage1 from "../assets/images/stack1.jpg"; // Row 1 middle
import processImage2 from "../assets/images/stack2.jpg"; // Row 2 merged card image
import processImage3 from "../assets/images/stack3.jpg"; // Row 3 middle

/* ================= Types ================= */

type Step = {
  id: number;
  number?: string;
  title?: string;
  description?: string;
  variant: "dark" | "image" | "blue" | "merged" | "#F5F5F5"; // new variant for merged card
  image?: string;
};

/* ======= Content ======= */

const PROCESS_STEPS: Step[] = [
  // Row 1
  {
    id: 1,
    number: "01",
    title: "RESEARCH & STRATEGY",
    description:
      "In this phase, I dive deep into understanding your business, target audience, and project goals. Through research and strategic planning, I create a clear roadmap to guide the entire design process.",
    variant: "dark",
  },
  {
    id: 2,
    variant: "image",
    image: processImage1,
  },
  {
    id: 3,
    number: "02",
    title: "CONCEPT & IDEATION",
    description:
      "Here, I brainstorm and develop creative concepts that align with your vision. Initial sketches and ideas are refined into tangible wireframes, setting the direction for design and functionality.",
    variant: "blue",
  },

  // Row 2 - Merged (text + image)
  {
    id: 4,
    number: "03",
    title: "DESIGN & PROTOTYPING",
    description:
      "I craft high-fidelity designs and interactive prototypes that bring concepts to life while ensuring usability and visual appeal.",
    variant: "#F5F5F5",
    image: processImage2,
  },
  {
    id: 5,
    number: "04",
    title: "DEVELOPMENT HANDOVER",
    description:
      "I deliver pixel-perfect designs, style guides, and assets, ensuring smooth implementation by developers.",
    variant: "blue",
  },

  // Row 3
  {
    id: 6,
    number: "05",
    title: "TESTING & ITERATION",
    description:
      "I conduct user testing and refine designs based on feedback to achieve the best possible outcome.",
    variant: "dark",
  },
  {
    id: 7,
    variant: "image",
    image: processImage3,
  },
  {
    id: 8,
    number: "06",
    title: "LAUNCH & SUPPORT",
    description:
      "Final delivery and ongoing support to ensure the design performs perfectly in production.",
    variant: "blue",
  },
];

/* ================= Card Component ================= */

const ProcessCard: React.FC<{ step: Step }> = ({ step }) => {
  if (step.variant === "image") {
    return (
      <article className="rounded-2xl overflow-hidden h-full shadow-sm">
        {step.image && (
          <img
            src={step.image}
            alt="Process illustration"
            className="w-full h-full object-cover"
          />
        )}
      </article>
    );
  }

  // Merged card: text on top, image at bottom
  if (step.variant === "#F5F5F5") {
    return (
      <article className="rounded-2xl bg-[#F5F5F5] p-8 h-full flex flex-col shadow-sm overflow-hidden">
        <div className="flex flex-col  justify-between h-full">
          <div className="">
            {step.number && (
              <div className="text-4xl md:text-5xl font-extrabold text-[#303030]  mb-4">
                {step.number}.
              </div>
            )}
          </div>
          <div className="">
            {step.title && (
              <h3 className="text-2xl md:text-3xl font-bold text-[#303030] mb-4 tracking-tight">
                {step.title}
              </h3>
            )}
            {step.description && (
              <p className="text-base md:text-md text-[#4B5563] font-inter  opacity-90 ">
                {step.description}
              </p>
            )}
          </div>
        </div>

        {/* {step.image && (
          <div className="mt-6 h-40 lg:h-56 rounded-xl overflow-hidden">
            <img
              src={step.image}
              alt="Process illustration"
              className="w-full h-full object-cover"
            />
          </div>
        )} */}
      </article>
    );
  }

  // Dark or Blue text cards
  const isDark = step.variant === "dark";
  const bgClass = isDark ? "bg-[#303030]" : "bg-indigo-600";
  const textColor = "#FFF";
  const numberColor = "text-white";

  return (
    <article
      className={`rounded-2xl ${bgClass} p-8 h-full flex flex-col justify-between shadow-sm text-center`}
    >
      <div>
        {step.number && (
          <div
            className={`text-3xl md:text-4xl font-extrabold ${numberColor} mb-4 text-left`}
          >
            {step.number}.
          </div>
        )}
      </div>
      <div className="">
        {step.title && (
          <h3
            className={`text-2xl md:text-3xl font-semibold ${textColor}  tracking-tight text-left font-antonio my-3`}
          >
            {step.title}
          </h3>
        )}
        {step.description && (
          <p
            className={`text-base md:text-md ${textColor} opacity-90 max-w-md mx-auto font-inter text-left`}
          >
            {step.description}
          </p>
        )}
      </div>
    </article>
  );
};

/* ================= Main Component ================= */

const Process: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="max-w-5xl mb-12 text-left">
          <h2 className="text-5xl md:text-6xl lg:text-6xl font-antonio font-bold uppercase leading-tight mb-6 text-[#303030]">
            Design with Strategy and Creativity
          </h2>
          <p className="text-[#4B5563] text-lg font-inter">
            My process blends strategy and creativity to address <br />{" "}
            challenges, craft solutions, and deliver designs that <br />
            effectively communicate your message.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Row 1: 3 cards */}
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[0]} />
          </div>
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[1]} />
          </div>
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[2]} />
          </div>

          {/* Row 2: 2 cards (merged + blue) */}
          <div className="h-[420px] lg:h-[400px] lg:col-span-2">
            <ProcessCard step={PROCESS_STEPS[3]} />
          </div>
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[1]} />
          </div>

          {/* Row 3: 3 cards */}
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[5]} />
          </div>
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[6]} />
          </div>
          <div className="h-[420px] lg:h-[400px]">
            <ProcessCard step={PROCESS_STEPS[7]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
