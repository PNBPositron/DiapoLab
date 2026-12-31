import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { ThreeSlideTransition } from "./motion-catalog";
import {
  isLightColor,
  resolveThreeScene,
  type ThreeSceneConfig,
  type ThreeScenePreset,
} from "./three-scene";

export type StageTheme = "studio-dark" | "studio-light";
export type StageCameraPreset = "front" | "hero" | "low";

export type ThreeStageCallbacks = {
  onProgress?: (progress: number) => void;
  onTransitionComplete?: () => void;
};

// Module-scope scratch math objects — zero allocations inside tick().
const _vec3A = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _colorTmp = new THREE.Color();

export function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl = (probeCanvas.getContext("webgl2") ??
      probeCanvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return true;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rawRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : "";
    const isSoftware = /SwiftShader|llvmpipe|Software Rasterizer|WARP/i.test(rawRenderer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return isSoftware;
  } catch {
    return true;
  }
}

/**
 * C2-continuous quintic smootherstep blended slightly toward sine ease-in-out
 * for silky velocity ramp-up and feather-soft settle with zero jerk at t=0 or t=1.
 */
function cinemaEase(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  const quintic = x * x * x * (x * (x * 6 - 15) + 10);
  const sine = 0.5 - 0.5 * Math.cos(Math.PI * x);
  return quintic * 0.72 + sine * 0.28;
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function blendColor(baseHex: string, accentHex: string, accentMix: number): THREE.Color {
  const base = new THREE.Color(baseHex);
  const accent = new THREE.Color(accentHex);
  return base.lerp(accent, accentMix);
}

/**
 * Paints a soft photographic studio cyclorama backdrop so the background
 * has gentle tonal falloff instead of a flat solid color.
 */
function paintCycloramaCanvas(
  canvas: HTMLCanvasElement,
  bgHex: string,
  accentHex: string,
  isLightBg: boolean,
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const base = new THREE.Color(bgHex);
  const accent = new THREE.Color(accentHex);
  const lift = base
    .clone()
    .lerp(accent, isLightBg ? 0.03 : 0.05)
    .offsetHSL(0, -0.02, isLightBg ? 0.04 : 0.075);
  const edge = base.clone().offsetHSL(0, 0, isLightBg ? -0.055 : -0.035);

  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  vGrad.addColorStop(0, `#${edge.getHexString()}`);
  vGrad.addColorStop(0.56, `#${base.getHexString()}`);
  vGrad.addColorStop(1, `#${edge.getHexString()}`);
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  // Broad soft studio sweep behind the center frame
  const radial = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.04, w * 0.5, h * 0.5, w * 0.62);
  const lr = Math.round(lift.r * 255);
  const lg = Math.round(lift.g * 255);
  const lb = Math.round(lift.b * 255);
  radial.addColorStop(0, `rgba(${lr}, ${lg}, ${lb}, ${isLightBg ? 0.85 : 0.9})`);
  radial.addColorStop(0.6, `rgba(${lr}, ${lg}, ${lb}, ${isLightBg ? 0.25 : 0.3})`);
  radial.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, w, h);
}

function paintStudioFloorCanvas(
  canvas: HTMLCanvasElement,
  preset: ThreeScenePreset,
  floorHex: string,
  accentHex: string,
  isLightBg: boolean,
) {
  const size = canvas.width;
  const half = size / 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const base = new THREE.Color(floorHex);
  const accent = new THREE.Color(accentHex);
  const center = base
    .clone()
    .lerp(accent, 0.03)
    .offsetHSL(0, 0, isLightBg ? 0.035 : 0.055);
  const mid = base.clone();
  const edge = base.clone().offsetHSL(0, 0, isLightBg ? -0.04 : -0.045);

  const grad = ctx.createRadialGradient(half, half, 12, half, half, size * 0.5);
  grad.addColorStop(0, `#${center.getHexString()}`);
  grad.addColorStop(0.58, `#${mid.getHexString()}`);
  grad.addColorStop(1, `#${edge.getHexString()}`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle mineral / micro-cement surface grain so the floor feels matte and physical
  const img = ctx.getImageData(0, 0, size, size);
  const data = img.data;
  const rand = seededRand(preset.length * 137 + 42);
  const grainAmp = isLightBg ? 6.5 : 5.5;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * grainAmp;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);

  // Whisper-quiet architectural surface seams (no glowing neon rings or HUD reticles)
  const seamRgb = isLightBg ? "42, 44, 48" : "215, 212, 206";
  if (preset === "grid") {
    const step = 64;
    ctx.strokeStyle = `rgba(${seamRgb}, ${isLightBg ? 0.085 : 0.075})`;
    ctx.lineWidth = 1;
    for (let p = step; p < size; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
  } else if (preset === "monolith") {
    ctx.strokeStyle = `rgba(${seamRgb}, ${isLightBg ? 0.08 : 0.07})`;
    ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      const x = half + i * 74;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  } else if (preset === "orbit") {
    ctx.strokeStyle = `rgba(${seamRgb}, ${isLightBg ? 0.09 : 0.085})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(half, half, 138, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size * 0.49);
    grad.addColorStop(0, "rgba(12, 13, 15, 0.46)");
    grad.addColorStop(0.42, "rgba(12, 13, 15, 0.2)");
    grad.addColorStop(0.76, "rgba(12, 13, 15, 0.05)");
    grad.addColorStop(1, "rgba(12, 13, 15, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRoundedFrameShape(
  w: number,
  h: number,
  radius: number,
  holeInset: number,
): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw * 0.4, hh * 0.4);
  const outer = new THREE.Shape();
  outer.moveTo(-hw + r, -hh);
  outer.lineTo(hw - r, -hh);
  outer.quadraticCurveTo(hw, -hh, hw, -hh + r);
  outer.lineTo(hw, hh - r);
  outer.quadraticCurveTo(hw, hh, hw - r, hh);
  outer.lineTo(-hw + r, hh);
  outer.quadraticCurveTo(-hw, hh, -hw, hh - r);
  outer.lineTo(-hw, -hh + r);
  outer.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const iw = Math.max(0.2, hw - holeInset);
  const ih = Math.max(0.2, hh - holeInset);
  const ir = Math.max(0.02, r - holeInset * 0.5);
  const hole = new THREE.Path();
  hole.moveTo(-iw + ir, -ih);
  hole.lineTo(iw - ir, -ih);
  hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
  hole.lineTo(iw, ih - ir);
  hole.quadraticCurveTo(iw, ih, iw - ir, ih);
  hole.lineTo(-iw + ir, ih);
  hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
  hole.lineTo(-iw, -ih + ir);
  hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
  outer.holes.push(hole);
  return outer;
}

type SlideAssembly = {
  group: THREE.Group;
  faceMaterial: THREE.MeshStandardMaterial;
  chassisMaterial: THREE.MeshStandardMaterial;
  bezelMaterial: THREE.MeshStandardMaterial;
  backMaterial: THREE.MeshStandardMaterial;
  bracketMaterial: THREE.MeshStandardMaterial;
  dispose: () => void;
};

/**
 * Builds a clean architectural unibody display panel:
 *  1. Slim beveled anodized outer frame (ExtrudeGeometry)
 *  2. Matte recessed inner bezel (roughness delta >= 0.50)
 *  3. Whisper-thin satin metallic hairline inlay trim
 *  4. Recessed slide display face (faithful color, gentle self-illumination)
 *  5. Machined rear backing plate + central mounting cleat for clean 3D flips
 */
function createSlideAssembly(
  slideW: number,
  slideH: number,
  texture: THREE.CanvasTexture,
  config: ThreeSceneConfig,
): SlideAssembly {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const isDark = !isLightColor(config.bgColor);

  const frameBorder = 0.068;
  const outerW = slideW + frameBorder * 2;
  const outerH = slideH + frameBorder * 2;

  // 1. Slim beveled anodized outer chassis (front face at z = +0.042, inner hole half = slideW/2 + 0.026)
  const outerShape = createRoundedFrameShape(outerW, outerH, 0.065, 0.042);
  const chassisGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 8,
  });
  chassisGeo.translate(0, 0, -0.03);
  const chassisMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(config.frameColor),
    metalness: 0.58,
    roughness: 0.34,
  });
  const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
  chassisMesh.castShadow = true;
  chassisMesh.receiveShadow = true;
  group.add(chassisMesh);
  disposables.push(chassisGeo, chassisMat);

  // 2. Matte recessed inner bezel (front at z = +0.026, tightly frames the slide edge)
  const bezelShape = createRoundedFrameShape(slideW + 0.064, slideH + 0.064, 0.04, 0.036);
  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 0.034,
    bevelEnabled: false,
    curveSegments: 6,
  });
  bezelGeo.translate(0, 0, -0.008);
  const bezelColor = new THREE.Color(config.frameColor).multiplyScalar(0.42);
  const bezelMat = new THREE.MeshStandardMaterial({
    color: bezelColor,
    metalness: 0.08,
    roughness: 0.84,
  });
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  group.add(bezelMesh);
  disposables.push(bezelGeo, bezelMat);

  // 3. Whisper-thin satin inlay collar visible inside the chassis bevel (front at z = +0.031)
  const trimShape = createRoundedFrameShape(slideW + 0.032, slideH + 0.032, 0.026, 0.01);
  const trimGeo = new THREE.ExtrudeGeometry(trimShape, {
    depth: 0.007,
    bevelEnabled: false,
    curveSegments: 6,
  });
  trimGeo.translate(0, 0, 0.024);
  const trimMat = new THREE.MeshStandardMaterial({
    color: blendColor(config.frameColor, config.accentColor, 0.34),
    metalness: 0.72,
    roughness: 0.3,
  });
  const trimMesh = new THREE.Mesh(trimGeo, trimMat);
  group.add(trimMesh);
  disposables.push(trimGeo, trimMat);

  // 4. Recessed slide display face (at z = +0.02)
  const faceGeo = new THREE.PlaneGeometry(slideW, slideH);
  const faceMat = new THREE.MeshStandardMaterial({
    map: texture,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: isDark ? 0.28 : 0.18,
    roughness: 0.5,
    metalness: 0.02,
  });
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.position.z = 0.02;
  faceMesh.receiveShadow = true;
  group.add(faceMesh);
  disposables.push(faceGeo, faceMat);

  // 5. Rear machined backing slate + recessed mounting cleat
  const backGeo = new THREE.BoxGeometry(slideW + 0.04, slideH + 0.04, 0.028);
  const backColor = new THREE.Color(config.frameColor).multiplyScalar(0.72);
  const backMat = new THREE.MeshStandardMaterial({
    color: backColor,
    metalness: 0.36,
    roughness: 0.62,
  });
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -0.022;
  backMesh.castShadow = true;
  group.add(backMesh);
  disposables.push(backGeo, backMat);

  const cleatGeo = new THREE.BoxGeometry(slideW * 0.28, slideH * 0.28, 0.018);
  const cleatMesh = new THREE.Mesh(cleatGeo, bezelMat);
  cleatMesh.position.z = -0.045;
  group.add(cleatMesh);
  disposables.push(cleatGeo);

  return {
    group,
    faceMaterial: faceMat,
    chassisMaterial: chassisMat,
    bezelMaterial: bezelMat,
    backMaterial: backMat,
    bracketMaterial: trimMat,
    dispose: () => {
      for (const d of disposables) d.dispose();
    },
  };
}

export class ThreeSlideStage {
  readonly isSoftwareGl: boolean;
  private container: HTMLElement;
  private sceneConfig: ThreeSceneConfig;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private envRenderTarget: THREE.WebGLRenderTarget;
  private outgoingTex: THREE.CanvasTexture;
  private incomingTex: THREE.CanvasTexture;
  private bgCanvas: HTMLCanvasElement;
  private bgTex: THREE.CanvasTexture;
  private floorCanvas: HTMLCanvasElement;
  private floorTex: THREE.CanvasTexture;
  private shadowTex: THREE.CanvasTexture;

  private hemiLight: THREE.HemisphereLight;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private backAccentLight: THREE.PointLight;

  private floorMesh: THREE.Mesh;
  private shadowMesh: THREE.Mesh;
  private shadowMat: THREE.MeshBasicMaterial;
  private pedestalGroup: THREE.Group;
  private plinthMat!: THREE.MeshStandardMaterial;
  private ringMat!: THREE.MeshStandardMaterial;

  // Dedicated procedural architectural backdrop groups toggled by preset
  private gyroGroup!: THREE.Group;
  private gyroRings: THREE.Mesh[] = [];
  private gyroMat!: THREE.MeshStandardMaterial;

  private pylonGroup!: THREE.Group;
  private pylonMesh!: THREE.InstancedMesh;
  private pylonCapMesh!: THREE.InstancedMesh;
  private pylonBodyMat!: THREE.MeshStandardMaterial;
  private pylonCapMat!: THREE.MeshStandardMaterial;

  private monolithGroup!: THREE.Group;
  private monolithBodyMat!: THREE.MeshStandardMaterial;
  private monolithStripMat!: THREE.MeshStandardMaterial;

  private dunesGroup!: THREE.Group;
  private dunesMat!: THREE.MeshStandardMaterial;
  private horizonHaloMat!: THREE.MeshStandardMaterial;

  private auroraGroup!: THREE.Group;
  private auroraMeshes: THREE.Mesh[] = [];
  private auroraMat!: THREE.MeshStandardMaterial;

  private crystalsGroup!: THREE.Group;
  private crystalShards: THREE.Mesh[] = [];
  private crystalMat!: THREE.MeshStandardMaterial;

  private stageRig: THREE.Group;
  private outgoingPanel: SlideAssembly;
  private incomingPanel: SlideAssembly;
  private motes: THREE.InstancedMesh;
  private moteMat: THREE.MeshStandardMaterial;
  private moteCount = 26;
  private moteAngles: Float32Array;
  private moteRadii: Float32Array;
  private moteHeights: Float32Array;
  private moteSpeeds: Float32Array;

  private disposables: Array<{ dispose: () => void }> = [];
  private resizeObserver: ResizeObserver;

  private transitionKind: ThreeSlideTransition = "3d-cube";
  private transitionDir: 1 | -1 = 1;
  private slideAspect = 16 / 9;
  private slideW = 3.55;
  private slideH = 2.0;

  private animDuration = 1.25;
  private animElapsed = 0;
  private playing = false;
  private loopContinuously = false;
  private completedNotified = false;
  private callbacks: ThreeStageCallbacks;

  // Interactive camera orbit state (damped towards target)
  private orbitYaw = 0;
  private orbitPitch = 0;
  private targetYaw = 0;
  private targetPitch = 0;
  private orbitZoom = 1;
  private targetZoom = 1;
  private dragging = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private interactive = false;

  // Smooth damped camera dolly & micro-motion
  private cameraDolly = 0;
  private targetCameraDolly = 0;

  // Frame pacing & coalesced demand rendering
  private disposed = false;
  private rafId = 0;
  private timerId = 0;
  private lastFrameMs = 0;
  private skipNextDt = true;
  private renderQueued = false;
  private idleSpinTime = 0;

  constructor(
    container: HTMLElement,
    outgoingCanvas: HTMLCanvasElement,
    incomingCanvas: HTMLCanvasElement,
    aspectRatio: number,
    theme: StageTheme = "studio-dark",
    callbacks: ThreeStageCallbacks = {},
    initialSceneConfig?: Partial<ThreeSceneConfig> | null,
  ) {
    this.container = container;
    this.sceneConfig = resolveThreeScene(initialSceneConfig, theme === "studio-light");
    this.callbacks = callbacks;
    this.slideAspect = Math.max(0.45, Math.min(2.6, aspectRatio || 16 / 9));
    this.slideH = 2.05;
    this.slideW = this.slideH * this.slideAspect;
    if (this.slideW > 3.85) {
      this.slideW = 3.85;
      this.slideH = this.slideW / this.slideAspect;
    }

    this.isSoftwareGl = detectSoftwareWebGL();
    const isLight = isLightColor(this.sceneConfig.bgColor);

    const width = Math.max(2, container.clientWidth);
    const height = Math.max(2, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const dom = this.renderer.domElement;
    dom.style.width = "100%";
    dom.style.height = "100%";
    dom.style.display = "block";
    dom.style.touchAction = "none";
    container.appendChild(dom);

    this.scene = new THREE.Scene();
    this.bgCanvas = document.createElement("canvas");
    this.bgCanvas.width = 512;
    this.bgCanvas.height = 512;
    paintCycloramaCanvas(
      this.bgCanvas,
      this.sceneConfig.bgColor,
      this.sceneConfig.accentColor,
      isLight,
    );
    this.bgTex = new THREE.CanvasTexture(this.bgCanvas);
    this.bgTex.colorSpace = THREE.SRGBColorSpace;
    this.bgTex.needsUpdate = true;
    this.scene.background = this.bgTex;
    this.disposables.push(this.bgTex);
    this.scene.fog = new THREE.FogExp2(this.sceneConfig.bgColor, isLight ? 0.032 : 0.042);

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    this.camera.position.set(0, 0.16, 4.45);
    this.camera.lookAt(0, 0, 0);

    // Subtle studio IBL environment
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.06);
    this.scene.environment = this.envRenderTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Photographic softbox key + neutral hemisphere fill + restrained edge rim & sweep wash
    this.hemiLight = new THREE.HemisphereLight(
      isLight ? 0xffffff : 0xeef1f5,
      isLight ? 0xd4cfc7 : 0x2a2c30,
      isLight ? 0.96 : 0.8,
    );
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff6ea, isLight ? 1.7 : 1.9);
    this.keyLight.position.set(3.8, 5.6, 5.2);
    if (!this.isSoftwareGl) {
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(1024, 1024);
      this.keyLight.shadow.radius = 4;
      this.keyLight.shadow.bias = -0.0005;
      this.keyLight.shadow.normalBias = 0.025;
      this.keyLight.shadow.camera.near = 1;
      this.keyLight.shadow.camera.far = 16;
      this.keyLight.shadow.camera.left = -4.5;
      this.keyLight.shadow.camera.right = 4.5;
      this.keyLight.shadow.camera.top = 3.5;
      this.keyLight.shadow.camera.bottom = -3;
    }
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(
      blendColor("#f4f3ef", this.sceneConfig.accentColor, 0.18),
      0.72,
    );
    this.rimLight.position.set(-4.4, 2.8, -3.6);
    this.scene.add(this.rimLight);

    this.backAccentLight = new THREE.PointLight(
      blendColor("#f5f1eb", this.sceneConfig.accentColor, 0.22),
      isLight ? 0.5 : 0.95,
      15,
      1.6,
    );
    this.backAccentLight.position.set(0, 1.5, -3.8);
    this.scene.add(this.backAccentLight);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    // Matte architectural studio floor + soft contact shadow
    const floorY = -this.slideH * 0.64 - 0.16;
    this.floorCanvas = document.createElement("canvas");
    this.floorCanvas.width = 512;
    this.floorCanvas.height = 512;
    paintStudioFloorCanvas(
      this.floorCanvas,
      this.sceneConfig.scenePreset,
      this.sceneConfig.floorColor,
      this.sceneConfig.accentColor,
      isLight,
    );
    this.floorTex = new THREE.CanvasTexture(this.floorCanvas);
    this.floorTex.colorSpace = THREE.SRGBColorSpace;
    this.floorTex.anisotropy = maxAniso;
    this.floorTex.needsUpdate = true;

    const floorGeo = new THREE.CircleGeometry(12, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      map: this.floorTex,
      roughness: 0.9,
      metalness: 0.03,
    });
    this.floorMesh = new THREE.Mesh(floorGeo, floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = floorY;
    this.floorMesh.receiveShadow = true;
    this.scene.add(this.floorMesh);
    this.disposables.push(floorGeo, floorMat, this.floorTex);

    this.shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(this.slideW * 1.48, 2.25);
    this.shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isLight ? 0.28 : 0.62,
    });
    this.shadowMesh = new THREE.Mesh(shadowGeo, this.shadowMat);
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.shadowMesh.position.y = floorY + 0.004;
    this.scene.add(this.shadowMesh);
    this.disposables.push(shadowGeo, this.shadowMat, this.shadowTex);

    // Matte stone exhibition plinth beneath the floating slides
    this.pedestalGroup = this.buildPedestal(floorY + 0.008, this.sceneConfig);
    this.scene.add(this.pedestalGroup);

    // Build grounded procedural architectural backdrop groups
    this.buildGyroGroup(this.sceneConfig);
    this.buildCyberPylons(floorY, this.sceneConfig);
    this.buildMonoliths(floorY, this.sceneConfig);
    this.buildSunsetDunes(floorY, this.sceneConfig);
    this.buildAuroraRibbons(floorY, this.sceneConfig);
    this.buildPrismCrystals(floorY, this.sceneConfig);

    // Slide CanvasTextures
    this.outgoingTex = this.makeSlideTexture(outgoingCanvas, maxAniso);
    this.incomingTex = this.makeSlideTexture(incomingCanvas, maxAniso);

    // Stage Rig & clean unibody slide assemblies
    this.stageRig = new THREE.Group();
    this.scene.add(this.stageRig);

    this.outgoingPanel = createSlideAssembly(
      this.slideW,
      this.slideH,
      this.outgoingTex,
      this.sceneConfig,
    );
    this.incomingPanel = createSlideAssembly(
      this.slideW,
      this.slideH,
      this.incomingTex,
      this.sceneConfig,
    );
    this.stageRig.add(this.outgoingPanel.group, this.incomingPanel.group);

    // Subtle matte ambient dust motes (zero glowing octahedron shards)
    const moteGeo = new THREE.SphereGeometry(0.014, 6, 4);
    this.moteMat = new THREE.MeshStandardMaterial({
      color: blendColor(isLight ? "#6e6b65" : "#d8d3c9", this.sceneConfig.accentColor, 0.2),
      metalness: 0.05,
      roughness: 0.92,
      transparent: true,
      opacity: isLight ? 0.22 : 0.28,
      depthWrite: false,
    });
    this.motes = new THREE.InstancedMesh(moteGeo, this.moteMat, this.moteCount);
    this.motes.frustumCulled = false;
    this.moteAngles = new Float32Array(this.moteCount);
    this.moteRadii = new Float32Array(this.moteCount);
    this.moteHeights = new Float32Array(this.moteCount);
    this.moteSpeeds = new Float32Array(this.moteCount);
    const moteRand = seededRand(907);
    for (let i = 0; i < this.moteCount; i++) {
      this.moteAngles[i] = moteRand() * Math.PI * 2;
      this.moteRadii[i] = 2.6 + moteRand() * 1.9;
      this.moteHeights[i] = (moteRand() - 0.5) * 2.2;
      this.moteSpeeds[i] = 0.05 + moteRand() * 0.055;
    }
    this.updateMotes(0);
    this.motes.computeBoundingSphere();
    this.scene.add(this.motes);
    this.disposables.push(moteGeo, this.moteMat);

    // Resize handling
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // Pointer interaction for interactive orbit/inspect
    dom.addEventListener("pointerdown", this.onPointerDown);
    dom.addEventListener("dblclick", this.onDoubleClick);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    dom.addEventListener("wheel", this.onWheel, { passive: false });

    this.applySceneVisibilityAndLighting();
    this.applyTransitionPose(0);

    // Pre-warm shaders on GPU so frame 1 plays without shader compilation hitching
    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.requestRender();
  }

  private buildPedestal(yBase: number, config: ThreeSceneConfig): THREE.Group {
    const group = new THREE.Group();
    const isLight = isLightColor(config.bgColor);
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(1.48, 0),
      new THREE.Vector2(1.45, 0.036),
      new THREE.Vector2(1.22, 0.04),
      new THREE.Vector2(1.19, 0.072),
      new THREE.Vector2(0.01, 0.072),
    ];
    const plinthGeo = new THREE.LatheGeometry(pts, 64);
    this.plinthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.floorColor).offsetHSL(0, 0, isLight ? -0.04 : 0.045),
      metalness: 0.04,
      roughness: 0.88,
    });
    const plinth = new THREE.Mesh(plinthGeo, this.plinthMat);
    plinth.position.y = yBase;
    plinth.receiveShadow = true;
    group.add(plinth);

    // Restrained non-emissive satin metal collar
    const ringGeo = new THREE.TorusGeometry(1.22, 0.006, 12, 80);
    this.ringMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.frameColor, config.accentColor, 0.42),
      metalness: 0.78,
      roughness: 0.34,
    });
    const ring = new THREE.Mesh(ringGeo, this.ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = yBase + 0.058;
    group.add(ring);

    this.disposables.push(plinthGeo, this.plinthMat, ringGeo, this.ringMat);
    return group;
  }

  private buildGyroGroup(config: ThreeSceneConfig) {
    this.gyroGroup = new THREE.Group();
    this.gyroGroup.position.set(0, 0.08, -1.25);
    this.gyroMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.frameColor, config.accentColor, 0.48),
      metalness: 0.82,
      roughness: 0.34,
    });
    this.disposables.push(this.gyroMat);

    const specs = [
      { r: 2.95, tube: 0.008, rx: Math.PI * 0.42, ry: 0.22 },
      { r: 3.45, tube: 0.01, rx: -Math.PI * 0.26, ry: -0.32 },
      { r: 4.0, tube: 0.007, rx: Math.PI * 0.5, ry: 0.48 },
    ];
    for (const s of specs) {
      const geo = new THREE.TorusGeometry(s.r, s.tube, 14, 108);
      const mesh = new THREE.Mesh(geo, this.gyroMat);
      mesh.rotation.set(s.rx, s.ry, 0);
      this.gyroRings.push(mesh);
      this.gyroGroup.add(mesh);
      this.disposables.push(geo);
    }
    this.scene.add(this.gyroGroup);
  }

  private buildCyberPylons(floorY: number, config: ThreeSceneConfig) {
    // Fluted matte architectural columns grounded flush on the floor (no neon caps)
    this.pylonGroup = new THREE.Group();
    const count = 8;
    const bodyGeo = new THREE.CylinderGeometry(0.14, 0.16, 2.8, 12);
    const capGeo = new THREE.CylinderGeometry(0.165, 0.165, 0.08, 12);
    this.pylonBodyMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.floorColor, config.frameColor, 0.35),
      metalness: 0.04,
      roughness: 0.88,
    });
    this.pylonCapMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.frameColor, config.accentColor, 0.28),
      metalness: 0.42,
      roughness: 0.52,
    });
    this.pylonMesh = new THREE.InstancedMesh(bodyGeo, this.pylonBodyMat, count);
    this.pylonCapMesh = new THREE.InstancedMesh(capGeo, this.pylonCapMat, count);
    this.pylonMesh.frustumCulled = false;
    this.pylonCapMesh.frustumCulled = false;
    this.pylonMesh.castShadow = !this.isSoftwareGl;
    this.pylonMesh.receiveShadow = true;

    for (let i = 0; i < count; i++) {
      const angle = Math.PI + (i / (count - 1) - 0.5) * Math.PI * 0.92;
      const radius = 5.15;
      const scaleH = 0.85 + (i % 2) * 0.18;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - 0.9;
      const h = 2.8 * scaleH;

      _dummy.position.set(x, floorY + h / 2, z);
      _dummy.rotation.set(0, angle, 0);
      _dummy.scale.set(1, scaleH, 1);
      _dummy.updateMatrix();
      this.pylonMesh.setMatrixAt(i, _dummy.matrix);

      _dummy.position.set(x, floorY + h + 0.04, z);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      this.pylonCapMesh.setMatrixAt(i, _dummy.matrix);
    }
    this.pylonMesh.instanceMatrix.needsUpdate = true;
    this.pylonCapMesh.instanceMatrix.needsUpdate = true;
    this.pylonGroup.add(this.pylonMesh, this.pylonCapMesh);
    this.scene.add(this.pylonGroup);
    this.disposables.push(bodyGeo, capGeo, this.pylonBodyMat, this.pylonCapMat);
  }

  private buildMonoliths(floorY: number, config: ThreeSceneConfig) {
    // Flanking stepped stone gallery piers (no neon light strips)
    this.monolithGroup = new THREE.Group();
    const pillarGeo = new THREE.BoxGeometry(0.46, 3.25, 0.52);
    const baseGeo = new THREE.BoxGeometry(0.62, 0.16, 0.68);
    this.monolithBodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.frameColor).multiplyScalar(0.64),
      metalness: 0.05,
      roughness: 0.88,
    });
    this.monolithStripMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.floorColor, config.accentColor, 0.25),
      metalness: 0.22,
      roughness: 0.72,
    });

    const placements = [
      { x: -3.25, z: -2.4, ry: 0.24, sy: 0.88 },
      { x: -4.45, z: -3.75, ry: 0.36, sy: 1.08 },
      { x: 3.25, z: -2.4, ry: -0.24, sy: 0.88 },
      { x: 4.45, z: -3.75, ry: -0.36, sy: 1.08 },
    ];
    for (const p of placements) {
      const col = new THREE.Group();
      const base = new THREE.Mesh(baseGeo, this.monolithStripMat);
      base.position.y = 0.08;
      base.receiveShadow = true;
      col.add(base);

      const h = 3.25 * p.sy;
      const body = new THREE.Mesh(pillarGeo, this.monolithBodyMat);
      body.scale.set(1, p.sy, 1);
      body.position.y = 0.16 + h / 2;
      body.castShadow = !this.isSoftwareGl;
      body.receiveShadow = true;
      col.add(body);

      col.position.set(p.x, floorY, p.z);
      col.rotation.y = p.ry;
      this.monolithGroup.add(col);
    }
    this.scene.add(this.monolithGroup);
    this.disposables.push(pillarGeo, baseGeo, this.monolithBodyMat, this.monolithStripMat);
  }

  private buildSunsetDunes(floorY: number, config: ThreeSceneConfig) {
    // Smooth curved plaster cyclorama wall + quiet brushed-metal backdrop arch
    this.dunesGroup = new THREE.Group();

    const wallGeo = new THREE.CylinderGeometry(
      6.8,
      6.8,
      5.2,
      64,
      1,
      true,
      Math.PI * 0.62,
      Math.PI * 0.76,
    );
    this.dunesMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.floorColor).offsetHSL(0, 0, 0.025),
      metalness: 0.02,
      roughness: 0.94,
      side: THREE.BackSide,
    });
    const wallMesh = new THREE.Mesh(wallGeo, this.dunesMat);
    wallMesh.position.set(0, floorY + 2.55, 0.35);
    wallMesh.receiveShadow = true;
    this.dunesGroup.add(wallMesh);

    const haloGeo = new THREE.TorusGeometry(2.95, 0.022, 16, 96, Math.PI * 1.06);
    this.horizonHaloMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.frameColor, config.accentColor, 0.58),
      metalness: 0.84,
      roughness: 0.3,
    });
    const haloMesh = new THREE.Mesh(haloGeo, this.horizonHaloMat);
    haloMesh.position.set(0, floorY + 0.08, -3.9);
    haloMesh.rotation.z = -Math.PI * 0.03;
    this.dunesGroup.add(haloMesh);

    this.scene.add(this.dunesGroup);
    this.disposables.push(wallGeo, haloGeo, this.dunesMat, this.horizonHaloMat);
  }

  private buildAuroraRibbons(floorY: number, config: ThreeSceneConfig) {
    // Tall architectural frosted-glass scrim fins standing behind the stage
    this.auroraGroup = new THREE.Group();
    this.auroraMat = new THREE.MeshStandardMaterial({
      color: blendColor("#f4f7f8", config.accentColor, 0.24),
      roughness: 0.42,
      metalness: 0.08,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.disposables.push(this.auroraMat);

    const finGeo = new THREE.BoxGeometry(0.95, 4.4, 0.05);
    this.disposables.push(finGeo);

    const finConfigs = [
      { x: -3.55, z: -3.6, ry: 0.32, hScale: 0.92 },
      { x: -1.85, z: -4.25, ry: 0.16, hScale: 1.06 },
      { x: 0.0, z: -4.6, ry: 0, hScale: 1.12 },
      { x: 1.85, z: -4.25, ry: -0.16, hScale: 1.06 },
      { x: 3.55, z: -3.6, ry: -0.32, hScale: 0.92 },
    ];
    for (const fc of finConfigs) {
      const mesh = new THREE.Mesh(finGeo, this.auroraMat);
      const h = 4.4 * fc.hScale;
      mesh.scale.set(1, fc.hScale, 1);
      mesh.position.set(fc.x, floorY + h / 2, fc.z);
      mesh.rotation.y = fc.ry;
      this.auroraMeshes.push(mesh);
      this.auroraGroup.add(mesh);
    }
    this.scene.add(this.auroraGroup);
  }

  private buildPrismCrystals(floorY: number, config: ThreeSceneConfig) {
    // Grounded sculptural travertine / matte ceramic gallery plinth blocks
    this.crystalsGroup = new THREE.Group();
    const blockGeo = new THREE.BoxGeometry(0.68, 1, 0.56);
    this.crystalMat = new THREE.MeshStandardMaterial({
      color: blendColor(config.floorColor, config.accentColor, 0.12),
      metalness: 0.02,
      roughness: 0.9,
    });
    this.disposables.push(blockGeo, this.crystalMat);

    const blocks = [
      { x: -3.55, z: -2.6, sx: 1.0, sy: 1.45, sz: 1.0, ry: 0.12 },
      { x: -2.65, z: -3.45, sx: 1.25, sy: 2.35, sz: 0.95, ry: -0.06 },
      { x: -1.4, z: -4.05, sx: 1.4, sy: 1.05, sz: 1.1, ry: 0.04 },
      { x: 1.65, z: -4.15, sx: 1.15, sy: 2.05, sz: 0.9, ry: -0.05 },
      { x: 2.95, z: -3.25, sx: 1.35, sy: 1.25, sz: 1.05, ry: 0.08 },
      { x: 3.85, z: -2.45, sx: 0.95, sy: 1.8, sz: 0.95, ry: -0.14 },
    ];
    for (const b of blocks) {
      const mesh = new THREE.Mesh(blockGeo, this.crystalMat);
      mesh.scale.set(b.sx, b.sy, b.sz);
      mesh.position.set(b.x, floorY + b.sy / 2, b.z);
      mesh.rotation.y = b.ry;
      mesh.castShadow = !this.isSoftwareGl;
      mesh.receiveShadow = true;
      this.crystalShards.push(mesh);
      this.crystalsGroup.add(mesh);
    }
    this.scene.add(this.crystalsGroup);
  }

  private applySceneVisibilityAndLighting() {
    const cfg = this.sceneConfig;
    const preset = cfg.scenePreset;
    const isLight = isLightColor(cfg.bgColor);

    this.floorMesh.visible = cfg.showFloor;
    this.shadowMesh.visible = cfg.showFloor;
    this.pedestalGroup.visible =
      cfg.showFloor &&
      preset !== "void" &&
      preset !== "nebula" &&
      preset !== "aurora" &&
      preset !== "horizon";

    const propsEnabled = preset !== "void" && preset !== "minimal" && preset !== "studio";
    this.gyroGroup.visible = propsEnabled && (preset === "orbit" || preset === "nebula");
    this.pylonGroup.visible = propsEnabled && preset === "grid";
    this.monolithGroup.visible = propsEnabled && preset === "monolith";
    this.dunesGroup.visible = propsEnabled && preset === "horizon";
    this.auroraGroup.visible = propsEnabled && preset === "aurora";
    this.crystalsGroup.visible = propsEnabled && preset === "prism";

    this.motes.visible = cfg.showParticles;

    // Subtle photographic color-temperature tuning per preset
    if (preset === "horizon") {
      this.keyLight.color.set(0xfff0dc);
    } else if (preset === "aurora" || preset === "grid") {
      this.keyLight.color.set(0xf4f8fb);
    } else if (preset === "minimal" || preset === "prism") {
      this.keyLight.color.set(0xfffdf9);
    } else {
      this.keyLight.color.set(0xfff6ea);
    }

    this.keyLight.intensity = isLight ? 1.7 : 1.9;
    this.hemiLight.color.set(isLight ? 0xffffff : 0xeef1f5);
    this.hemiLight.groundColor.set(isLight ? 0xd4cfc7 : 0x2a2c30);
    this.hemiLight.intensity = isLight ? 0.96 : 0.8;
    this.rimLight.color.copy(blendColor("#f4f3ef", cfg.accentColor, 0.18));
    this.backAccentLight.color.copy(blendColor("#f5f1eb", cfg.accentColor, 0.22));
    this.backAccentLight.intensity = isLight ? 0.5 : 0.95;
  }

  private makeSlideTexture(canvas: HTMLCanvasElement, maxAniso: number): THREE.CanvasTexture {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  setSceneConfig(patch?: Partial<ThreeSceneConfig> | null, fallbackLight = false) {
    if (this.disposed) return;
    const next = resolveThreeScene(patch, fallbackLight);
    this.sceneConfig = next;
    const isLight = isLightColor(next.bgColor);

    _colorTmp.set(next.bgColor);
    paintCycloramaCanvas(this.bgCanvas, next.bgColor, next.accentColor, isLight);
    this.bgTex.needsUpdate = true;
    this.scene.background = this.bgTex;
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(_colorTmp);
      this.scene.fog.density = isLight ? 0.032 : 0.042;
    }

    paintStudioFloorCanvas(
      this.floorCanvas,
      next.scenePreset,
      next.floorColor,
      next.accentColor,
      isLight,
    );
    this.floorTex.needsUpdate = true;
    this.shadowMat.opacity = isLight ? 0.28 : 0.62;

    this.plinthMat.color.set(next.floorColor).offsetHSL(0, 0, isLight ? -0.04 : 0.045);
    this.ringMat.color.copy(blendColor(next.frameColor, next.accentColor, 0.42));

    // Update architectural backdrop materials
    this.gyroMat.color.copy(blendColor(next.frameColor, next.accentColor, 0.48));

    this.pylonBodyMat.color.copy(blendColor(next.floorColor, next.frameColor, 0.35));
    this.pylonCapMat.color.copy(blendColor(next.frameColor, next.accentColor, 0.28));

    this.monolithBodyMat.color.set(next.frameColor).multiplyScalar(0.64);
    this.monolithStripMat.color.copy(blendColor(next.floorColor, next.accentColor, 0.25));

    this.dunesMat.color.set(next.floorColor).offsetHSL(0, 0, 0.025);
    this.horizonHaloMat.color.copy(blendColor(next.frameColor, next.accentColor, 0.58));

    this.auroraMat.color.copy(blendColor("#f4f7f8", next.accentColor, 0.24));

    this.crystalMat.color.copy(blendColor(next.floorColor, next.accentColor, 0.12));

    this.moteMat.color.copy(blendColor(isLight ? "#6e6b65" : "#d8d3c9", next.accentColor, 0.2));
    this.moteMat.opacity = isLight ? 0.22 : 0.28;

    for (const panel of [this.outgoingPanel, this.incomingPanel]) {
      panel.chassisMaterial.color.set(next.frameColor);
      panel.bezelMaterial.color.set(next.frameColor).multiplyScalar(0.42);
      panel.backMaterial.color.set(next.frameColor).multiplyScalar(0.72);
      panel.bracketMaterial.color.copy(blendColor(next.frameColor, next.accentColor, 0.34));
      panel.faceMaterial.emissiveIntensity = isLight ? 0.18 : 0.28;
    }

    this.applySceneVisibilityAndLighting();
    this.requestRender();
  }

  updateTextures(outgoingCanvas?: HTMLCanvasElement, incomingCanvas?: HTMLCanvasElement) {
    if (this.disposed) return;
    if (outgoingCanvas) {
      this.outgoingTex.image = outgoingCanvas;
      this.outgoingTex.needsUpdate = true;
    }
    if (incomingCanvas) {
      this.incomingTex.image = incomingCanvas;
      this.incomingTex.needsUpdate = true;
    }
    this.requestRender();
  }

  setInteractive(enabled: boolean) {
    this.interactive = enabled;
    if (enabled) {
      this.startLoop();
    } else {
      this.targetYaw = 0;
      this.targetPitch = 0;
      this.targetZoom = 1;
      this.requestRender();
    }
  }

  setCameraPreset(preset: StageCameraPreset) {
    if (preset === "front") {
      this.targetYaw = 0;
      this.targetPitch = 0;
      this.targetZoom = 1;
    } else if (preset === "hero") {
      this.targetYaw = -0.34;
      this.targetPitch = 0.14;
      this.targetZoom = 1.08;
    } else {
      this.targetYaw = 0.28;
      this.targetPitch = -0.14;
      this.targetZoom = 1.12;
    }
    this.startLoop();
  }

  resetCamera() {
    this.setCameraPreset("front");
  }

  playTransition(
    kind: ThreeSlideTransition,
    options: { duration?: number; loop?: boolean; direction?: 1 | -1 } = {},
  ) {
    this.transitionKind = kind;
    this.transitionDir = options.direction === -1 ? -1 : 1;
    this.animDuration = Math.max(0.5, options.duration ?? this.sceneConfig.duration ?? 1.25);
    this.loopContinuously = !!options.loop;
    this.animElapsed = 0;
    this.completedNotified = false;
    this.skipNextDt = true;
    this.lastFrameMs = performance.now();
    this.playing = true;
    this.applyTransitionPose(0);
    this.cameraDolly = this.targetCameraDolly;
    this.startLoop();
  }

  private updateEnvironmentProps(timeSec: number) {
    if (this.gyroGroup.visible) {
      this.gyroRings.forEach((ring, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ring.rotation.z = timeSec * (0.045 + idx * 0.018) * dir;
      });
    }
  }

  private updateMotes(timeSec: number) {
    if (!this.motes.visible) return;
    for (let i = 0; i < this.moteCount; i++) {
      const angle = this.moteAngles[i] + timeSec * this.moteSpeeds[i];
      const r = this.moteRadii[i];
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r * 0.65 - 1.1;
      const y = this.moteHeights[i] + Math.sin(timeSec * 0.45 + i * 1.3) * 0.06;
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(0, 0, 0);
      const s = 0.72 + 0.28 * Math.sin(timeSec * 0.6 + i * 1.7);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      this.motes.setMatrixAt(i, _dummy.matrix);
    }
    this.motes.instanceMatrix.needsUpdate = true;
  }

  private applyTransitionPose(rawProgress: number) {
    const t = Math.max(0, Math.min(1, rawProgress));
    const e = cinemaEase(t);
    const bell = Math.sin(e * Math.PI);
    this.targetCameraDolly = bell * 0.44;

    // Reset both panels cleanly
    this.stageRig.position.set(0, 0, 0);
    this.stageRig.rotation.set(0, 0, 0);
    this.stageRig.scale.set(1, 1, 1);

    this.outgoingPanel.group.visible = true;
    this.incomingPanel.group.visible = true;
    this.outgoingPanel.group.position.set(0, 0, 0);
    this.outgoingPanel.group.rotation.set(0, 0, 0);
    this.outgoingPanel.group.scale.set(1, 1, 1);
    this.incomingPanel.group.position.set(0, 0, 0);
    this.incomingPanel.group.rotation.set(0, 0, 0);
    this.incomingPanel.group.scale.set(1, 1, 1);

    const w = this.slideW;
    const halfW = w / 2;
    const dir = this.transitionDir;

    if (this.transitionKind === "3d-cube") {
      this.outgoingPanel.group.position.set(0, 0, halfW);
      this.outgoingPanel.group.rotation.set(0, 0, 0);

      this.incomingPanel.group.position.set(dir * halfW, 0, 0);
      this.incomingPanel.group.rotation.set(0, (dir * Math.PI) / 2, 0);

      this.stageRig.position.set(0, bell * 0.04, -halfW - bell * 0.52);
      this.stageRig.rotation.y = -dir * e * (Math.PI / 2);
      this.stageRig.rotation.x = bell * 0.055;
    } else if (this.transitionKind === "3d-carousel") {
      const radius = w * 1.16;
      const span = Math.PI * 0.58;
      const outAngle = -dir * e * span;
      const inAngle = dir * (1 - e) * span;

      this.outgoingPanel.group.position.set(
        Math.sin(outAngle) * radius,
        bell * 0.05,
        Math.cos(outAngle) * radius - radius - bell * 0.14,
      );
      this.outgoingPanel.group.rotation.y = outAngle * 0.88;
      this.outgoingPanel.group.scale.setScalar(1 - e * 0.16);

      this.incomingPanel.group.position.set(
        Math.sin(inAngle) * radius,
        0,
        Math.cos(inAngle) * radius - radius,
      );
      this.incomingPanel.group.rotation.y = inAngle * 0.88;
      this.incomingPanel.group.scale.setScalar(0.84 + e * 0.16);
    } else if (this.transitionKind === "3d-flip") {
      const angle = dir * e * Math.PI;
      this.stageRig.position.set(0, bell * 0.05, -bell * 0.44);
      this.stageRig.rotation.y = angle;
      this.stageRig.rotation.x = bell * 0.085;

      this.outgoingPanel.group.position.set(0, 0, 0.048);
      this.outgoingPanel.group.rotation.y = 0;

      this.incomingPanel.group.position.set(0, 0, -0.048);
      this.incomingPanel.group.rotation.y = Math.PI;
    } else if (this.transitionKind === "3d-fold") {
      const outAngle = -dir * e * (Math.PI * 0.76);
      const outPivotX = -dir * (halfW + e * 0.78);
      this.outgoingPanel.group.position.set(
        outPivotX + dir * Math.cos(outAngle) * halfW,
        0,
        Math.sin(Math.abs(outAngle)) * -halfW * 0.35 - e * 1.25,
      );
      this.outgoingPanel.group.rotation.y = outAngle;
      this.outgoingPanel.group.scale.setScalar(1 - e * 0.16);

      const inv = 1 - e;
      const inAngle = inv * 1.05;
      this.incomingPanel.group.position.set(
        dir * (halfW - Math.cos(inAngle) * halfW + inv * 0.24),
        0,
        -Math.sin(inAngle) * halfW - inv * 0.45,
      );
      this.incomingPanel.group.rotation.y = -dir * inAngle;
      this.incomingPanel.group.scale.setScalar(0.92 + e * 0.08);
    } else if (this.transitionKind === "3d-helix") {
      const inv = 1 - e;
      this.outgoingPanel.group.position.set(
        -dir * Math.sin(e * Math.PI * 0.68) * 2.85,
        e * 0.62,
        -e * 2.75,
      );
      this.outgoingPanel.group.rotation.set(e * 0.18, -dir * e * 1.32, dir * e * 0.1);
      this.outgoingPanel.group.scale.setScalar(Math.max(0.46, 1 - e * 0.48));

      this.incomingPanel.group.position.set(
        dir * Math.sin(inv * Math.PI * 0.68) * 2.85,
        -inv * 0.62,
        -inv * 2.75,
      );
      this.incomingPanel.group.rotation.set(-inv * 0.2, dir * inv * 1.32, -dir * inv * 0.12);
      this.incomingPanel.group.scale.setScalar(0.52 + e * 0.48);
    }
  }

  private handleResize() {
    if (this.disposed) return;
    const width = Math.max(2, this.container.clientWidth);
    const height = Math.max(2, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.requestRender();
  }

  private onPointerDown = (e: PointerEvent) => {
    if (!this.interactive && !this.loopContinuously) return;
    this.dragging = true;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.startLoop();
  };

  private onDoubleClick = () => {
    if (!this.interactive) return;
    this.resetCamera();
  };

  private onPointerMove = (e: PointerEvent) => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.targetYaw = Math.max(-1.15, Math.min(1.15, this.targetYaw + dx * 0.006));
    this.targetPitch = Math.max(-0.55, Math.min(0.65, this.targetPitch + dy * 0.005));
    this.requestRender();
  };

  private onPointerUp = () => {
    this.dragging = false;
  };

  private onWheel = (e: WheelEvent) => {
    if (!this.interactive) return;
    e.preventDefault();
    this.targetZoom = Math.max(0.68, Math.min(1.65, this.targetZoom * Math.exp(e.deltaY * 0.001)));
    this.startLoop();
  };

  private scheduleNextStep() {
    if (this.disposed) return;
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (this.isSoftwareGl && typeof gl.fenceSync === "function") {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        this.timerId = window.setTimeout(this.tick, 16);
        return;
      }
      gl.flush();
      const poll = () => {
        if (this.disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
          gl.deleteSync(sync);
          this.timerId = window.setTimeout(this.tick, 0);
        } else {
          this.timerId = window.setTimeout(poll, 4);
        }
      };
      this.timerId = window.setTimeout(poll, 0);
    } else {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  }

  private startLoop() {
    if (this.disposed) return;
    if (this.rafId || this.timerId) return;
    this.lastFrameMs = performance.now();
    this.scheduleNextStep();
  }

  requestRender() {
    if (this.disposed || this.renderQueued) return;
    if (this.rafId || this.timerId) return;
    this.renderQueued = true;
    window.requestAnimationFrame(() => {
      this.renderQueued = false;
      if (this.disposed) return;
      this.renderOnce(0.016);
    });
  }

  private renderOnce(dt: number) {
    const orbitDamp = 1 - Math.exp(-10 * dt);
    const dollyDamp = 1 - Math.exp(-16 * dt);
    this.orbitYaw += (this.targetYaw - this.orbitYaw) * orbitDamp;
    this.orbitPitch += (this.targetPitch - this.orbitPitch) * orbitDamp;
    this.orbitZoom += (this.targetZoom - this.orbitZoom) * orbitDamp;
    this.cameraDolly += (this.targetCameraDolly - this.cameraDolly) * dollyDamp;

    // Fit camera distance to container aspect so slide fills viewport cleanly
    const aspect = Math.max(0.4, this.camera.aspect);
    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const halfV = this.slideH * 0.56;
    const halfH = (this.slideW * 0.56) / aspect;
    const baseDist = Math.max(halfV / Math.tan(vFovRad / 2), halfH / Math.tan(vFovRad / 2)) * 1.12;
    const dist = baseDist * this.orbitZoom + this.cameraDolly;

    const pitchOffset = 0.06 + this.orbitPitch;
    _vec3A.set(
      Math.sin(this.orbitYaw) * Math.cos(pitchOffset) * dist,
      Math.sin(pitchOffset) * dist,
      Math.cos(this.orbitYaw) * Math.cos(pitchOffset) * dist,
    );
    this.camera.position.copy(_vec3A);
    this.camera.lookAt(0, 0, 0);

    this.idleSpinTime += dt;
    this.updateMotes(this.idleSpinTime);
    this.updateEnvironmentProps(this.idleSpinTime);
    this.renderer.render(this.scene, this.camera);
  }

  private tick = () => {
    this.rafId = 0;
    this.timerId = 0;
    if (this.disposed) return;

    const now = performance.now();
    let dt = Math.min(0.04, Math.max(0.001, (now - this.lastFrameMs) / 1000));
    this.lastFrameMs = now;
    if (this.skipNextDt) {
      this.skipNextDt = false;
      dt = 0.006;
    }

    if (this.playing) {
      this.animElapsed += dt;
      let progress = this.animElapsed / this.animDuration;
      if (this.loopContinuously) {
        const cycle = this.animDuration + 0.85;
        const mod = this.animElapsed % cycle;
        progress = Math.min(1, mod / this.animDuration);
      } else if (progress >= 1) {
        progress = 1;
        this.playing = false;
        this.applyTransitionPose(1);
        this.callbacks.onProgress?.(1);
        if (!this.completedNotified) {
          this.completedNotified = true;
          this.callbacks.onTransitionComplete?.();
        }
      }
      if (this.playing) {
        this.applyTransitionPose(progress);
        this.callbacks.onProgress?.(progress);
      }
    }

    this.renderOnce(dt);

    const orbitSettled =
      !this.dragging &&
      Math.abs(this.targetYaw - this.orbitYaw) < 0.001 &&
      Math.abs(this.targetPitch - this.orbitPitch) < 0.001 &&
      Math.abs(this.targetZoom - this.orbitZoom) < 0.001 &&
      Math.abs(this.targetCameraDolly - this.cameraDolly) < 0.001;

    if (this.playing || this.interactive || !orbitSettled) {
      this.scheduleNextStep();
    }
  };

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.timerId) clearTimeout(this.timerId);
    this.resizeObserver.disconnect();
    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this.onPointerDown);
    dom.removeEventListener("dblclick", this.onDoubleClick);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    dom.removeEventListener("wheel", this.onWheel);

    this.outgoingPanel.dispose();
    this.incomingPanel.dispose();
    this.outgoingTex.dispose();
    this.incomingTex.dispose();
    this.envRenderTarget.dispose();
    for (const d of this.disposables) d.dispose();
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
