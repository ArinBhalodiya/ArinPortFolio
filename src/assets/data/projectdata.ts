//  const projects = [
//     {
//       gradient: "from-rose-400 via-pink-400 to-rose-300",
//       title: "CORAL SPIRAL ABSTRACT",
//       tag: "Branding",
//       description: "A visually striking 3D abstract artwork featuring a coral-colored spiral form with smooth, flowing curves.",
//     },
//     {
//       gradient: "from-blue-400 via-indigo-400 to-purple-400",
//       title: "OCEAN WAVE DYNAMICS",
//       tag: "Web Design",
//       description: "Fluid motion design capturing the essence of ocean waves through layered gradients and smooth animations.",
//     },
//     {
//       gradient: "from-amber-400 via-orange-400 to-rose-400",
//       title: "SUNSET GRADIENT FLOW",
//       tag: "Visual Identity",
//       description: "Warm color transitions inspired by golden hour sunsets, blending organic shapes with contemporary design principles.",
//     },
//     {
//       gradient: "from-emerald-400 via-teal-400 to-cyan-400",
//       title: "NATURE MEETS DIGITAL",
//       tag: "Product Design",
//       description: "Harmonious fusion of natural color palettes with digital interfaces, creating calming yet engaging user experiences.",
//     },
//   ];

//   export default projects;

// src/assets/data/projectdata.ts

export interface Project {
  id: string;
  slug: string;
  title: string;
  tag: string;
  description: string;
  image?: string;
  gradient?: string;
  type: "featured" | "more";
}

/* ===========================
   FEATURED PROJECTS
   =========================== */
export const featuredProjects: Project[] = [
  {
    id: "coral-spiral",
    slug: "coral-spiral-abstract",
    title: "CORAL SPIRAL ABSTRACT",
    tag: "Branding",
    description:
      "A visually striking 3D abstract artwork featuring a coral-colored spiral form with smooth, flowing curves.",
    gradient: "from-rose-400 via-pink-400 to-rose-300",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=1400&q=80",
    type: "featured",
  },
  {
    id: "ocean-wave",
    slug: "ocean-wave-dynamics",
    title: "OCEAN WAVE DYNAMICS",
    tag: "Web Design",
    description:
      "Fluid motion design capturing the essence of ocean waves through layered gradients and smooth animations.",
    gradient: "from-blue-400 via-indigo-400 to-purple-400",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=80",
    type: "featured",
  },
  {
    id: "sunset-flow",
    slug: "sunset-gradient-flow",
    title: "SUNSET GRADIENT FLOW",
    tag: "Visual Identity",
    description:
      "Warm color transitions inspired by golden hour sunsets, blending organic shapes with contemporary design principles.",
    gradient: "from-amber-400 via-orange-400 to-rose-400",
    image: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1400&q=80",
    type: "featured",
  },
  {
    id: "nature-digital",
    slug: "nature-meets-digital",
    title: "NATURE MEETS DIGITAL",
    tag: "Product Design",
    description:
      "Harmonious fusion of natural color palettes with digital interfaces, creating calming yet engaging user experiences.",
    gradient: "from-emerald-400 via-teal-400 to-cyan-400",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400&q=80",
    type: "featured",
  },
];

/* ===========================
   MORE PROJECTS
   =========================== */
export const moreProjects: Project[] = [
  {
    id: "very-peri",
    slug: "pantone-very-peri-poster",
    title: "PANTONE VERY PERI POSTER DESIGN",
    tag: "Graphic Design",
    description:
      "A minimalist poster design inspired by Pantone’s Color of the Year 2022, Very Peri.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=1200&q=80",
    type: "more",
  },
  {
    id: "intenza-card",
    slug: "intenza-e-gift-card",
    title: "INTENZA BRAND BOUTIQUE E-GIFT CARD DESIGN",
    tag: "Graphic Design",
    description:
      "Created a modern and elegant e-gift card for Intenza Brand Boutique, emphasizing minimalism and premium aesthetics.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    type: "more",
  },
  {
    id: "neumorphic-ui",
    slug: "neumorphic-dashboard-ui",
    title: "NEUMORPHIC DASHBOARD UI",
    tag: "UI / UX Design",
    description:
      "A sleek dashboard interface exploring soft UI (neumorphism) trends with tactile interactive components.",
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=1200&q=80",
    type: "more",
  },
  {
    id: "glassmorphism",
    slug: "glassmorphism-landing-page",
    title: "GLASSMORPHISM LANDING PAGE",
    tag: "Web Design",
    description:
      "Frosted glass effect landing page featuring vibrant gradients and refined micro-interactions.",
    image: "https://images.unsplash.com/photo-1526401485004-2aa7f3b1d53f?w=1200&q=80",
    type: "more",
  },
];

// Export all together for easy import
export default { featuredProjects, moreProjects };