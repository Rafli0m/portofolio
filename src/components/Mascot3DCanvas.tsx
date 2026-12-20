'use client';

import { useEffect, useRef } from 'react';

export interface MascotMotionState {
  /** Current horizontal walking velocity in px/sec (negative = left, positive = right) */
  vx: number;
  /** Whether the mascot is actively walking */
  isWalking: boolean;
  /** Cumulative walk cycle phase in radians */
  walkPhase: number;
  /** Normalized horizontal look target (-1..1) relative to mascot */
  lookX: number;
  /** Normalized vertical look target (-1..1, positive = looking up) */
  lookY: number;
  /** Whether pointer is hovering the mascot */
  isHovered: boolean;
  /** Whether chat panel is currently open */
  isOpen: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface QuadFace {
  indices: [number, number, number, number];
  normal: Vec3;
}

interface Mesh3D {
  vertices: Vec3[];
  faces: QuadFace[];
}

interface PartPalette {
  base: [number, number, number];
  ambient: number;
  diffuse: number;
  rim: number;
  outline: string;
  outlineExpand: number;
}

function vecAdd(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function vecSub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function vecScale(v: Vec3, s: number): Vec3 {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

function vecDot(a: Vec3, b: Vec3): Vec3['x'] {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function vecCross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function vecNormalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function rotX(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: v.x, y: v.y * c - v.z * s, z: v.y * s + v.z * c };
}

function rotY(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}

function rotZ(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c, z: v.z };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Generates a watertight 3D rounded cuboid mesh centered at (0, 0, 0)
 * with guaranteed outward-pointing face normals.
 */
function createRoundedBoxMesh(
  hx: number,
  hy: number,
  hz: number,
  radius: number,
  steps: number
): Mesh3D {
  const r = Math.min(radius, hx * 0.92, hy * 0.92, hz * 0.92);
  const ix = Math.max(0.001, hx - r);
  const iy = Math.max(0.001, hy - r);
  const iz = Math.max(0.001, hz - r);

  const vertices: Vec3[] = [];
  const faces: QuadFace[] = [];

  const faceAxes: { u: Vec3; v: Vec3; w: Vec3 }[] = [
    { u: { x: 1, y: 0, z: 0 }, v: { x: 0, y: 1, z: 0 }, w: { x: 0, y: 0, z: 1 } },
    { u: { x: -1, y: 0, z: 0 }, v: { x: 0, y: 1, z: 0 }, w: { x: 0, y: 0, z: -1 } },
    { u: { x: 0, y: 0, z: -1 }, v: { x: 0, y: 1, z: 0 }, w: { x: 1, y: 0, z: 0 } },
    { u: { x: 0, y: 0, z: 1 }, v: { x: 0, y: 1, z: 0 }, w: { x: -1, y: 0, z: 0 } },
    { u: { x: 1, y: 0, z: 0 }, v: { x: 0, y: 0, z: -1 }, w: { x: 0, y: 1, z: 0 } },
    { u: { x: 1, y: 0, z: 0 }, v: { x: 0, y: 0, z: 1 }, w: { x: 0, y: -1, z: 0 } },
  ];

  for (const axis of faceAxes) {
    const baseIdx = vertices.length;
    const cols = steps + 1;

    for (let j = 0; j <= steps; j += 1) {
      const tv = (j / steps) * 2 - 1;
      for (let i = 0; i <= steps; i += 1) {
        const tu = (i / steps) * 2 - 1;
        const raw: Vec3 = {
          x: (axis.u.x * tu + axis.v.x * tv + axis.w.x) * hx,
          y: (axis.u.y * tu + axis.v.y * tv + axis.w.y) * hy,
          z: (axis.u.z * tu + axis.v.z * tv + axis.w.z) * hz,
        };
        const core: Vec3 = {
          x: clamp(raw.x, -ix, ix),
          y: clamp(raw.y, -iy, iy),
          z: clamp(raw.z, -iz, iz),
        };
        const diff = vecSub(raw, core);
        const diffLen = Math.hypot(diff.x, diff.y, diff.z);
        const dir = diffLen > 1e-5 ? vecScale(diff, 1 / diffLen) : axis.w;
        vertices.push(vecAdd(core, vecScale(dir, r)));
      }
    }

    for (let j = 0; j < steps; j += 1) {
      for (let i = 0; i < steps; i += 1) {
        const i0 = baseIdx + j * cols + i;
        const i1 = i0 + 1;
        const i2 = i0 + cols + 1;
        const i3 = i0 + cols;

        const v0 = vertices[i0];
        const v1 = vertices[i1];
        const v2 = vertices[i2];
        const v3 = vertices[i3];

        const center: Vec3 = {
          x: (v0.x + v1.x + v2.x + v3.x) * 0.25,
          y: (v0.y + v1.y + v2.y + v3.y) * 0.25,
          z: (v0.z + v1.z + v2.z + v3.z) * 0.25,
        };

        let n = vecNormalize(vecCross(vecSub(v1, v0), vecSub(v2, v0)));
        let indices: [number, number, number, number] = [i0, i1, i2, i3];
        if (vecDot(n, center) < 0) {
          n = vecScale(n, -1);
          indices = [i0, i3, i2, i1];
        }

        faces.push({ indices, normal: n });
      }
    }
  }

  return { vertices, faces };
}

// Precompute 3D volumetric robot body meshes once
const HEAD_MESH = createRoundedBoxMesh(0.62, 0.52, 0.5, 0.22, 4);
const VISOR_MESH = createRoundedBoxMesh(0.47, 0.31, 0.12, 0.11, 3);
const EAR_MESH = createRoundedBoxMesh(0.11, 0.21, 0.19, 0.08, 2);
const ANTENNA_STEM_MESH = createRoundedBoxMesh(0.045, 0.16, 0.045, 0.03, 2);
const ANTENNA_ORB_MESH = createRoundedBoxMesh(0.12, 0.12, 0.12, 0.11, 3);
const TORSO_MESH = createRoundedBoxMesh(0.42, 0.36, 0.34, 0.16, 3);
const LIMB_MESH = createRoundedBoxMesh(0.12, 0.23, 0.13, 0.09, 2);
const BOOT_MESH = createRoundedBoxMesh(0.155, 0.13, 0.21, 0.09, 2);

const WHITE_SHELL: PartPalette = {
  base: [252, 252, 252],
  ambient: 0.74,
  diffuse: 0.28,
  rim: 0.1,
  outline: '#0C0C0C',
  outlineExpand: 0.055,
};

const MATTE_DARK: PartPalette = {
  base: [22, 22, 24],
  ambient: 0.55,
  diffuse: 0.75,
  rim: 0.45,
  outline: '#0C0C0C',
  outlineExpand: 0.045,
};

const VISOR_GLASS: PartPalette = {
  base: [14, 14, 16],
  ambient: 0.5,
  diffuse: 0.6,
  rim: 0.35,
  outline: '#0C0C0C',
  outlineExpand: 0.025,
};

const GREEN_ORB: PartPalette = {
  base: [34, 197, 94],
  ambient: 0.72,
  diffuse: 0.35,
  rim: 0.25,
  outline: '#0C0C0C',
  outlineExpand: 0.05,
};

const LIGHT_DIR = vecNormalize({ x: -0.45, y: 0.78, z: 0.72 });
const CAM_POS: Vec3 = { x: 0, y: 1.08, z: 5.4 };

interface TransformedPart {
  depthZ: number;
  palette: PartPalette;
  worldVerts: Vec3[];
  vertNormals: Vec3[];
  faces: { indices: [number, number, number, number]; normal: Vec3; midZ: number; front: boolean }[];
}

function projectPoint(v: Vec3, cx: number, cy: number, scale: number): { x: number; y: number } {
  const dz = Math.max(1.2, CAM_POS.z - v.z);
  const perspective = CAM_POS.z / dz;
  return {
    x: cx + (v.x - CAM_POS.x) * perspective * scale,
    y: cy - (v.y - CAM_POS.y) * perspective * scale,
  };
}

function buildTransformedPart(
  mesh: Mesh3D,
  palette: PartPalette,
  transformPoint: (v: Vec3) => Vec3,
  transformNormal: (n: Vec3) => Vec3
): TransformedPart {
  const worldVerts = mesh.vertices.map(transformPoint);
  const vertNormals: Vec3[] = mesh.vertices.map(() => ({ x: 0, y: 0, z: 0 }));

  let sumZ = 0;
  const faces = mesh.faces.map((face) => {
    const wn = vecNormalize(transformNormal(face.normal));
    const [i0, i1, i2, i3] = face.indices;
    vertNormals[i0] = vecAdd(vertNormals[i0], wn);
    vertNormals[i1] = vecAdd(vertNormals[i1], wn);
    vertNormals[i2] = vecAdd(vertNormals[i2], wn);
    vertNormals[i3] = vecAdd(vertNormals[i3], wn);

    const v0 = worldVerts[i0];
    const v1 = worldVerts[i1];
    const v2 = worldVerts[i2];
    const v3 = worldVerts[i3];

    const center: Vec3 = {
      x: (v0.x + v1.x + v2.x + v3.x) * 0.25,
      y: (v0.y + v1.y + v2.y + v3.y) * 0.25,
      z: (v0.z + v1.z + v2.z + v3.z) * 0.25,
    };

    sumZ += center.z;
    const toCam = vecNormalize(vecSub(CAM_POS, center));
    const front = vecDot(wn, toCam) > 0.0;

    return {
      indices: face.indices,
      normal: wn,
      midZ: center.z,
      front,
    };
  });

  for (let i = 0; i < vertNormals.length; i += 1) {
    vertNormals[i] = vecNormalize(vertNormals[i]);
  }

  return {
    depthZ: sumZ / Math.max(1, faces.length),
    palette,
    worldVerts,
    vertNormals,
    faces,
  };
}

function shadeColor(normal: Vec3, palette: PartPalette): string {
  const ndotl = Math.max(0, vecDot(normal, LIGHT_DIR));
  // Smooth editorial 3-band cel/studio shading
  const quantized = ndotl > 0.66 ? 1.0 : ndotl > 0.28 ? 0.62 : 0.2;
  const rimFactor = Math.pow(1 - Math.max(0, normal.z), 2.2) * palette.rim;
  const intensity = palette.ambient + quantized * palette.diffuse + rimFactor;

  const r = clamp(Math.round(palette.base[0] * intensity + rimFactor * 90), 0, 255);
  const g = clamp(Math.round(palette.base[1] * intensity + rimFactor * 90), 0, 255);
  const b = clamp(Math.round(palette.base[2] * intensity + rimFactor * 95), 0, 255);
  return `rgb(${r},${g},${b})`;
}

function drawPart(
  ctx: CanvasRenderingContext2D,
  part: TransformedPart,
  cx: number,
  cy: number,
  scale: number
) {
  const { palette, worldVerts, vertNormals, faces } = part;

  // 1. Inverted-hull 3D silhouette outline pass (back-facing quads expanded along smooth normals)
  if (palette.outlineExpand > 0) {
    ctx.fillStyle = palette.outline;
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1.3;
    ctx.lineJoin = 'round';

    for (const face of faces) {
      if (face.front) continue;
      const [i0, i1, i2, i3] = face.indices;
      const p0 = projectPoint(
        vecAdd(worldVerts[i0], vecScale(vertNormals[i0], palette.outlineExpand)),
        cx,
        cy,
        scale
      );
      const p1 = projectPoint(
        vecAdd(worldVerts[i1], vecScale(vertNormals[i1], palette.outlineExpand)),
        cx,
        cy,
        scale
      );
      const p2 = projectPoint(
        vecAdd(worldVerts[i2], vecScale(vertNormals[i2], palette.outlineExpand)),
        cx,
        cy,
        scale
      );
      const p3 = projectPoint(
        vecAdd(worldVerts[i3], vecScale(vertNormals[i3], palette.outlineExpand)),
        cx,
        cy,
        scale
      );

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  // 2. Shaded 3D front-facing surface quads sorted back-to-front
  const frontFaces = faces.filter((f) => f.front).sort((a, b) => a.midZ - b.midZ);
  ctx.lineWidth = 0.85;
  ctx.lineJoin = 'round';

  for (const face of frontFaces) {
    const color = shadeColor(face.normal, palette);
    const [i0, i1, i2, i3] = face.indices;
    const p0 = projectPoint(worldVerts[i0], cx, cy, scale);
    const p1 = projectPoint(worldVerts[i1], cx, cy, scale);
    const p2 = projectPoint(worldVerts[i2], cx, cy, scale);
    const p3 = projectPoint(worldVerts[i3], cx, cy, scale);

    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export default function Mascot3DCanvas({
  motionRef,
}: {
  motionRef: React.RefObject<MascotMotionState>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let smoothBodyYaw = 0;
    let smoothHeadYaw = 0;
    let smoothHeadPitch = 0;
    let smoothAntennaLag = 0;
    let smoothWave = 0;
    let idleClock = 0;
    let lastTimestamp = performance.now();

    const CSS_W = 88;
    const CSS_H = 100;

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const targetW = Math.round(CSS_W * dpr);
      const targetH = Math.round(CSS_H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, CSS_W, CSS_H);

      const state = motionRef.current;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion) {
        idleClock += dt;
      }

      const speedNorm = clamp(state.vx / 220, -1, 1);
      const absSpeed = Math.abs(speedNorm);

      // Target 3D orientations
      const targetBodyYaw = state.isWalking
        ? clamp(speedNorm * 0.92, -0.82, 0.82)
        : clamp(state.lookX * 0.22, -0.25, 0.25);

      const targetHeadYaw = state.isWalking
        ? clamp(speedNorm * 0.22, -0.25, 0.25)
        : clamp(state.lookX * 0.46, -0.5, 0.5);

      const targetHeadPitch = state.isWalking
        ? -0.06
        : clamp(-state.lookY * 0.34, -0.38, 0.26);

      const lerpRate = Math.min(1, dt * 11);
      smoothBodyYaw += (targetBodyYaw - smoothBodyYaw) * lerpRate;
      smoothHeadYaw += (targetHeadYaw - smoothHeadYaw) * lerpRate;
      smoothHeadPitch += (targetHeadPitch - smoothHeadPitch) * lerpRate;
      smoothAntennaLag += ((-speedNorm * 0.38 - smoothAntennaLag) * Math.min(1, dt * 8));

      const wantsWave = state.isHovered || state.isOpen;
      smoothWave += ((wantsWave ? 1 : 0) - smoothWave) * Math.min(1, dt * 10);

      // Walking & breathing kinematics
      const phase = state.walkPhase;
      const stride = state.isWalking ? Math.sin(phase) * (0.35 + absSpeed * 0.45) : 0;
      const walkBounce = state.isWalking
        ? Math.abs(Math.sin(phase)) * 0.11
        : Math.sin(idleClock * 2.4) * 0.035;
      const bodyRoll = state.isWalking
        ? Math.sin(phase) * 0.07
        : Math.sin(idleClock * 1.6) * 0.02 + smoothWave * -0.05;
      const bodyLeanForward = state.isWalking ? absSpeed * 0.1 : smoothWave * 0.06;

      const cx = CSS_W * 0.5;
      const cy = CSS_H * 0.53;
      const scale = 28.5;

      // 1. Dynamic 3D ground shadow
      const shadowScale = clamp(1 - walkBounce * 1.1, 0.78, 1.05);
      ctx.save();
      ctx.fillStyle = 'rgba(12, 12, 12, 0.2)';
      ctx.beginPath();
      ctx.ellipse(
        cx,
        CSS_H - 9,
        21 * shadowScale + absSpeed * 3,
        5.5 * shadowScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();

      // Root transform helper (applies torso/body yaw, roll, lean, and bounce)
      const applyRootPoint = (p: Vec3): Vec3 => {
        let v = rotX(p, bodyLeanForward);
        v = rotZ(v, bodyRoll);
        v = rotY(v, smoothBodyYaw);
        return { x: v.x, y: v.y + walkBounce, z: v.z };
      };

      const applyRootNormal = (n: Vec3): Vec3 => {
        let v = rotX(n, bodyLeanForward);
        v = rotZ(v, bodyRoll);
        return rotY(v, smoothBodyYaw);
      };

      const parts: TransformedPart[] = [];

      // 2. Left & Right Articulated 3D Legs + Boots
      const buildLegAndBoot = (side: -1 | 1, legAngle: number) => {
        const hipPivot: Vec3 = { x: side * 0.21, y: 0.44, z: 0 };

        parts.push(
          buildTransformedPart(
            LIMB_MESH,
            MATTE_DARK,
            (local) => {
              const offset = { x: local.x, y: local.y - 0.14, z: local.z };
              const swung = rotX(offset, legAngle);
              return applyRootPoint(vecAdd(hipPivot, swung));
            },
            (n) => applyRootNormal(rotX(n, legAngle))
          )
        );

        parts.push(
          buildTransformedPart(
            BOOT_MESH,
            WHITE_SHELL,
            (local) => {
              const offset = { x: local.x, y: local.y - 0.31, z: local.z + 0.05 };
              const swung = rotX(offset, legAngle);
              return applyRootPoint(vecAdd(hipPivot, swung));
            },
            (n) => applyRootNormal(rotX(n, legAngle))
          )
        );
      };

      buildLegAndBoot(-1, stride);
      buildLegAndBoot(1, -stride);

      // 3. 3D Torso
      const torsoCenter: Vec3 = { x: 0, y: 0.72, z: 0 };
      parts.push(
        buildTransformedPart(
          TORSO_MESH,
          WHITE_SHELL,
          (local) => applyRootPoint(vecAdd(torsoCenter, local)),
          (n) => applyRootNormal(n)
        )
      );

      // 4. Left & Right Articulated 3D Arms (right arm waves when hovered/open!)
      const leftArmAngle = -stride * 0.85;
      const waveOsc = Math.sin(idleClock * 11) * 0.38;
      const rightArmPitch = stride * 0.85 * (1 - smoothWave) + -2.35 * smoothWave;
      const rightArmRoll = smoothWave * (-0.55 + waveOsc);

      const buildArm = (side: -1 | 1, pitch: number, rollZ: number) => {
        const shoulderPivot: Vec3 = { x: side * 0.52, y: 0.92, z: 0 };
        parts.push(
          buildTransformedPart(
            LIMB_MESH,
            MATTE_DARK,
            (local) => {
              const offset = { x: local.x, y: local.y - 0.16, z: local.z };
              let swung = rotX(offset, pitch);
              swung = rotZ(swung, rollZ);
              return applyRootPoint(vecAdd(shoulderPivot, swung));
            },
            (n) => applyRootNormal(rotZ(rotX(n, pitch), rollZ))
          )
        );
      };

      buildArm(-1, leftArmAngle, 0.1);
      buildArm(1, rightArmPitch, -0.1 + rightArmRoll);

      // 5. 3D Head Group (rotates independently in 3D pitch & yaw to track mouse cursor!)
      const neckPivot: Vec3 = { x: 0, y: 1.08, z: 0 };
      const headCenterOffset: Vec3 = { x: 0, y: 0.44, z: 0 };

      const applyHeadLocalPoint = (pInHeadCenter: Vec3): Vec3 => {
        const fromNeck = vecAdd(headCenterOffset, pInHeadCenter);
        let r = rotX(fromNeck, smoothHeadPitch);
        r = rotY(r, smoothHeadYaw);
        return applyRootPoint(vecAdd(neckPivot, r));
      };

      const applyHeadLocalNormal = (n: Vec3): Vec3 => {
        let r = rotX(n, smoothHeadPitch);
        r = rotY(r, smoothHeadYaw);
        return applyRootNormal(r);
      };

      // Main Head Shell
      parts.push(
        buildTransformedPart(HEAD_MESH, WHITE_SHELL, applyHeadLocalPoint, applyHeadLocalNormal)
      );

      // Front Inset 3D Visor
      parts.push(
        buildTransformedPart(
          VISOR_MESH,
          VISOR_GLASS,
          (local) => applyHeadLocalPoint({ x: local.x, y: local.y - 0.02, z: local.z + 0.43 }),
          applyHeadLocalNormal
        )
      );

      // Left & Right 3D Ear Headphones
      for (const side of [-1, 1] as const) {
        parts.push(
          buildTransformedPart(
            EAR_MESH,
            MATTE_DARK,
            (local) => applyHeadLocalPoint({ x: local.x + side * 0.68, y: local.y - 0.02, z: local.z }),
            applyHeadLocalNormal
          )
        );
      }

      // Springy 3D Antenna Stem & Glowing Green Signal Orb
      const antennaWobbleZ = smoothAntennaLag + Math.sin(idleClock * 4.2) * 0.05;
      const antennaBaseInHead: Vec3 = { x: 0, y: 0.5, z: 0 };

      parts.push(
        buildTransformedPart(
          ANTENNA_STEM_MESH,
          MATTE_DARK,
          (local) => {
            const shifted = { x: local.x, y: local.y + 0.14, z: local.z };
            const tilted = rotZ(shifted, antennaWobbleZ);
            return applyHeadLocalPoint(vecAdd(antennaBaseInHead, tilted));
          },
          (n) => applyHeadLocalNormal(rotZ(n, antennaWobbleZ))
        )
      );

      parts.push(
        buildTransformedPart(
          ANTENNA_ORB_MESH,
          GREEN_ORB,
          (local) => {
            const shifted = { x: local.x, y: local.y + 0.34, z: local.z };
            const tilted = rotZ(shifted, antennaWobbleZ * 1.25);
            return applyHeadLocalPoint(vecAdd(antennaBaseInHead, tilted));
          },
          (n) => applyHeadLocalNormal(rotZ(n, antennaWobbleZ * 1.25))
        )
      );

      // Sort all convex 3D parts back-to-front by camera-space depth and render
      parts.sort((a, b) => a.depthZ - b.depthZ);
      for (const part of parts) {
        drawPart(ctx, part, cx, cy, scale);
      }

      // 6. Render 3D Perspective-Projected Facial Expressions on the Visor Surface
      const visorNormalWorld = applyHeadLocalNormal({ x: 0, y: 0, z: 1 });
      const visorCenterWorld = applyHeadLocalPoint({ x: 0, y: -0.02, z: 0.56 });
      const visorFacingCamera = vecDot(visorNormalWorld, vecNormalize(vecSub(CAM_POS, visorCenterWorld)));

      if (visorFacingCamera > 0.08) {
        const gazeShiftX = clamp(state.lookX * 0.06, -0.07, 0.07);
        const gazeShiftY = clamp(state.lookY * 0.04, -0.045, 0.045);
        const faceZ = 0.565;

        const projectVisor = (vx: number, vy: number) =>
          projectPoint(applyHeadLocalPoint({ x: vx, y: vy, z: faceZ }), cx, cy, scale);

        // Subtle visor top-left glass reflection
        const glossA = projectVisor(-0.34, 0.17);
        const glossB = projectVisor(-0.18, 0.17);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(glossA.x, glossA.y);
        ctx.lineTo(glossB.x, glossB.y);
        ctx.stroke();

        const blinkCycle = idleClock % 4.4;
        const isBlinking = !reducedMotion && blinkCycle > 4.22 && blinkCycle < 4.36;

        ctx.strokeStyle = '#FFFFFF';
        ctx.fillStyle = '#FFFFFF';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (state.isHovered || state.isOpen) {
          // Happy ^ ^ 3D curved eyes
          ctx.lineWidth = 2.5;
          for (const eyeCenterX of [-0.19, 0.19]) {
            const pL = projectVisor(eyeCenterX - 0.075 + gazeShiftX, 0.0 + gazeShiftY);
            const pM = projectVisor(eyeCenterX + gazeShiftX, 0.095 + gazeShiftY);
            const pR = projectVisor(eyeCenterX + 0.075 + gazeShiftX, 0.0 + gazeShiftY);
            ctx.beginPath();
            ctx.moveTo(pL.x, pL.y);
            ctx.quadraticCurveTo(pM.x, pM.y, pR.x, pR.y);
            ctx.stroke();
          }
        } else if (isBlinking) {
          // Blinking closed line eyes in 3D perspective
          ctx.lineWidth = 2.4;
          for (const eyeCenterX of [-0.19, 0.19]) {
            const pL = projectVisor(eyeCenterX - 0.065 + gazeShiftX, 0.03 + gazeShiftY);
            const pR = projectVisor(eyeCenterX + 0.065 + gazeShiftX, 0.03 + gazeShiftY);
            ctx.beginPath();
            ctx.moveTo(pL.x, pL.y);
            ctx.lineTo(pR.x, pR.y);
            ctx.stroke();
          }
        } else {
          // Glowing 3D capsule eyes with eye-shine dot
          ctx.lineWidth = 5.4;
          for (const eyeCenterX of [-0.19, 0.19]) {
            const pTop = projectVisor(eyeCenterX + gazeShiftX, 0.075 + gazeShiftY);
            const pBot = projectVisor(eyeCenterX + gazeShiftX, -0.02 + gazeShiftY);
            ctx.beginPath();
            ctx.moveTo(pTop.x, pTop.y);
            ctx.lineTo(pBot.x, pBot.y);
            ctx.stroke();
          }
        }

        // Friendly 3D smile arc
        const sL = projectVisor(-0.085 + gazeShiftX * 0.5, -0.14 + gazeShiftY * 0.4);
        const sM = projectVisor(0 + gazeShiftX * 0.5, (wantsWave ? -0.22 : -0.19) + gazeShiftY * 0.4);
        const sR = projectVisor(0.085 + gazeShiftX * 0.5, -0.14 + gazeShiftY * 0.4);
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(sL.x, sL.y);
        ctx.quadraticCurveTo(sM.x, sM.y, sR.x, sR.y);
        ctx.stroke();
      }

      // Chest core badge on 3D torso front
      const torsoNormalWorld = applyRootNormal({ x: 0, y: 0, z: 1 });
      if (torsoNormalWorld.z > 0.25) {
        const coreLeft = projectPoint(applyRootPoint({ x: -0.09, y: 0.75, z: 0.35 }), cx, cy, scale);
        const coreRight = projectPoint(applyRootPoint({ x: 0.09, y: 0.75, z: 0.35 }), cx, cy, scale);
        ctx.strokeStyle = '#0C0C0C';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(coreLeft.x, coreLeft.y);
        ctx.lineTo(coreRight.x, coreRight.y);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [motionRef]);

  return (
    <canvas
      ref={canvasRef}
      className="mascot-3d-canvas"
      width={88}
      height={100}
      aria-hidden="true"
    />
  );
}
