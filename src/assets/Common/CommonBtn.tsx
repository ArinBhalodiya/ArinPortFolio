import {
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";

type Ripple = {
  x: number;
  y: number;
  id: number;
};

type CommonButtonProps = {
  label: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;

  /** Size */
  width?: string;
  height?: string;
  fontSize?: string;

  /** Effects */
  enableTilt?: boolean;

  /** Extra styles */
  className?: string;
  letterSpacing?: string;
};

const CommonButton = ({
  label,
  onClick,
  width = "auto",
  height = "40px",
  fontSize = "text-sm",
  enableTilt = false,
  className = "",
  letterSpacing = "normal",
}: CommonButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const fillX = useMotionValue("-120%");
  const fillY = useMotionValue("120%");

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const [ripples, setRipples] = useState<Ripple[]>([]);

  const isTailwindFont = fontSize.startsWith("text-");

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || prefersReducedMotion) return;

    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    fillX.set(`${px * 100}%`);
    fillY.set(`${py * 100}%`);

    if (enableTilt) {
      rotateX.set((0.5 - py) * 10);
      rotateY.set((px - 0.5) * 10);
    }
  };

  const handleMouseLeave = () => {
    fillX.set("120%");
    fillY.set("-120%");
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current || prefersReducedMotion) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    onClick?.(e);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        width,
        height,
        fontSize: isTailwindFont ? undefined : fontSize,
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformPerspective: 800,
          letterSpacing,
      }}
      className={`
        relative flex items-center justify-center
        overflow-hidden
        bg-black text-white
        rounded-full
        font-medium
        cursor-pointer select-none
        ${isTailwindFont ? fontSize : ""}
        ${className}
      `}
    >
      {/* Hover gradient fill */}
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
          style={{ x: fillX, y: fillY }}
          transition={{
            duration: 0.45,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      )}

      {/* Click ripple */}
      {!prefersReducedMotion && 
        ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute bg-white/30 rounded-full"
            style={{
              width: 20,
              height: 20,
              left: ripple.x - 10,
              top: ripple.y - 10,
            }}
          />
        ))}

      {/* Text */}
      <span className="relative z-10 pointer-events-none">
        {label}
      </span>
    </motion.button>
  );
};

export default CommonButton;



// Simple button
// <CommonButton label="Contact" />

// With tilt effect
// <CommonButton label="Get Started" enableTilt />

// Custom size
{/* <CommonButton
  label="Send Message"
  width="200px"
  height="48px"
/> */}

// With extra Tailwind styles
// <CommonButton
//   label="Hire Me"
//   className="px-8 tracking-wide"
// />

// Tailwind font size
// <CommonButton label="Contact" fontSize="text-sm" />
// <CommonButton label="Hire Me" fontSize="text-lg" />

// Custom CSS font size
// <CommonButton label="Send" fontSize="18px" />
// <CommonButton label="Explore" fontSize="1.1rem" />

// Combined with tilt + size
// <CommonButton
//   label="Get Started"
//   enableTilt
//   width="180px"
//   height="48px"
//   fontSize="text-base"
// />
