// Joyora 3D scenes, written in plain three.js so they run in Next.js and in a plain page.
//   mountHero(el)     — night sky with lanterns rising over the city (home page hero)
//   mountCurtain(el)  — a window dressed with leaf curtain lights, swaying
//   renderStill(...)  — product images (used once, offline, to make /public/products/*.png)
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Opts = { reducedMotion?: boolean; lowPower?: boolean };
type Mounted = { dispose: () => void };

// ───────────────────────── shared pieces ─────────────────────────

/** Soft round glow texture, drawn once on a canvas. */
let glowTex: THREE.Texture | null = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.18, "rgba(255,255,255,0.55)");
  grd.addColorStop(0.45, "rgba(255,255,255,0.14)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

/** Paper sky-lantern body: a lathe (wide shoulders, rounded top, narrower open bottom). */
function lanternGeometry() {
  const pts = [
    [0.27, -0.72], [0.3, -0.6], [0.37, -0.3], [0.45, 0.0], [0.51, 0.28], [0.54, 0.45],
    [0.53, 0.58], [0.48, 0.7], [0.38, 0.8], [0.22, 0.87], [0.0, 0.89],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, 48);
}

const lanternVert = /* glsl */ `
  attribute float aPhase;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  varying float vPhase;
  varying vec3 vCol;
  void main() {
    vUv = uv;
    vPhase = aPhase;
    #ifdef USE_INSTANCING_COLOR
      vCol = instanceColor;
    #else
      vCol = vec3(1.0);
    #endif
    mat4 im = mat4(1.0);
    #ifdef USE_INSTANCING
      im = instanceMatrix;
    #endif
    vec4 wp = modelMatrix * im * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix * im) * normal);
    vView = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const lanternFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  varying float vPhase;
  varying vec3 vCol;
  void main() {
    // v runs bottom (0) to top (1) along the lathe profile
    float v = vUv.y;
    float flame = smoothstep(0.75, 0.0, v);                 // brighter near the flame
    float ribs = 0.82 + 0.18 * smoothstep(0.0, 0.06, abs(fract(vUv.x * 8.0) - 0.5));
    float rim = 1.0 - abs(dot(normalize(vN), vView));        // paper glows at the edges
    float flick = 0.9 + 0.1 * sin(uTime * 7.0 + vPhase * 31.0) * sin(uTime * 3.1 + vPhase * 7.0);
    vec3 paper = vCol * uTint;
    vec3 hot = vec3(1.0, 0.93, 0.75);
    vec3 col = paper * (0.32 + 0.85 * flame);
    col *= ribs * (0.7 + 0.55 * rim) * flick;
    col += hot * pow(flame, 4.0) * 0.32 * flick;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function lanternMaterial(tint = new THREE.Color(1, 1, 1)) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uTint: { value: tint } },
    vertexShader: lanternVert,
    fragmentShader: lanternFrag,
    side: THREE.DoubleSide,
  });
}

/** A night-sky dome: deep indigo overhead, warm violet glow at the horizon. */
function skyDome(top = "#080522", mid = "#22175c", horizon = "#7a3f8f") {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      cTop: { value: new THREE.Color(top) },
      cMid: { value: new THREE.Color(mid) },
      cHor: { value: new THREE.Color(horizon) },
    },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: `uniform vec3 cTop; uniform vec3 cMid; uniform vec3 cHor; varying vec3 vP;
      void main(){ float h = vP.y; vec3 c = mix(cHor, cMid, smoothstep(-0.05, 0.25, h)); c = mix(c, cTop, smoothstep(0.25, 0.8, h)); gl_FragColor = vec4(c,1.0);} `,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), mat);
}

function starField(count: number, rand: () => number) {
  const pos = new Float32Array(count * 3);
  const ph = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const th = rand() * Math.PI * 2;
    const y = 0.08 + rand() * 0.92;
    const r = Math.sqrt(1 - y * y);
    pos.set([Math.cos(th) * r * 150, y * 150, Math.sin(th) * r * 150 - 20], i * 3);
    ph[i] = rand() * 10;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aPh", new THREE.BufferAttribute(ph, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `attribute float aPh; uniform float uTime; varying float vA;
      void main(){ vA = 0.45 + 0.55*sin(uTime*1.3 + aPh*5.0); vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = 1.5 + 1.6*fract(aPh); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor = vec4(vec3(1.0,0.96,0.9), vA*(1.0-d*2.0)); }`,
  });
  return new THREE.Points(g, m);
}

/** Tiny seeded random so the scene looks the same every visit. */
function seeded(seed = 7) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function makeRenderer(el: HTMLElement, opts: Opts, canvas?: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    antialias: !opts.lowPower,
    alpha: false,
    powerPreference: "high-performance",
    canvas,
    preserveDrawingBuffer: !!canvas,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  if (!canvas) {
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);
  }
  return renderer;
}

function makeComposer(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, strength: number) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), strength, 0.5, 0.72);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  return composer;
}

/** Runs the loop only while the element is on screen and the tab is visible. */
function loop(el: HTMLElement, frame: (t: number, dt: number) => void, still: boolean) {
  let raf = 0;
  let visible = true;
  let last = performance.now();
  let t = 0;
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    frame(t, dt);
    if (visible && !still) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting && !document.hidden;
    if (visible && !was && !still) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(el);
  const onVis = () => {
    const was = visible;
    visible = !document.hidden;
    if (visible && !was && !still) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener("visibilitychange", onVis);
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
  };
}

function fit(el: HTMLElement, renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, composer?: EffectComposer, onResize?: (w: number, h: number) => void) {
  const resize = () => {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    onResize?.(w, h);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  return () => ro.disconnect();
}

// ───────────────────────── hero: an evening of lights ─────────────────────────

/** Out-of-focus light disc, like a camera's bokeh: flat centre, slightly brighter rim. */
let bokehTex: THREE.Texture | null = null;
function bokehTexture() {
  if (bokehTex) return bokehTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  grd.addColorStop(0, "rgba(255,255,255,0.7)");
  grd.addColorStop(0.6, "rgba(255,255,255,0.6)");
  grd.addColorStop(0.85, "rgba(255,255,255,0.35)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.beginPath();
  g.arc(64, 64, 62, 0, Math.PI * 2);
  g.fill();
  bokehTex = new THREE.CanvasTexture(c);
  bokehTex.colorSpace = THREE.SRGBColorSpace;
  return bokehTex;
}

const WARM = ["#ffb35c", "#ff9d3a", "#ffd08a", "#f0a070", "#e9b872", "#ffb35c", "#e98a8a"];

/** A garland of fairy lights hanging between two points, with a natural sag. */
function garland(a: THREE.Vector3, b: THREE.Vector3, sag: number, count: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= count; i++) {
    const k = i / count;
    const p = new THREE.Vector3().lerpVectors(a, b, k);
    p.y -= Math.sin(k * Math.PI) * sag;
    pts.push(p);
  }
  return pts;
}

export function mountHero(el: HTMLElement, opts: Opts = {}): Mounted {
  const rand = seeded(23);
  const renderer = makeRenderer(el, opts);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 400);
  camera.position.set(0, 0, 10);
  scene.add(skyDome("#0e0612", "#24102a", "#4a1f3f"));

  // 1. far bokeh: big soft discs of warm light
  const bokeh: { s: THREE.Sprite; x: number; y: number; ph: number; sp: number }[] = [];
  const nB = opts.lowPower ? 18 : 30;
  for (let i = 0; i < nB; i++) {
    const col = new THREE.Color(WARM[i % WARM.length]);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTexture(), color: col, transparent: true, opacity: 0.05 + rand() * 0.09, depthWrite: false, blending: THREE.AdditiveBlending }));
    const z = -14 - rand() * 22;
    const sc = 1.2 + rand() * 2.6;
    sp.scale.set(sc, sc, 1);
    const x = (rand() * 2 - 1) * (16 + -z * 0.6);
    const y = -6 + rand() * 11;
    sp.position.set(x, y, z);
    scene.add(sp);
    bokeh.push({ s: sp, x, y, ph: rand() * 10, sp: 0.1 + rand() * 0.2 });
  }

  // 2. garlands of fairy lights across the frame, at three depths
  const bulbMat = (c: string) => new THREE.SpriteMaterial({ map: glowTexture(), color: new THREE.Color(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const garlands: { base: THREE.Vector3[]; sprites: THREE.Sprite[]; wire: THREE.Line; ph: number }[] = [];
  const defs: [number, number, number, number, number, number, number][] = [
    // ax, ay, bx, by, z, sag, bulbs
    [-11, 5.6, 4, 6.4, -2, 1.6, 34],
    [-2, 6.8, 13, 5.2, -4, 2.2, 36],
    [-14, 3.0, 14, 3.6, -9, 3.2, 52],
  ];
  defs.forEach(([ax, ay, bx, by, z, sag, n], gi) => {
    const base = garland(new THREE.Vector3(ax, ay, z), new THREE.Vector3(bx, by, z), sag, n);
    const wire = new THREE.Line(new THREE.BufferGeometry().setFromPoints(base), new THREE.LineBasicMaterial({ color: "#3b2533", transparent: true, opacity: 0.8 }));
    scene.add(wire);
    const sprites = base.map((p, i) => {
      const s = new THREE.Sprite(bulbMat(i % 7 === 3 ? "#ffd9a8" : "#ffc27a"));
      const size = gi === 2 ? 0.42 : 0.55;
      s.scale.set(size, size, 1);
      s.position.copy(p);
      scene.add(s);
      return s;
    });
    garlands.push({ base, sprites, wire, ph: rand() * 6 });
  });

  // 3. a few paper lanterns drifting up through the middle distance
  const N = opts.lowPower ? 9 : 14;
  const geo = lanternGeometry();
  const phases = new Float32Array(N);
  const mat = lanternMaterial();
  const mesh = new THREE.InstancedMesh(geo, mat, N);
  const halos: THREE.Sprite[] = [];
  const L = Array.from({ length: N }, (_, i) => {
    const col = new THREE.Color(["#ff9d1e", "#ffb238", "#f2884a", "#ffc04d"][i % 4]);
    phases[i] = rand();
    mesh.setColorAt(i, col);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: col, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(halo);
    halos.push(halo);
    const z = -3 - rand() * 12;
    return { x: (rand() * 2 - 1) * (9 + -z * 0.5), y: -10 + rand() * 24, z, s: 0.45 + rand() * 0.35, speed: 0.12 + rand() * 0.16, ph: rand() * 10, rot: rand() * 3 };
  });
  geo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phases, 1));
  scene.add(mesh);

  // 4. fine dust catching the light
  const nD = opts.lowPower ? 140 : 260;
  const dPos = new Float32Array(nD * 3);
  for (let i = 0; i < nD; i++) dPos.set([(rand() * 2 - 1) * 12, (rand() * 2 - 1) * 7, rand() * 8 - 2], i * 3);
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
  const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: "#e9c48a", size: 0.035, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dust);

  const composer = opts.lowPower ? undefined : makeComposer(renderer, scene, camera, 0.5);
  let mobile = false;
  const stopFit = fit(el, renderer, camera, composer, (w) => {
    mobile = w < 700;
    camera.fov = mobile ? 66 : 48;
    camera.updateProjectionMatrix();
  });
  const target = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  const frame = (t: number) => {
    mat.uniforms.uTime.value = t;
    bokeh.forEach((b) => {
      b.s.position.x = b.x + Math.sin(t * b.sp + b.ph) * 0.6;
      b.s.position.y = b.y + Math.cos(t * b.sp * 0.8 + b.ph) * 0.4;
    });
    garlands.forEach((g, gi) => {
      const wp = g.wire.geometry.attributes.position as THREE.BufferAttribute;
      g.base.forEach((p, i) => {
        const k = i / (g.base.length - 1);
        const sway = Math.sin(t * 0.6 + g.ph) * 0.12 * Math.sin(k * Math.PI);
        const y = p.y + sway;
        const z = p.z + Math.cos(t * 0.5 + g.ph) * 0.15 * Math.sin(k * Math.PI);
        g.sprites[i].position.set(p.x, y - 0.08, z);
        const tw = 0.82 + 0.18 * Math.sin(t * (2 + gi) + i * 1.7);
        (g.sprites[i].material as THREE.SpriteMaterial).opacity = tw;
        wp.setXYZ(i, p.x, y, z);
      });
      wp.needsUpdate = true;
    });
    for (let i = 0; i < N; i++) {
      const l = L[i];
      let y = l.y + t * l.speed;
      y = ((y + 10) % 26) - 10;
      const x = l.x + Math.sin(t * 0.2 + l.ph) * 0.4;
      pos.set(x, y, l.z);
      q.setFromAxisAngle(up, l.rot + t * 0.12);
      const fade = Math.min(1, (y + 10) / 4) * Math.min(1, (16 - y) / 5);
      scl.setScalar(l.s * Math.max(fade, 0.001));
      m4.compose(pos, q, scl);
      mesh.setMatrixAt(i, m4);
      halos[i].position.set(x, y - 0.1 * l.s, l.z);
      halos[i].scale.setScalar(2.4 * l.s);
      (halos[i].material as THREE.SpriteMaterial).opacity = 0.28 * fade;
    }
    mesh.instanceMatrix.needsUpdate = true;
    dust.rotation.y = t * 0.02;
    dust.position.y = Math.sin(t * 0.15) * 0.3;

    camera.position.x += (target.x * 0.7 - camera.position.x) * 0.04;
    camera.position.y += (-target.y * 0.35 - Math.min(window.scrollY / 500, 1.5) - camera.position.y) * 0.05;
    camera.lookAt(0, mobile ? 1.2 : 0.6, -10);
    if (composer) composer.render();
    else renderer.render(scene, camera);
  };

  const stopLoop = loop(el, frame, !!opts.reducedMotion);
  return {
    dispose() {
      stopLoop();
      stopFit();
      window.removeEventListener("pointermove", onMove);
      composer?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

// ───────────────────────── curtain lights ─────────────────────────

function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(0.07, 0.05, 0, 0.16);
  s.quadraticCurveTo(-0.07, 0.05, 0, 0);
  return new THREE.ShapeGeometry(s, 6);
}

function buildCurtain(scene: THREE.Scene, rand: () => number) {
  const grp = new THREE.Group();
  // wall + window
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshStandardMaterial({ color: "#4a2340", roughness: 0.95 }));
  wall.position.z = -0.6;
  grp.add(wall);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 3.6),
    new THREE.ShaderMaterial({
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `varying vec2 vUv; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} void main(){ vec3 a=vec3(0.003,0.002,0.012); vec3 b=vec3(0.03,0.012,0.05); vec3 c=mix(b,a,vUv.y); vec2 g=floor(vUv*vec2(260.0,200.0)); float s=step(0.996,h(g))*step(0.3,vUv.y); c+=vec3(s*0.5); gl_FragColor=vec4(c,1.0);} `,
    }),
  );
  glass.position.set(0, -0.2, -0.5);
  grp.add(glass);
  const frameMat = new THREE.MeshStandardMaterial({ color: "#1a1030", roughness: 0.7 });
  const bars: [number, number, number, number][] = [
    [0, 1.6, 4.9, 0.14], [0, -2.0, 4.9, 0.14], [-2.38, -0.2, 0.14, 3.74], [2.38, -0.2, 0.14, 3.74], [0, -0.2, 0.08, 3.6], [0, -0.2, 4.6, 0.08],
  ];
  bars.forEach(([x, y, w, h]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.2), frameMat);
    b.position.set(x, y, -0.35);
    grp.add(b);
  });
  // rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 5.6, 12), new THREE.MeshStandardMaterial({ color: "#c9a15a", metalness: 0.8, roughness: 0.3 }));
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, 2.05, 0.05);
  grp.add(rod);

  // 10 strands of bulbs and leaves
  const strands = 10;
  const bulbsPer = 12;
  const total = strands * bulbsPer;
  const bulbGeo = new THREE.SphereGeometry(0.035, 10, 8);
  const bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff0cf").multiplyScalar(2.2), toneMapped: false }), total);
  const leaves = new THREE.InstancedMesh(leafGeometry(), new THREE.MeshStandardMaterial({ color: "#4f8f3a", roughness: 0.6, side: THREE.DoubleSide, emissive: "#1d3a12" }), total * 2);
  const haloPos = new Float32Array(total * 3);
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute("position", new THREE.BufferAttribute(haloPos, 3));
  const halos = new THREE.Points(
    haloGeo,
    new THREE.PointsMaterial({ map: glowTexture(), color: "#ffcf86", size: 0.55, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }),
  );
  const lineMat = new THREE.LineBasicMaterial({ color: "#3e6b2c" });
  const lines: THREE.Line[] = [];
  const lens: number[] = [];
  for (let s = 0; s < strands; s++) {
    lens.push(3.0 + rand() * 0.9);
    const lg = new THREE.BufferGeometry().setFromPoints(Array.from({ length: bulbsPer + 1 }, () => new THREE.Vector3()));
    const line = new THREE.Line(lg, lineMat);
    lines.push(line);
    grp.add(line);
  }
  grp.add(bulbs, leaves, halos);
  scene.add(grp);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);

  return (t: number) => {
    for (let s = 0; s < strands; s++) {
      const x0 = -2.45 + (s * 4.9) / (strands - 1);
      const linePos = lines[s].geometry.attributes.position as THREE.BufferAttribute;
      linePos.setXYZ(0, x0, 2.05, 0.05);
      for (let b = 0; b < bulbsPer; b++) {
        const k = (b + 1) / bulbsPer;
        const y = 2.05 - k * lens[s];
        const sway = Math.sin(t * 0.9 + s * 0.7) * 0.06 * k * k + Math.sin(t * 1.7 + s) * 0.015 * k;
        const x = x0 + sway;
        const z = 0.05 + Math.sin(t * 0.7 + s * 1.3) * 0.04 * k;
        linePos.setXYZ(b + 1, x, y, z);
        const i = s * bulbsPer + b;
        m.compose(v.set(x, y, z), q.identity(), one);
        bulbs.setMatrixAt(i, m);
        haloPos.set([x, y, z + 0.02], i * 3);
        for (let side = 0; side < 2; side++) {
          const dir = side ? 1 : -1;
          e.set(0, side ? 0.4 : -0.4, dir * (0.9 + 0.2 * Math.sin(s + b)));
          q.setFromEuler(e);
          m.compose(v.set(x + dir * 0.02, y + 0.09, z), q, one);
          leaves.setMatrixAt(i * 2 + side, m);
        }
      }
      linePos.needsUpdate = true;
    }
    bulbs.instanceMatrix.needsUpdate = true;
    leaves.instanceMatrix.needsUpdate = true;
    haloGeo.attributes.position.needsUpdate = true;
    (halos.material as THREE.PointsMaterial).opacity = 0.34 + 0.05 * Math.sin(t * 2.3);
  };
}

export function mountCurtain(el: HTMLElement, opts: Opts = {}): Mounted {
  const rand = seeded(5);
  const renderer = makeRenderer(el, opts);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#1f0f1f");
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, -0.1, 7.6);
  scene.add(new THREE.AmbientLight("#b98aa8", 0.5));
  const warm = new THREE.PointLight("#ffc77a", 9, 12, 1.6);
  warm.position.set(0, 0.3, 1.4);
  scene.add(warm);
  const update = buildCurtain(scene, rand);
  const composer = opts.lowPower ? undefined : makeComposer(renderer, scene, camera, 0.4);
  const stopFit = fit(el, renderer, camera, composer, (w, h) => {
    camera.position.z = w / h < 0.9 ? 10.5 : 7.6;
  });
  const target = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  const stopLoop = loop(
    el,
    (t) => {
      update(t);
      camera.position.x += (target.x * 0.9 - camera.position.x) * 0.05;
      camera.position.y += (-0.1 - target.y * 0.4 - camera.position.y) * 0.05;
      camera.lookAt(0, -0.2, 0);
      if (composer) composer.render();
      else renderer.render(scene, camera);
    },
    !!opts.reducedMotion,
  );
  return {
    dispose() {
      stopLoop();
      stopFit();
      window.removeEventListener("pointermove", onMove);
      composer?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

// ───────────────────────── product stills ─────────────────────────

function goggles(scene: THREE.Scene) {
  const grp = new THREE.Group();
  const lensShape = new THREE.Shape();
  // one wide wrap-around visor with a nose notch
  lensShape.moveTo(-1.5, 0.35);
  lensShape.bezierCurveTo(-1.5, 0.75, -1.2, 0.8, -0.8, 0.8);
  lensShape.lineTo(0.8, 0.8);
  lensShape.bezierCurveTo(1.2, 0.8, 1.5, 0.75, 1.5, 0.35);
  lensShape.lineTo(1.5, -0.25);
  lensShape.bezierCurveTo(1.5, -0.6, 1.2, -0.7, 0.85, -0.7);
  lensShape.lineTo(0.45, -0.7);
  lensShape.bezierCurveTo(0.25, -0.7, 0.18, -0.35, 0, -0.35);
  lensShape.bezierCurveTo(-0.18, -0.35, -0.25, -0.7, -0.45, -0.7);
  lensShape.lineTo(-0.85, -0.7);
  lensShape.bezierCurveTo(-1.2, -0.7, -1.5, -0.6, -1.5, -0.25);
  lensShape.closePath();
  const lensGeo = new THREE.ExtrudeGeometry(lensShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 32 });
  // bend it around the face
  const p = lensGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, p.getZ(i) - x * x * 0.22);
  }
  lensGeo.computeVertexNormals();
  const lens = new THREE.Mesh(
    lensGeo,
    new THREE.MeshPhysicalMaterial({ color: "#eaf7ff", transmission: 0.95, thickness: 0.3, roughness: 0.05, ior: 1.5, clearcoat: 1, transparent: true, opacity: 1 }),
  );
  grp.add(lens);
  // soft rubber rim
  const rimPts = lensShape.getSpacedPoints(160).map((pt) => new THREE.Vector3(pt.x * 1.03, pt.y * 1.04, 0.03 - pt.x * pt.x * 0.22 * 1.06 - 0.08));
  const rim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true), 300, 0.07, 10, true), new THREE.MeshPhysicalMaterial({ color: "#d9ecf5", transmission: 0.6, roughness: 0.35, thickness: 0.2 }));
  grp.add(rim);
  // strap
  const strap = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.55, 0.05, -0.6), new THREE.Vector3(-1.75, 0.05, -1.6), new THREE.Vector3(0, 0.05, -2.6), new THREE.Vector3(1.75, 0.05, -1.6), new THREE.Vector3(1.55, 0.05, -0.6)]), 80, 0.12, 4, false),
    new THREE.MeshStandardMaterial({ color: "#3a2c7d", roughness: 0.8 }),
  );
  strap.scale.y = 2.2;
  grp.add(strap);
  grp.rotation.set(0.25, -0.45, 0.05);
  grp.position.x = -0.35;
  scene.add(grp);
}

export type StillKind = "lantern" | "lantern-pair" | "curtain" | "goggles";

/** Renders one product image into the given canvas. Used offline to make the product PNGs. */
export function renderStill(kind: StillKind, canvas: HTMLCanvasElement, size = 1200) {
  canvas.width = canvas.height = size;
  const host = document.createElement("div");
  const renderer = makeRenderer(host, {}, canvas);
  renderer.setPixelRatio(1);
  renderer.setSize(size, size, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
  const rand = seeded(kind.length * 13);
  let strength = 0.5;

  if (kind === "goggles") {
    strength = 0;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(skyDome("#d9cff7", "#efe9fd", "#fbe6d0"));
    const key = new THREE.DirectionalLight("#ffffff", 2);
    key.position.set(3, 5, 4);
    scene.add(key);
    const shadow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: "#3a2c7d", opacity: 0.18, transparent: true, depthWrite: false }));
    shadow.scale.set(5, 0.8, 1);
    shadow.position.set(0, -1.7, -0.5);
    scene.add(shadow);
    goggles(scene);
    camera.position.set(0, 0.6, 6.4);
    camera.lookAt(0, 0, -0.6);
  } else if (kind === "curtain") {
    scene.background = new THREE.Color("#1f0f1f");
    scene.add(new THREE.AmbientLight("#b98aa8", 0.5));
    const warm = new THREE.PointLight("#ffc77a", 9, 12, 1.6);
    warm.position.set(0, 0.3, 1.4);
    scene.add(warm);
    buildCurtain(scene, rand)(2.3);
    camera.position.set(0.5, -0.2, 8.2);
    camera.lookAt(0, -0.2, 0);
  } else {
    scene.add(skyDome("#0e0612", "#2c1232", "#6b2c4c"));
    const stars = starField(500, rand);
    scene.add(stars);
    const set =
      kind === "lantern"
        ? [
            { x: 0.15, y: -0.55, z: 0, s: 1.75, c: "#ff9d1e" },
            { x: -1.65, y: 1.25, z: -2.5, s: 1.1, c: "#ffb238" },
            { x: 1.85, y: 1.6, z: -3.5, s: 0.95, c: "#ff7f2a" },
          ]
        : [
            { x: -0.85, y: -0.45, z: 0, s: 1.6, c: "#ff4f8b" },
            { x: 1.2, y: 0.9, z: -1.6, s: 1.3, c: "#ff9d1e" },
          ];
    const mat = lanternMaterial();
    const geo = lanternGeometry();
    geo.setAttribute("aPhase", new THREE.Float32BufferAttribute(new Array(geo.attributes.position.count).fill(0.2), 1));
    set.forEach((l, i) => {
      const lm = mat.clone();
      lm.uniforms.uTint.value = new THREE.Color(l.c);
      lm.uniforms.uTime.value = 1.3 + i;
      const mesh = new THREE.Mesh(geo, lm);
      mesh.position.set(l.x, l.y, l.z);
      mesh.scale.setScalar(l.s);
      mesh.rotation.set(0.05 * (i - 1), i, 0.05 * (1 - i));
      scene.add(mesh);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: l.c, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.scale.setScalar(2.6 * l.s);
      halo.position.set(l.x, l.y - 0.2 * l.s, l.z);
      scene.add(halo);
      const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: "#fff1c4", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      flame.scale.set(0.5 * l.s, 0.65 * l.s, 1);
      flame.position.set(l.x, l.y - 0.58 * l.s, l.z + 0.01);
      scene.add(flame);
    });
    camera.position.set(0, 0, 7.2);
    camera.lookAt(0, 0.3, 0);
  }

  if (strength > 0) {
    const composer = makeComposer(renderer, scene, camera, strength);
    composer.setSize(size, size);
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
  return canvas;
}
