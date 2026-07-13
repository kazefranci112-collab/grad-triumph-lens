import { useState, useRef, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import {
  CaretLeft,
  CaretRight,
  DotOutline,
} from "@phosphor-icons/react";

interface FlyerCarouselProps {
  slides: ReactNode[];
  className?: string;
}

export default function FlyerCarousel({ slides, className = "" }: FlyerCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, slides.length - 1));
      setDirection(clamped > current ? 1 : -1);
      setCurrent(clamped);
    },
    [current, slides.length]
  );

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const threshold = 80;
      if (info.offset.x < -threshold) goTo(current + 1);
      else if (info.offset.x > threshold) goTo(current - 1);
    },
    [current, goTo]
  );

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 400 : -400,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 400 : -400,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div className={`relative w-full overflow-hidden ${className}`} ref={constraintsRef}>
      <div className="relative w-full" style={{ minHeight: "clamp(500px, 80vh, 700px)" }}>
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 280, damping: 30, mass: 0.8 }}
            drag="x"
            dragConstraints={constraintsRef}
            dragElastic={0.3}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 w-full h-full"
          >
            {slides[current]}
          </motion.div>
        </AnimatePresence>
      </div>

      {current > 0 && (
        <button
          onClick={() => goTo(current - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/60 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/20 transition-all hover:scale-110"
          aria-label="Previous slide"
        >
          <CaretLeft size={20} weight="bold" />
        </button>
      )}
      {current < slides.length - 1 && (
        <button
          onClick={() => goTo(current + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/60 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/20 transition-all hover:scale-110"
          aria-label="Next slide"
        >
          <CaretRight size={20} weight="bold" />
        </button>
      )}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 ${
              i === current
                ? "text-primary scale-110"
                : "text-muted-foreground/40 hover:text-muted-foreground/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          >
            {i === current ? (
              <DotOutline size={24} weight="fill" />
            ) : (
              <DotOutline size={20} weight="regular" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}