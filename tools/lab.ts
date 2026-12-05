// Offline helper: renders product stills, or mounts a live scene, for screenshots.
import { mountCurtain, mountHero, renderStill, type StillKind } from "../src/three/joyora3d";
const q = new URLSearchParams(location.search);
const still = q.get("still") as StillKind | null;
const root = document.getElementById("root")!;
(window as unknown as { done: boolean }).done = false;
if (still) {
  const c = document.createElement("canvas");
  root.appendChild(c);
  renderStill(still, c, Number(q.get("size") || 1200));
  (window as unknown as { png: string }).png = c.toDataURL("image/png");
} else if (q.get("scene") === "curtain") {
  mountCurtain(root, { lowPower: q.has("low") });
} else {
  mountHero(root, { lowPower: q.has("low") });
}
(window as unknown as { done: boolean }).done = true;
