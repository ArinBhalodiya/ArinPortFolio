import React, { useLayoutEffect, useRef, useCallback } from "react";

interface ScrollStackItemProps {
  children: React.ReactNode;
  itemClassName?: string;
  style?: React.CSSProperties;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = "",
  style = {},
}) => {
  return (
    <div
      className={`scroll-stack-card relative w-full rounded-2xl sm:rounded-3xl shadow-[0_8px_60px_rgba(0,0,0,0.15)] box-border origin-top overflow-hidden ${itemClassName}`.trim()}
      style={{
        backfaceVisibility: "hidden",
        height: "auto",
        minHeight: "500px",
        maxHeight: "85vh",
        willChange: "transform, opacity",
        transform: "translateZ(0)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  scaleEndPosition?: string | number;
  baseScale?: number;
  rotationAmount?: number;
  blurAmount?: number; // Still supported, but opacity is now primary depth cue
  onStackComplete?: () => void;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  // itemDistance = 0,
  itemScale = 0.03,
  itemStackDistance = 20,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  onStackComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const lastTransformsRef = useRef<Map<number, any>>(new Map());
  const rafRef = useRef<number | null>(null);
  const smoothScrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const stackCompletedRef = useRef(false);

  const parsePercentage = useCallback((value: string | number, containerHeight: number): number => {
    if (typeof value === "string" && value.includes("%")) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return Number(value);
  }, []);

  const easeInOutQuad = useCallback((t: number): number => {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }, []);

  const lerp = useCallback((a: number, b: number, t: number): number => {
    return a + (b - a) * t;
  }, []);

  const updateCardTransforms = useCallback(() => {
    if (cardsRef.current.length === 0) return;

    targetScrollRef.current = window.scrollY;
    smoothScrollRef.current = lerp(smoothScrollRef.current, targetScrollRef.current, 0.15);

    const scrollTop = smoothScrollRef.current;
    const viewportHeight = window.innerHeight;
    const stackPositionPx = parsePercentage(stackPosition, viewportHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, viewportHeight);

    const cardRects = cardsRef.current.map((card) => ({
      elem: card,
      rect: card.getBoundingClientRect(),
    }));

    const endElement = containerRef.current?.querySelector(".scroll-stack-end");
    const endElementTop = endElement
      ? endElement.getBoundingClientRect().top + scrollTop
      : document.body.scrollHeight;

    let topCardIndex = -1;

    cardRects.forEach(({ elem, rect }, i) => {
      const cardTop = rect.top + scrollTop;
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;

      const progress = easeInOutQuad(
        Math.max(0, Math.min(1, (scrollTop - triggerStart) / (triggerEnd - triggerStart)))
      );

      const targetScale = baseScale + i * itemScale;
      const scaleValue = 1 - progress * (1 - targetScale);
      const rotationValue = rotationAmount * i * progress;

      // Update top card index
      if (scrollTop >= triggerStart) {
        topCardIndex = i;
      }

      // Depth effects: Opacity + optional light blur
      let targetOpacity = 1;
      let targetBlur = 0;

      if (topCardIndex > i) {
        const depth = topCardIndex - i;
        targetOpacity = Math.max(0.5, 1 - depth * 0.18); // Smooth fade for depth
        if (blurAmount > 0) {
          targetBlur = Math.min(depth * blurAmount * 0.6, blurAmount * 2); // Very light blur
        }
      }

      // Pinning logic
      const pinStart = cardTop - stackPositionPx;
      const pinEnd = endElementTop - viewportHeight;

      let targetTranslateY = 0;
      if (scrollTop >= pinStart && scrollTop <= pinEnd) {
        targetTranslateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        targetTranslateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
      }

      const last = lastTransformsRef.current.get(i) || {
        translateY: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        blur: 0,
      };

      const smooth = {
        translateY: lerp(last.translateY, targetTranslateY, 0.2),
        scale: lerp(last.scale, scaleValue, 0.18),
        rotation: lerp(last.rotation, rotationValue, 0.2),
        opacity: lerp(last.opacity, targetOpacity, 0.15),
        blur: lerp(last.blur, targetBlur, 0.12),
      };

      elem.style.transform = `translate3d(0, ${smooth.translateY}px, 0) scale(${smooth.scale}) rotate(${smooth.rotation}deg) translateZ(0)`;
      elem.style.opacity = smooth.opacity.toFixed(3);
      elem.style.filter = smooth.blur > 0.3 ? `blur(${smooth.blur}px)` : "none";

      lastTransformsRef.current.set(i, smooth);
    });

    // Stack complete callback
    if (cardsRef.current.length > 0) {
      const lastIdx = cardsRef.current.length - 1;
      const lastTrigger = cardRects[lastIdx].rect.top + scrollTop - stackPositionPx - itemStackDistance * lastIdx;
      const isComplete = scrollTop >= lastTrigger;

      if (isComplete && !stackCompletedRef.current) {
        stackCompletedRef.current = true;
        onStackComplete?.();
      } else if (!isComplete && stackCompletedRef.current) {
        stackCompletedRef.current = false;
      }
    }

    // Continue RAF only if scrolling
    if (Math.abs(smoothScrollRef.current - targetScrollRef.current) > 0.5) {
      rafRef.current = requestAnimationFrame(updateCardTransforms);
    } else {
      rafRef.current = null;
    }
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    onStackComplete,
    parsePercentage,
    easeInOutQuad,
    lerp,
  ]);

  const handleScroll = useCallback(() => {
    targetScrollRef.current = window.scrollY;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(updateCardTransforms);
    }
  }, [updateCardTransforms]);

  const handleResize = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const cards = Array.from(
      containerRef.current.querySelectorAll(".scroll-stack-card")
    ) as HTMLDivElement[];

    cardsRef.current = cards;

    // Initialize all cards to clean starting state
    cards.forEach((card, i) => {
      card.style.transform = `translate3d(0, 0px, 0) scale(1) rotate(0deg) translateZ(0)`;
      card.style.opacity = "1";
      card.style.filter = "none";

      lastTransformsRef.current.set(i, {
        translateY: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        blur: 0,
      });
    });

    smoothScrollRef.current = window.scrollY;
    targetScrollRef.current = window.scrollY;

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    rafRef.current = requestAnimationFrame(updateCardTransforms);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTransformsRef.current.clear();
    };
  }, [handleScroll, handleResize, updateCardTransforms]); // No 'children' dependency!

  return (
    <div ref={containerRef} className={`relative w-full ${className}`.trim()}>
<div className="pt-0 px-4 sm:px-6 pb-0">  {/* or pt-4 for tiny breathing room */}
          {children}
        <div className="scroll-stack-end h-[40vh]" />
      </div>
    </div>
  );
};

export default ScrollStack;