// npm i gsap lenis
import React, { useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  category: string;
  title: string;
  description: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    category: "Graphic Design",
    title: "SUMMER VIBES FESTIVAL CAMPAIGN",
    description:
      "Created promotional materials for the 'Summer Vibes Festival', including posters, flyers, and social media graphics.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD___toorJRxO09qtGdnu3PBANyYHpGPUMRQ&s",
  },
  {
    category: "Branding",
    title: "CORAL SPIRAL ABSTRACT",
    description:
      "A visually striking 3D abstract artwork featuring a coral-colored spiral form with smooth, flowing curves.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD___toorJRxO09qtGdnu3PBANyYHpGPUMRQ&s",
  },
  {
    category: "UI/UX Design",
    title: "SHOPEASE REDESIGN SPRINT",
    description:
      "Redesigned the 'ShopEase' e-commerce app to enhance user experience.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD___toorJRxO09qtGdnu3PBANyYHpGPUMRQ&s",
  },
  {
    category: "Branding",
    title: "BLACK GEOMETRIC PRISMS",
    description:
      "A collection of sharp, angular black prisms floating against a dark gradient background.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD___toorJRxO09qtGdnu3PBANyYHpGPUMRQ&s",
  },
  {
    category: "New",
    title: "FUTURE FORMS",
    description:
      "Experimental exploration of geometry and negative space for modern brand systems.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD___toorJRxO09qtGdnu3PBANyYHpGPUMRQ&s",
  },
];

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const FeaturedProjects: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const stInstancesRef = useRef<ScrollTrigger[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  // ---------- TUNING ----------
  const STACK_POSITION_PERCENT = 18; // where card pins (approx)
  const SCALE_STEP = 0.04; // how much each previous card shrinks per depth
  const STACK_OFFSET = 28; // px that previous cards move upward per depth
  const PIN_DURATION_VP = 0.85; // viewport multiples for pin length
  // ----------------------------

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileDisabled = typeof window !== "undefined" && window.innerWidth < 768;

  const preloadImages = useCallback((srcs: string[]) => {
    return Promise.all(
      srcs.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.src = src;
            if (img.complete) return resolve();
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
      )
    );
  }, []);

  useLayoutEffect(() => {
    let mounted = true;
    // query cards
    cardsRef.current = containerRef.current
      ? Array.from(containerRef.current.querySelectorAll<HTMLElement>(".fp-card"))
      : [];

    const shouldAnimate = !prefersReducedMotion && !mobileDisabled;

    const start = async () => {
      // preload images to avoid layout shift/flicker
      try {
        await preloadImages(PROJECTS.map((p) => p.image));
      } catch {
        /* ignore */
      }
      if (!mounted) return;

      // init Lenis
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      lenisRef.current = lenis;

      // sync Lenis -> ScrollTrigger
      lenis.on("scroll", () => {
        ScrollTrigger.update();
      });

      const raf = (time: number) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      // clear previous triggers
      ScrollTrigger.getAll().forEach((s) => s.kill());
      stInstancesRef.current = [];

      // if we shouldn't animate, bail but ensure transforms are cleared
      if (!shouldAnimate) {
        cardsRef.current.forEach((c) => {
          if (c) {
            c.style.transform = "";
            c.style.willChange = "";
          }
        });
        return;
      }

      // Create per-card ScrollTriggers
      cardsRef.current.forEach((card, i) => {
        // ensure stacking order: higher index above
        card.style.zIndex = String(1000 + i);

        const startStr = `top ${STACK_POSITION_PERCENT}%`;
        const endDistance = window.innerHeight * PIN_DURATION_VP;

        const st = ScrollTrigger.create({
          trigger: card,
          start: startStr,
          end: `+=${endDistance}`,
          scrub: true,
          pin: true,
          pinSpacing: false,
          onUpdate: (self) => {
            const p = clamp(self.progress, 0, 1);

            // For this pinned card index i:
            // - card i should remain at scale 1 (active)
            // - cards with j < i should scale down to 1 - ((i - j) * SCALE_STEP) and move up
            // - cards with j > i remain untouched (they come later)
            // We interpolate from neutral (p=0 -> all scale=1) to final (p=1 -> stacked)

            // Active card: keep scale ~1, small translate for aesthetic
            const activeTranslateY = 0; // keep active card visually stable
            const activeScale = 1; // active card stays full size

            card.style.transform = `translate3d(0, ${activeTranslateY}px, 0) scale(${activeScale})`;
            card.style.willChange = "transform";

            // previous cards
            for (let j = 0; j < i; j++) {
              const prev = cardsRef.current[j];
              if (!prev) continue;

              // final target for previous card j when card i fully pinned:
              const depth = i - j;
              const finalScale = 1 - depth * SCALE_STEP; // e.g., 0.96, 0.92...
              const finalTranslateY = -depth * STACK_OFFSET; // negative: move upward so they tuck under

              // interpolate based on p (0..1)
              const interpScale = 1 + (finalScale - 1) * p; // from 1 -> finalScale
              const interpTranslateY = 0 + finalTranslateY * p;

              prev.style.transform = `translate3d(0, ${interpTranslateY}px, 0) scale(${interpScale})`;
              prev.style.willChange = "transform";
            }

            // later cards (j > i) — keep them neutral (or you can add subtle offset)
            for (let k = i + 1; k < cardsRef.current.length; k++) {
              const later = cardsRef.current[k];
              if (!later) continue;
              later.style.transform = ""; // keep default
              later.style.willChange = "transform";
            }
          },
        });

        stInstancesRef.current.push(st);
      });

      // refresh to measure correctly
      ScrollTrigger.refresh();
    };

    start();

    return () => {
      mounted = false;
      // cleanup
      stInstancesRef.current.forEach((s) => s.kill());
      stInstancesRef.current = [];
      ScrollTrigger.getAll().forEach((s) => s.kill());
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preloadImages]);

  return (
    <section
      ref={(el) => (containerRef.current = el)}
      className="relative bg-white text-black py-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black mb-4">FEATURED PROJECTS</h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            Selected projects that reflect a passion for blending strategy with creativity.
          </p>
        </div>

        {/* Stack area */}
        <div className="relative">
          <div className="pt-[18vh] px-4">
            {PROJECTS.map((project, index) => (
              <div
                key={index}
                className="fp-card relative w-full max-w-5xl mx-auto mb-24"
                style={{
                  height: 0,
                  paddingBottom: "56.25%", // 16:9
                }}
                aria-hidden={false}
              >
                <div
                  className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl"
                  style={{
                    background: "#fff",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    willChange: "transform",
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ display: "block", userSelect: "none", pointerEvents: "none" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/60 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                    <span className="mb-4 inline-block px-4 py-1 text-sm rounded-full bg-black/5 border border-black/10">
                      {project.category}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-extrabold leading-tight mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-700 text-base max-w-3xl">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ height: "90vh" }} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
