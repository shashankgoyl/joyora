"use client";
import { useEffect, useRef, useState } from "react";

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Live three.js scene with a still image underneath.
 * The image shows first (and stays if the device has no WebGL), then the 3D fades in on top.
 */
export default function Scene3D({
  kind,
  poster,
  posterMobile,
  alt,
  className = "",
}: {
  kind: "hero" | "curtain";
  poster: string;
  posterMobile?: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !webglOk()) return;
    let disposed = false;
    let dispose: (() => void) | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = window.innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4;
    import("@/three/joyora3d").then((m) => {
      if (disposed) return;
      const mounted = kind === "hero" ? m.mountHero(el, { reducedMotion, lowPower }) : m.mountCurtain(el, { reducedMotion, lowPower });
      dispose = mounted.dispose;
      requestAnimationFrame(() => setLive(true));
    });
    return () => {
      disposed = true;
      dispose?.();
    };
  }, [kind]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <picture>
        {posterMobile && <source media="(max-width: 700px)" srcSet={posterMobile} />}
        <img src={poster} alt={alt} className="absolute inset-0 h-full w-full object-cover" fetchPriority={kind === "hero" ? "high" : "auto"} />
      </picture>
      <div
        ref={ref}
        data-scene={kind}
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-1000 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
