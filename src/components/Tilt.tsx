"use client";
import { useRef, type ReactNode } from "react";

/** Tilts its card toward the mouse pointer, like holding a photo. Touch screens keep it flat. */
export default function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div style={{ perspective: "900px" }} className={className}>
      <div
        ref={ref}
        className="tilt h-full"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          ref.current.style.transform = `rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
        }}
        onPointerLeave={() => {
          if (ref.current) ref.current.style.transform = "";
        }}
      >
        {children}
      </div>
    </div>
  );
}
