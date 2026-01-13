
import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import AnimatedPotrait from "./AnimatedPotrait";

type SharedPortraitProps = {
  containerRef: React.RefObject<HTMLElement | HTMLDivElement>;
  frontSrc?: string;
  backSrc?: string;
  size?: number | string;
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const SharedPortrait: React.FC<SharedPortraitProps> = ({
  containerRef,
  frontSrc,
  backSrc,
  size = 320,
}) => {
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rY = useMotionValue(0);
  const rX = useMotionValue(0);
  const s = useMotionValue(1);
  const o = useMotionValue(1);

  const stx = useSpring(tx, { stiffness: 120, damping: 24 });
  const sty = useSpring(ty, { stiffness: 120, damping: 24 });
  const srY = useSpring(rY, { stiffness: 120, damping: 28 });
  const srX = useSpring(rX, { stiffness: 120, damping: 28 });
  const ss = useSpring(s, { stiffness: 120, damping: 22 });
  const so = useSpring(o, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const sections = Array.from(
      el.querySelectorAll("section")
    ) as HTMLElement[];

    const update = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      const fractions = sections.map((sec) => {
        const r = sec.getBoundingClientRect();
        const visibleTop = Math.max(r.top, 0);
        const visibleBottom = Math.min(r.bottom, vh);
        const visibleH = Math.max(0, visibleBottom - visibleTop);
        const denom = Math.min(r.height, vh);
        return clamp(denom > 0 ? visibleH / denom : 0);
      });

      const total = fractions.reduce((a, b) => a + b, 0);
      let weights: number[] = [];

      if (total === 0) {
        weights = sections.map((sec) => {
          const r = sec.getBoundingClientRect();
          const centerDist = Math.abs(r.top + r.height / 2 - vh / 2);
          const w = 1 - clamp(centerDist / (vh * 0.75));
          return Math.max(0, w);
        });
        const wsum = weights.reduce((a, b) => a + b, 0) || 1;
        weights = weights.map((w) => w / wsum);
      } else {
        weights = fractions.map((f) => f / (total || 1));
      }

      const rightHalfX = Math.round(vw * 0.25);

      const secTargets = sections.map((_, idx) => {
        if (idx === 0) {
          return { x: 0, y: 0, rotateY: 0, rotateX: 3, scale: 1 };
        } else if (idx === 1) {
          return {
            x: rightHalfX,
            y: 0,
            rotateY: 180,
            rotateX: 0,
            scale: 0.92,
          };
        } else {
          return {
            x: rightHalfX,
            y: 0,
            rotateY: 360,
            rotateX: 0,
            scale: 0.92,
          };
        }
      });

      const THIRD_IDX = 2;
      const thirdFrac = fractions[THIRD_IDX] ?? 0;

      // lock pose when 3rd section mostly visible
      if (thirdFrac >= 0.55) {
        const t = secTargets[THIRD_IDX];
        tx.set(t.x);
        ty.set(t.y);
        rY.set(t.rotateY);
        rX.set(t.rotateX);
        s.set(t.scale);

        o.set(clamp(thirdFrac * 1.2));
        return;
      }

      // blend between sections
      const tgt = secTargets.reduce(
        (acc, t, i) => {
          const w = weights[i] ?? 0;
          acc.x += t.x * w;
          acc.y += t.y * w;
          acc.rotateY += t.rotateY * w;
          acc.rotateX += t.rotateX * w;
          acc.scale += t.scale * w;
          return acc;
        },
        { x: 0, y: 0, rotateY: 0, rotateX: 0, scale: 0 }
      );

      tx.set(tgt.x);
      ty.set(tgt.y);
      rY.set(tgt.rotateY);
      rX.set(tgt.rotateX);
      s.set(tgt.scale);

      // ---------- SMOOTH GLOBAL FADE ----------
      const containerRect = el.getBoundingClientRect();

      let containerVisibility = 1;

      if (containerRect.bottom <= 0) {
        // scrolled past top → fade out
        const t = clamp(containerRect.bottom / -vh);
        containerVisibility = 1 - t;
      } else if (containerRect.top >= vh) {
        // not reached yet → fade in
        containerVisibility = clamp(1 - containerRect.top / vh);
      }

      const maxFrac = fractions.length ? Math.max(...fractions) : 0;
      const sectionOpacity = clamp(maxFrac * 1.2);

      // final smooth opacity (never sudden)
      o.set(clamp(sectionOpacity * containerVisibility));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const imgs = Array.from(el.querySelectorAll("img"));
    const onImgLoad = () => update();
    imgs.forEach((i) => i.addEventListener("load", onImgLoad));

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      imgs.forEach((i) => i.removeEventListener("load", onImgLoad));
    };
  }, [containerRef, tx, ty, rY, rX, s, o]);

  return (
    <motion.div
      className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center"
      style={{ perspective: 1800 }}
    >
      <motion.div
        style={{
          x: stx,
          y: sty,
          rotateY: srY,
          rotateX: srX,
          scale: ss,
          opacity: so,
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
          width: typeof size === "number" ? size : undefined,
          height: typeof size === "number" ? size : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AnimatedPotrait frontSrc={frontSrc} backSrc={backSrc} size={size} />
      </motion.div>
    </motion.div>
  );
};

export default SharedPortrait;

