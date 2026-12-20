import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { ForwardAxis } from "@/content/intro";

/*
  Imperative Three.js timeline for the home intro. No React in here.

  1. LOAD   — fetch the real CAD export (progress 0 → 0.4)
  2. BUILD  — parts appear bottom-up: gold edge trace, then solid fill (0.4 → 1)
  3. DRIVE  — car turns to face the camera and accelerates toward it;
              headlight positions are projected to screen space for the DOM
              layer, which grows them until they flood the screen.
*/

export type HeadlightFrame = { points: { x: number; y: number }[]; intensity: number };

export type IntroCallbacks = {
  onProgress: (p: number) => void;
  onHeadlights: (frame: HeadlightFrame) => void;
  onDone: () => void;
  onError: (error: unknown) => void;
};

export type SceneOptions = {
  model: string;
  forward: ForwardAxis;
  material: "clay" | "original";
  colors: { background: string; clay: string; edge: string };
};

const BUILD_SECONDS = 4.2;
const HOLD_SECONDS = 0.5;
const DRIVE_SECONDS = 2.8;
const CAR_LENGTH = 4; // world units after normalising
const MAX_EDGE_TRIANGLES = 60_000; // skip edge tracing on very dense meshes

type Part = {
  mesh: THREE.Mesh;
  materials: THREE.Material[];
  edges?: THREE.LineSegments;
  start: number;
  restY: number;
  dropLocal: number;
};

const forwardRotation: Record<ForwardAxis, number> = {
  "+z": 0,
  "-z": Math.PI,
  "+x": -Math.PI / 2,
  "-x": Math.PI / 2,
};

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Starts the intro on `canvas`. Returns a cleanup function. */
export function startIntroScene(canvas: HTMLCanvasElement, opts: SceneOptions, cb: IntroCallbacks): () => void {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(opts.colors.background);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
  const buildCam = new THREE.Vector3(7.5, 2.6, 8.5);
  const driveCam = new THREE.Vector3(0, 1.1, 9.5);
  // Aiming below the car during the build frames it in the upper half,
  // clear of the "Loading" type; the aim rises to the car for the drive.
  const buildLook = new THREE.Vector3(0, -1.1, 0);
  const driveLook = new THREE.Vector3(0, 0.7, 0);
  const lookAt = new THREE.Vector3().copy(buildLook);

  scene.add(new THREE.HemisphereLight(0xfff6e5, 0x2e1b0e, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(5, 8, 6);
  scene.add(key);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  const car = new THREE.Group();
  scene.add(car);
  const headlights: THREE.Object3D[] = [];
  let parts: Part[] = [];
  let loadProgress = 0;
  let builtAt = 0; // performance.now() when the model finished loading
  let disposed = false;
  let finished = false;
  let raf = 0;

  new GLTFLoader().load(
    opts.model,
    (gltf) => {
      if (disposed) return;
      parts = prepare(gltf.scene);
      builtAt = performance.now();
    },
    (e) => {
      if (e.total) loadProgress = e.loaded / e.total;
    },
    (err) => !disposed && cb.onError(err),
  );

  /** Orients, centres and scales the model, swaps materials, builds the part schedule. */
  function prepare(root: THREE.Object3D): Part[] {
    const oriented = new THREE.Group();
    oriented.rotation.y = forwardRotation[opts.forward];
    oriented.add(root);
    car.add(oriented);

    oriented.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(oriented);
    const size = box.getSize(new THREE.Vector3());
    oriented.scale.setScalar(CAR_LENGTH / Math.max(size.z, size.x, 1e-6));
    oriented.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(oriented);
    const center = box.getCenter(new THREE.Vector3());
    oriented.position.set(-center.x, -box.min.y, -center.z);
    oriented.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(oriented);

    // Headlight anchors on the nose: ±30% of the width, 35% of the height.
    const w = box.max.x - box.min.x;
    const h = box.max.y - box.min.y;
    for (const side of [-1, 1]) {
      const anchor = new THREE.Object3D();
      anchor.position.set(side * w * 0.3, h * 0.35, box.max.z);
      car.add(anchor);
      headlights.push(anchor);
    }

    const meshes: THREE.Mesh[] = [];
    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh);
    });

    // Build order: bottom-up, then centre-out, so the car assembles like a build.
    const centres = new Map(meshes.map((m) => [m, new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3())]));
    meshes.sort((a, b) => {
      const ca = centres.get(a)!;
      const cb2 = centres.get(b)!;
      return ca.y - cb2.y || Math.hypot(ca.x, ca.z) - Math.hypot(cb2.x, cb2.z);
    });

    const clay = new THREE.MeshStandardMaterial({ color: opts.colors.clay, roughness: 0.55, metalness: 0.15 });
    const dropWorld = 0.8;

    return meshes.map((mesh, i) => {
      const source = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const materials = source.map((m) => {
        const next = opts.material === "clay" ? clay.clone() : m.clone();
        next.transparent = true;
        next.opacity = 0;
        return next;
      });
      mesh.material = Array.isArray(mesh.material) ? materials : materials[0];

      let edges: THREE.LineSegments | undefined;
      const triangles = (mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count) / 3;
      if (triangles < MAX_EDGE_TRIANGLES) {
        edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(mesh.geometry, 28),
          new THREE.LineBasicMaterial({ color: opts.colors.edge, transparent: true, opacity: 0 }),
        );
        mesh.add(edges);
      }

      const parentScale = mesh.parent ? mesh.parent.getWorldScale(new THREE.Vector3()).y : 1;
      return {
        mesh,
        materials,
        edges,
        start: (i / Math.max(meshes.length, 1)) * BUILD_SECONDS * 0.78,
        restY: mesh.position.y,
        dropLocal: dropWorld / (parentScale || 1),
      };
    });
  }

  const projected = new THREE.Vector3();

  function frame(now: number) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);

    // Waiting on the network: slow camera drift, progress from bytes.
    if (!builtAt) {
      cb.onProgress(loadProgress * 0.4);
      camera.position.copy(buildCam);
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
      return;
    }

    const t = (now - builtAt) / 1000;

    // BUILD
    for (const p of parts) {
      const local = t - p.start;
      const trace = clamp01(local / 0.35);
      const fill = clamp01((local - 0.25) / 0.45);
      const settle = easeOut(clamp01(local / 0.6));
      p.mesh.position.y = p.restY + (1 - settle) * p.dropLocal;
      for (const m of p.materials) m.opacity = fill;
      if (p.edges) {
        const mat = p.edges.material as THREE.LineBasicMaterial;
        mat.opacity = trace * (1 - 0.8 * clamp01((t - BUILD_SECONDS) / 0.6));
      }
      if (fill >= 1) for (const m of p.materials) m.transparent = false;
    }
    cb.onProgress(0.4 + 0.6 * clamp01(t / BUILD_SECONDS));

    // DRIVE
    const d = clamp01((t - BUILD_SECONDS - HOLD_SECONDS) / DRIVE_SECONDS);
    const turn = easeInOut(clamp01(d / 0.45));
    car.rotation.y = THREE.MathUtils.lerp(-0.75 + 0.12 * clamp01(t / BUILD_SECONDS), 0, turn);
    car.position.z = easeIn(d) * (driveCam.z - 2.2);
    const reframe = easeInOut(clamp01(d / 0.6));
    camera.position.lerpVectors(buildCam, driveCam, reframe);
    lookAt.lerpVectors(buildLook, driveLook, reframe);
    camera.lookAt(lookAt);
    renderer.render(scene, camera);

    if (d > 0) {
      const rect = canvas.getBoundingClientRect();
      const points = headlights.map((a) => {
        a.getWorldPosition(projected).project(camera);
        return { x: rect.left + ((projected.x + 1) / 2) * rect.width, y: rect.top + ((1 - projected.y) / 2) * rect.height };
      });
      cb.onHeadlights({ points, intensity: easeIn(d) });
    }

    if (d >= 1 && !finished) {
      finished = true;
      cb.onDone();
    }
  }
  raf = requestAnimationFrame(frame);

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose?.();
      const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
      mats.forEach((m) => m.dispose());
    });
    renderer.dispose();
  };
}
