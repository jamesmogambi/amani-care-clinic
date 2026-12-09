"use client";

import { animate, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function Counter({
  end = 0,
  duration = 2,
  suffix = "+",
  prefix = "",
  className,
}: CounterProps) {
  const progress = useMotionValue(0);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.stop();
    progress.set(0);
    controlsRef.current = animate(progress, 1, {
      duration,
      ease: "linear",
      onUpdate: () => {
        setValue(Math.floor(progress.get() * end));
      },
    });
    return () => {
      controlsRef.current?.stop();
    };
  }, [end, duration]);

  return (
    <span className={className}>
      {prefix}{value}{suffix}
    </span>
  );
}
