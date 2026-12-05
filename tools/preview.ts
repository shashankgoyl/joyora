// Used only for the static preview page: mounts the 3D scenes and card tilt without React.
import { mountCurtain, mountHero } from "../src/three/joyora3d";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lowPower = innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4;
let gl = false;
try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
if (gl) {
  document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
    (el.dataset.scene === "curtain" ? mountCurtain : mountHero)(el, { reducedMotion, lowPower });
    requestAnimationFrame(() => { el.style.opacity = "1"; });
  });
}
document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; });
});
