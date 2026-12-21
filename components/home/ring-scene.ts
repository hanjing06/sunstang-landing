import * as THREE from "three";

/*
  WebGL ring for the home "Nine teams." chapter. No React in here.

  Each subteam photo is a plane on the inside of a cylinder with the camera at its hub, sized in
  CSS pixels so the front photo renders at true size (W × H) when the lens is off. The scene is
  drawn to a render target, then through a focal-lens pass:
    - bulge: a magnifier over the front photo, fading out toward the sides;
    - focus: photos away from the centre soften, so the front one reads as in focus.
  `lens` scales both (1 = resting look, 0 = flat and sharp, used before the zoom hand-off).
*/

export type RingScene = {
  resize: (view: { width: number; height: number }, panel: { W: number; H: number; R: number }) => void;
  /** Ring rotation in radians; panel i is in front at i * step. */
  setRotation: (rad: number) => void;
  setLens: (amount: number) => void;
  render: () => void;
  /** Index of the photo under a point in canvas CSS pixels, or -1. Accounts for the lens. */
  pick: (x: number, y: number) => number;
  dispose: () => void;
};

/** Peak magnification of the lens at its centre (0.14 → 1 / 0.86 ≈ 1.16×), and its radius in screen heights. */
const BULGE = 0.14;
const SPREAD = 0.42;
const BLUR_PX = 5;

const lensVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const lensFragment = /* glsl */ `
  uniform sampler2D tScene;
  uniform vec2 uRes;
  uniform float uLens;
  varying vec2 vUv;

  // Where this pixel samples the flat scene (shared with pick() in JS).
  vec2 lensUv(vec2 uv) {
    vec2 d = uv - 0.5;
    float aspect = uRes.x / uRes.y;
    vec2 a = vec2(d.x * aspect, d.y);
    float r2 = dot(a, a);
    // A magnifier centred on the front photo; it fades out toward the edges, so the sides keep
    // the ring's own perspective.
    float m = ${BULGE.toFixed(3)} * uLens * exp(-r2 / ${(SPREAD * SPREAD).toFixed(4)});
    return 0.5 + d * (1.0 - m);
  }

  vec4 tap(vec2 uv) {
    vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return texture2D(tScene, uv) * inside.x * inside.y;
  }

  void main() {
    vec2 uv = lensUv(vUv);
    // Focus falls off toward the sides.
    float blur = smoothstep(0.22, 0.48, abs(vUv.x - 0.5)) * ${BLUR_PX.toFixed(1)} * uLens;
    vec2 px = blur / uRes;
    vec4 c = tap(uv) * 0.2;
    c += tap(uv + vec2( px.x, 0.0)) * 0.1;
    c += tap(uv + vec2(-px.x, 0.0)) * 0.1;
    c += tap(uv + vec2(0.0,  px.y)) * 0.1;
    c += tap(uv + vec2(0.0, -px.y)) * 0.1;
    c += tap(uv + px * 0.7) * 0.1;
    c += tap(uv - px * 0.7) * 0.1;
    c += tap(uv + vec2(px.x, -px.y) * 0.7) * 0.1;
    c += tap(uv + vec2(-px.x, px.y) * 0.7) * 0.1;
    gl_FragColor = c;
    #include <colorspace_fragment>
  }
`;

export function createRingScene(canvas: HTMLCanvasElement, images: string[], onChange: () => void): RingScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 10000);
  const ring = new THREE.Group();
  scene.add(ring);

  const n = images.length;
  const step = (Math.PI * 2) / n;
  const geometry = new THREE.PlaneGeometry(1, 1);
  const loader = new THREE.TextureLoader();
  let panelAspect = 1.5;

  const panels = images.map((src, i) => {
    const material = new THREE.MeshBasicMaterial({ color: 0x2a1d14 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData.index = i;
    ring.add(mesh);
    loader.load(src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      material.map = tex;
      material.color.set(0xffffff);
      material.needsUpdate = true;
      fit(tex);
      onChange();
    });
    return { mesh, material, angle: i * step };
  });

  // object-fit: cover, centred.
  function fit(tex: THREE.Texture) {
    const img = tex.image as { width: number; height: number } | undefined;
    if (!img) return;
    const imgAspect = img.width / img.height;
    if (imgAspect > panelAspect) {
      tex.repeat.set(panelAspect / imgAspect, 1);
      tex.offset.set((1 - tex.repeat.x) / 2, 0);
    } else {
      tex.repeat.set(1, imgAspect / panelAspect);
      tex.offset.set(0, (1 - tex.repeat.y) / 2);
    }
  }

  const target = new THREE.WebGLRenderTarget(1, 1, { colorSpace: THREE.LinearSRGBColorSpace });
  const lens = new THREE.ShaderMaterial({
    uniforms: { tScene: { value: target.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uLens: { value: 1 } },
    vertexShader: lensVertex,
    fragmentShader: lensFragment,
    transparent: true,
    premultipliedAlpha: true,
  });
  const quadScene = new THREE.Scene();
  const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lens));

  let size = { width: 1, height: 1 };

  function resize(view: { width: number; height: number }, p: { W: number; H: number; R: number }) {
    size = view;
    renderer.setSize(view.width, view.height, false);
    const dpr = renderer.getPixelRatio();
    target.setSize(Math.round(view.width * dpr), Math.round(view.height * dpr));
    lens.uniforms.uRes.value.set(view.width, view.height);
    // Front photo at distance R renders at its CSS size.
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(view.height / 2 / p.R));
    camera.aspect = view.width / view.height;
    camera.updateProjectionMatrix();
    panelAspect = p.W / p.H;
    for (const { mesh, material, angle } of panels) {
      mesh.scale.set(p.W, p.H, 1);
      mesh.position.set(p.R * Math.sin(angle), 0, -p.R * Math.cos(angle));
      mesh.rotation.y = -angle;
      if (material.map) fit(material.map);
    }
  }

  function render() {
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(quadScene, quadCamera);
  }

  // Same mapping as lensUv() in the shader.
  function lensUv(u: number, v: number) {
    const amount = lens.uniforms.uLens.value as number;
    const aspect = size.width / size.height;
    const dx = u - 0.5;
    const dy = v - 0.5;
    const r2 = (dx * aspect) ** 2 + dy ** 2;
    const m = BULGE * amount * Math.exp(-r2 / (SPREAD * SPREAD));
    return { u: 0.5 + dx * (1 - m), v: 0.5 + dy * (1 - m) };
  }

  const raycaster = new THREE.Raycaster();
  function pick(x: number, y: number) {
    const uv = lensUv(x / size.width, 1 - y / size.height);
    raycaster.setFromCamera(new THREE.Vector2(uv.u * 2 - 1, uv.v * 2 - 1), camera);
    const hit = raycaster.intersectObjects(ring.children, false)[0];
    return hit ? (hit.object.userData.index as number) : -1;
  }

  return {
    resize,
    setRotation: (rad) => {
      ring.rotation.y = rad;
    },
    setLens: (amount) => {
      lens.uniforms.uLens.value = amount;
    },
    render,
    pick,
    dispose: () => {
      for (const { material } of panels) {
        material.map?.dispose();
        material.dispose();
      }
      geometry.dispose();
      lens.dispose();
      target.dispose();
      renderer.dispose();
    },
  };
}
