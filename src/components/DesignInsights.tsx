import React from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import StoryButton from "../assets/Common/StoryButton";

/**
 * Design Insights Section
 * - Card-based blog/insight layout
 * - Interactive button with hover effects
 * - Fully responsive grid
 */

type InsightCard = {
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
  description: string;
};

const INSIGHTS: InsightCard[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
    category: "Insights",
    date: "Apr 30, 2025",
    title: "5 DESIGN TRENDS THAT WILL DEFINE 2024",
    description: "Explore the top design trends for 2024 that will influence web, UI/UX, and branding projects, helping you stay ahead of the curve."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop",
    category: "Tutorials",
    date: "Apr 27, 2025",
    title: "HOW TO STREAMLINE YOUR DESIGN WORKFLOW",
    description: "Discover practical strategies to improve your design process, save time, and deliver quality work more efficiently."
  }
];

const BrowseButton = () => {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const fillX = useMotionValue("-120%");
  const fillY = useMotionValue("120%");

  const [ripples, setRipples] = useState<
    { x: number; y: number; id: number }[]
  >([]);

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
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="
        group relative flex items-center justify-center overflow-hidden
        bg-white text-white px-10 py-4 rounded-full text-base md:text-lg font-semibold
        cursor-pointer select-none border-indigo-400 border-2 transition-colors duration-300
        hover:shadow-lg
      "
    >
      {!prefersReducedMotion && (
        <motion.span
          className="
            absolute w-[200%] h-[200%] rounded-full rotate-12
            bg-gradient-to-r from-[#5E67E6] via-[#7C84F3] to-[#5E67E6]
          "
          style={{ x: fillX, y: fillY }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        />
      )}

      {!prefersReducedMotion &&
        ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute bg-white/30 rounded-full"
            style={{
              width: 25,
              height: 25,
              left: ripple.x - 12.5,
              top: ripple.y - 12.5,
            }}
          />
        ))}

      <span className="relative z-10 text-indigo-600 transition-colors duration-300 delay-150 group-hover:text-white uppercase tracking-wide">
        Browse All Insights
      </span>
    </motion.button>
  );
};

const InsightCard: React.FC<{ insight: InsightCard }> = ({ insight }) => {
  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/3] bg-gray-100">
        <img
          src={insight.image}
          alt={insight.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
         <span className="px-4 py-1.5 rounded-full text-indigo-600 font-medium border border-indigo-500 bg-white">
  {insight.category}
</span>

          <span className="text-gray-500">{insight.date}</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 uppercase leading-tight group-hover:text-indigo-600 transition-colors duration-300">
          {insight.title}
        </h3>

        <p className="text-gray-600 text-base leading-relaxed">
          {insight.description}
        </p>
      </div>
    </article>
  );
};

const DesingInsight: React.FC = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight mb-6 text-gray-900 tracking-tight">
            DESIGN INSIGHTS & IDEAS
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            From design trends to creative processes, these articles offer insights to help you elevate your craft, solve challenges, and spark new ideas for your projects.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {INSIGHTS.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>

        {/* Browse Button */}
        <div className="flex justify-center">
          {/* <BrowseButton /> */}
<StoryButton
  label="Read More"
  width={200}
  height={64}
/>

        </div>
      </div>
    </section>
  );
};

export default DesingInsight;