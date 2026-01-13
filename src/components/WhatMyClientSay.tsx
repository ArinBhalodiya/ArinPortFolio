// export default WhatMyClientSay;
import React, { useEffect, useRef, useState } from "react";
import profileImg from "../assets/images/arin.jpeg";
/**
 * WhatMyClientSay.tsx
 * - Tailwind-only (no external libs)
 * - 3-equal-cards-per-row layout on lg+
 * - Dark stat card as 3rd card in row 1
 * - Accent (blue) stat as 1st card in row 2
 * - "200%" count-up animation when section enters viewport
 */

/* ================= Types ================= */

type Testimonial = {
  id: number;
  text?: string;
  name?: string;
  role?: string;
  avatar?: string;
  rating?: number;
  variant?: "light" | "dark" | "accent";
  bigNumber?: string; // like "200%"
  subtitle?: string;
};

/* ======= Sample content (replace with your real content) ======= */

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    text: "Duncan truly understood my vision and turned it into impactful designs. The results went beyond my expectations!",
    name: "John Harris",
    role: "Marketing Director",
    avatar: profileImg,
    variant: "light",
  },
  {
    id: 2,
    rating: 5,
    text: "He took the time to understand our goals and delivered a design that resonated perfectly with our audience.",
    name: "Michael Lee",
    role: "Product Manager",
    avatar: profileImg,
    variant: "light",
  },
  // We'll put dark stat card explicitly in the 3rd cell of row1
  {
    id: 3,
    variant: "dark",
    bigNumber: "98%",
    subtitle: "Satisfaction Rate",
    avatar: profileImg,
    text: "I've worked with 50+ happy clients",
  },
  // Accent (blue) stat card that'll appear as first item in row 2
  {
    id: 4,
    variant: "accent",
    bigNumber: "200%",
    subtitle: "Growth",
    avatar: profileImg,
    text: "My work helped clients grow their revenue by 200%",
  },
  {
    id: 5,
    rating: 5,
    text: "His design skills are unmatched. He transformed my ideas into a high-performing, visually striking website.",
    name: "Sarah Johnson",
    role: "Founder",
    avatar: profileImg,
    variant: "light",
  },
  {
    id: 6,
    rating: 5,
    text: "As a small business owner, I appreciated how stress-free Duncan made the process.",
    name: "Laura Bennett",
    role: "Owner",
    avatar: profileImg,
    variant: "light",
  },
];

/* ================= Helpers ================= */

const Stars: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        className="w-5 h-5 text-indigo-600"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12 .587l3.668 7.431L23.5 9.75l-5.75 5.602L19.335 24 12 19.897 4.665 24l1.585-8.648L0.5 9.75l7.832-1.732L12 .587z" />
      </svg>
    ))}
  </div>
);

/* ================= Card Component ================= */

/**
 * TestimonialCard component renders one of:
 * - light testimonial card
 * - dark stat card
 * - accent (blue) stat card (animated number support)
 */
const TestimonialCard: React.FC<{
  item: Testimonial;
  animatedValue?: number | null; // used only for accent card (200%)
  animatePulse?: boolean;
}> = ({ item, animatedValue = null, animatePulse = false }) => {
  if (item.variant === "dark") {
    return (
      <article className="rounded-2xl bg-gray-900 text-white p-8 h-full flex flex-col justify-between shadow-lg">
        <p className="text-sm text-gray-200">{item.text}</p>

        <div className="mt-6">
          <div className="text-6xl md:text-7xl font-extrabold leading-none">
            {item.bigNumber}
          </div>
          <div className="text-sm text-gray-300 mt-2">{item.subtitle}</div>
        </div>
      </article>
    );
  }

  if (item.variant === "accent") {
    // If animatedValue provided, use it, otherwise show static bigNumber
    const display =
      typeof animatedValue === "number"
        ? `${Math.round(animatedValue)}%`
        : item.bigNumber;

    return (
      <article
        className={`rounded-2xl bg-indigo-600 text-white p-8 h-full flex flex-col justify-between shadow-lg transform transition-transform duration-400 ${
          animatePulse ? "scale-105" : "scale-100"
        }`}
      >
        <p className="text-sm text-indigo-100 leading-relaxed">{item.text}</p>

        <div className="mt-6">
          <div className="text-5xl md:text-7xl font-extrabold leading-none">
            {display}
          </div>
          <div className="text-sm text-indigo-100 mt-2">{item.subtitle}</div>
        </div>
      </article>
    );
  }

  // Default light testimonial
  return (
    <article className="rounded-2xl bg-gray-50 p-8 h-full flex flex-col justify-between shadow-sm">
      <div>
        <div className="mb-4">
          <Stars count={item.rating ?? 5} />
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">{item.text}</p>
      </div>

      <div className="flex items-center gap-3 mt-6">
        {item.avatar ? (
          <img
            src={item.avatar}
            alt={item.name}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gray-200" />
        )}

        <div>
          <div className="font-semibold text-gray-900">{item.name}</div>
          <div className="text-sm text-gray-500">{item.role}</div>
        </div>
      </div>
    </article>
  );
};

/* ================= Main Component ================= */

const WhatMyClientSay: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  // For the accent 200% count-up
  const [accentValue, setAccentValue] = useState<number | null>(null);
  // small boolean to add scale pulse when finished animating
  const [accentPulse, setAccentPulse] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    let observer: IntersectionObserver | null = null;
    let rafId = 0;
    let startTime: number | null = null;

    const onIntersect: IntersectionObserverCallback = (entries) => {
      const ent = entries[0];
      if (!ent.isIntersecting) return;

      // when visible, start count-up animation for accent card (target 200)
      const target = 200;
      const duration = 1200; // ms
      startTime = null;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(1, elapsed / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setAccentValue(eased * target);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          // finished
          setAccentValue(target);
          setAccentPulse(true);
          // small pulse removal after 700ms
          setTimeout(() => setAccentPulse(false), 700);
        }
      };

      // avoid restarting if already animated to full value
      if (accentValue === null || accentValue < target) {
        rafId = requestAnimationFrame(step);
      }
    };

    observer = new IntersectionObserver(onIntersect, { threshold: 0.25 });
    observer.observe(sectionRef.current);

    return () => {
      if (observer && sectionRef.current)
        observer.unobserve(sectionRef.current);
      if (rafId) cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionRef.current]); // run once when ref attaches

  /**
   * Layout note:
   * We need exact placement:
   * Row 1: card A (light), card B (light), card C (dark)
   * Row 2: card D (accent - blue), card E (light), card F (light)
   *
   * To guarantee positions responsively we render explicit cells in that order.
   */

  return (
    <section ref={sectionRef} className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-left">
        {/* TOP: heading + description centered / full width */}
        <div className="max-w-3xl mb-12 text-left">
          <h2 className="text-5xl md:text-6xl lg:text-6xl font-extrabold uppercase leading-tight mb-6 text-gray-900">
            What My Clients Say
          </h2>
          <p className="text-gray-600 text-lg">
            Here's what my clients have shared about their experiences working
            with me. Their trust and satisfaction motivate me to continue
            delivering designs that make an impact.
          </p>
        </div>

        {/* Cards grid: 3 columns on large screens, equal card sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {/* Row 1, Col 1 */}
          <div className="h-80 lg:h-72">
            <TestimonialCard item={TESTIMONIALS[0]} />
          </div>

          {/* Row 1, Col 2 */}
          <div className="h-80 lg:h-72">
            <TestimonialCard item={TESTIMONIALS[1]} />
          </div>

          {/* Row 1, Col 3 (dark black stat) */}
          <div className="h-80 lg:h-72">
            <TestimonialCard item={TESTIMONIALS[2]} />
          </div>

          {/* Row 2, Col 1 (accent blue stat - animated 200%) */}
          <div className="h-80 lg:h-72">
            <TestimonialCard
              item={TESTIMONIALS[3]}
              animatedValue={accentValue}
              animatePulse={accentPulse}
            />
          </div>

          {/* Row 2, Col 2 */}
          <div className="h-80 lg:h-72">
            <TestimonialCard item={TESTIMONIALS[4]} />
          </div>

          {/* Row 2, Col 3 */}
          <div className="h-80 lg:h-72">
            <TestimonialCard item={TESTIMONIALS[5]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatMyClientSay;
