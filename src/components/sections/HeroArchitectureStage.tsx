import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

type IslandZone = "ops" | "core" | "cloud";
type FocusZone = "all" | IslandZone;

interface Point2D {
  x: number;
  y: number;
}

interface RenderQuad {
  points: Point2D[];
  fill: string;
  stroke: string;
  strokeWidth: number;
  depth: number;
}

function pts(points: Point2D[]): string {
  return points.map((p) => `${p.x},${p.y}`).join(" ");
}

function lerpPoint(a: Point2D, b: Point2D, t: number): Point2D {
  return {
    x: +(a.x + (b.x - a.x) * t).toFixed(2),
    y: +(a.y + (b.y - a.y) * t).toFixed(2),
  };
}

/** Projects rotated 3D coordinates (centered at origin ox, oy) with yaw & pitch into 2D SVG coordinates + camera depth. */
function project3D(
  ox: number,
  oy: number,
  u: number,
  v: number,
  z: number,
  yaw: number,
  pitch: number
): Point2D & { depth: number } {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const ru = u * cosY - v * sinY;
  const rv = u * sinY + v * cosY;

  const sinP = Math.sin(pitch);
  const cosP = Math.cos(pitch);

  return {
    x: +(ox + (ru - rv) * 0.8660254).toFixed(2),
    y: +(oy + (ru + rv) * sinP - z * cosP).toFixed(2),
    depth: (ru + rv) * cosP + z * sinP,
  };
}

/** Signed shoelace orientation test: positive when quad winds clockwise (facing camera). */
function isFrontFacing(q: Point2D[]): boolean {
  const [p0, p1, p2] = q;
  return (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x) > 0.05;
}

interface Box3DSpec {
  u: number;
  v: number;
  z: number;
  du: number;
  dv: number;
  dz: number;
  topFill?: string;
  bottomFill?: string;
  posUFill?: string;
  negUFill?: string;
  posVFill?: string;
  negVFill?: string;
  stroke?: string;
  strokeWidth?: number;
}

/** Builds visible culled faces of a rotated 3D prism and computes center depth for painter sorting. */
function buildBoxFaces(
  ox: number,
  oy: number,
  yaw: number,
  pitch: number,
  box: Box3DSpec
): { faces: RenderQuad[]; depth: number } {
  const {
    u,
    v,
    z,
    du,
    dv,
    dz,
    topFill = "var(--paper)",
    bottomFill = "var(--plane)",
    posUFill = "var(--plane)",
    negUFill = "var(--paper-split)",
    posVFill = "var(--paper-card)",
    negVFill = "var(--paper-card)",
    stroke = "var(--ink)",
    strokeWidth = 0.95,
  } = box;

  const p = (pu: number, pv: number, pz: number) =>
    project3D(ox, oy, pu, pv, pz, yaw, pitch);

  const t0 = p(u, v, z + dz);
  const t1 = p(u + du, v, z + dz);
  const t2 = p(u + du, v + dv, z + dz);
  const t3 = p(u, v + dv, z + dz);

  const b0 = p(u, v, z);
  const b1 = p(u + du, v, z);
  const b2 = p(u + du, v + dv, z);
  const b3 = p(u, v + dv, z);

  // Winding clockwise as viewed from outside each face
  const candidates: Array<{ pts: Array<Point2D & { depth: number }>; fill: string }> = [
    { pts: [t0, t1, t2, t3], fill: topFill },
    { pts: [b0, b3, b2, b1], fill: bottomFill },
    { pts: [t2, t1, b1, b2], fill: posUFill },
    { pts: [t0, t3, b3, b0], fill: negUFill },
    { pts: [t3, t2, b2, b3], fill: posVFill },
    { pts: [t1, t0, b0, b1], fill: negVFill },
  ];

  const faces: RenderQuad[] = [];
  for (const cand of candidates) {
    if (isFrontFacing(cand.pts)) {
      const avgDepth =
        (cand.pts[0].depth + cand.pts[1].depth + cand.pts[2].depth + cand.pts[3].depth) / 4;
      faces.push({
        points: cand.pts,
        fill: cand.fill,
        stroke,
        strokeWidth,
        depth: avgDepth,
      });
    }
  }

  const center = p(u + du / 2, v + dv / 2, z + dz / 2);
  return { faces, depth: center.depth };
}

function renderSortedBox(
  keyPrefix: string,
  ox: number,
  oy: number,
  yaw: number,
  pitch: number,
  box: Box3DSpec
) {
  const { faces } = buildBoxFaces(ox, oy, yaw, pitch, box);
  return (
    <g key={keyPrefix} strokeLinejoin="round" strokeLinecap="round">
      {faces.map((f, i) => (
        <polygon
          key={i}
          points={pts(f.points)}
          fill={f.fill}
          stroke={f.stroke}
          strokeWidth={f.strokeWidth}
        />
      ))}
    </g>
  );
}

const PILLAR_COORDS: Array<{ row: number; col: number; base: number }> = [
  { row: 0, col: 0, base: 14 },
  { row: 0, col: 1, base: 22 },
  { row: 0, col: 2, base: 30 },
  { row: 1, col: 0, base: 18 },
  { row: 1, col: 1, base: 38 },
  { row: 1, col: 2, base: 24 },
  { row: 2, col: 0, base: 26 },
  { row: 2, col: 1, base: 20 },
  { row: 2, col: 2, base: 46 },
];

const ZONE_META: Record<IslandZone, { label: string; to: string; aria: string }> = {
  ops: {
    label: "Web & Mobile Apps",
    to: "/services/web-development/",
    aria: "Explore Web and Mobile Development services",
  },
  core: {
    label: "Custom Software & SaaS",
    to: "/services/custom-software/",
    aria: "Explore Custom Software and SaaS services",
  },
  cloud: {
    label: "Cloud & AI Systems",
    to: "/services/cloud-devops/",
    aria: "Explore Cloud DevOps and AI Automation services",
  },
};

export function HeroArchitectureStage() {
  const uid = useId().replace(/:/g, "");
  const navigate = useNavigate();
  const stageRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef<{ nx: number; ny: number; hovered: boolean; active: FocusZone }>({
    nx: 0,
    ny: 0,
    hovered: false,
    active: "all",
  });
  const currentRef = useRef({
    nx: 0,
    ny: 0,
    t: 0,
    rotYaw: 0,
    pitch: 0.52,
    opsLift: 0,
    coreLift: 0,
    cloudLift: 0,
  });

  const [anim, setAnim] = useState({
    nx: 0,
    ny: 0,
    phase: 0,
    rotYaw: 0,
    pitch: 0.52,
    opsLift: 0,
    coreLift: 0,
    cloudLift: 0,
    reduced: false,
  });
  const [focusZone, setFocusZone] = useState<FocusZone>("all");

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const target = targetRef.current;
      const cur = currentRef.current;
      cur.t += dt;

      const idleX = Math.sin(cur.t * 0.72) * 0.25;
      const idleY = Math.cos(cur.t * 0.55) * 0.22;
      const goalX = target.hovered ? target.nx : idleX;
      const goalY = target.hovered ? target.ny : idleY;

      const lerp = 1 - Math.exp(-7 * dt);
      const liftLerp = 1 - Math.exp(-10 * dt);

      cur.nx += (goalX - cur.nx) * lerp;
      cur.ny += (goalY - cur.ny) * lerp;

      // Smooth continuous 3D rotation (calmer when inspecting an island or reduced motion)
      const spinSpeed = target.active !== "all" ? 0.14 : reduced ? 0.22 : 0.42;
      cur.rotYaw += dt * spinSpeed;

      // Interactive camera pitch responds smoothly to vertical pointer position
      const targetPitch = 0.52 + (target.hovered ? target.ny * -0.1 : Math.sin(cur.t * 0.6) * 0.03);
      cur.pitch += (targetPitch - cur.pitch) * lerp;

      cur.opsLift += ((target.active === "ops" ? 5.5 : 0) - cur.opsLift) * liftLerp;
      cur.coreLift += ((target.active === "core" ? 5.5 : 0) - cur.coreLift) * liftLerp;
      cur.cloudLift += ((target.active === "cloud" ? 5.5 : 0) - cur.cloudLift) * liftLerp;

      setAnim({
        nx: cur.nx,
        ny: cur.ny,
        phase: cur.t,
        rotYaw: cur.rotYaw,
        pitch: cur.pitch,
        opsLift: cur.opsLift,
        coreLift: cur.coreLift,
        cloudLift: cur.cloudLift,
        reduced: false,
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const activateZone = (zone: FocusZone) => {
    targetRef.current.active = zone;
    setFocusZone(zone);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRef.current.nx = Math.max(-1, Math.min(1, nx));
    targetRef.current.ny = Math.max(-1, Math.min(1, ny));
    targetRef.current.hovered = true;
  };

  const handlePointerLeave = () => {
    targetRef.current.hovered = false;
    activateZone("all");
  };

  const handleIslandKeyDown = (zone: IslandZone) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(ZONE_META[zone].to);
    }
  };

  const zoneOpacity = (zone: IslandZone) =>
    focusZone === "all" || focusZone === zone ? 1 : 0.72;

  const bgParallaxX = +(anim.nx * -7).toFixed(2);
  const bgParallaxY = +(anim.ny * -4).toFixed(2);
  const fgParallaxX = +(anim.nx * 4.5).toFixed(2);
  const fgParallaxY = +(anim.ny * 2.5).toFixed(2);

  // Subtle interactive pointer steer layered on top of continuous 3D rotation
  const steerYaw = anim.nx * 0.48;
  const opsYaw = anim.rotYaw * 0.92 + steerYaw;
  const coreYaw = anim.rotYaw + steerYaw;
  const cloudYaw = anim.rotYaw * 1.05 + steerYaw;
  const pitch = anim.pitch;

  const layerGap = +(24 + Math.sin(anim.phase * 1.1) * 2.5 + anim.ny * -3).toFixed(2);
  const lidLift = +(anim.nx < 0 ? Math.abs(anim.nx) * 6 : Math.sin(anim.phase * 1.1) * 1.8).toFixed(2);
  const bladeSlide = +(4 + Math.sin(anim.phase * 1.25) * 4).toFixed(2);

  const hatchId = `cb-hatch-${uid}`;
  const gridId = `cb-grid-${uid}`;
  const fadeMaskId = `cb-fade-${uid}`;
  const fadeGradId = `cb-grad-${uid}`;
  const glowId = `cb-glow-${uid}`;

  const cloudOx = 772;
  const cloudOy = 310;
  const coreOx = 600;
  const coreOy = 326;
  const opsOx = 428;
  const opsOy = 342;

  // Fixed plinth bridges (plinth pads stay stationary as turntables while the 3D objects spin cleanly on top)
  const opsOut = project3D(opsOx, opsOy, 42, -22, 2, 0, pitch);
  const coreInW = project3D(coreOx, coreOy, -58, 6, 2, 0, pitch);
  const coreOutE = project3D(coreOx, coreOy, 58, -6, 2, 0, pitch);
  const cloudIn = project3D(cloudOx, cloudOy, -52, 20, 2, 0, pitch);

  const packet1Progress = anim.reduced ? 0.5 : (anim.phase * 0.42) % 1;
  const packet2Progress = anim.reduced ? 0.5 : (anim.phase * 0.42 + 0.5) % 1;
  const packet1Pos = lerpPoint(opsOut, coreInW, packet1Progress);
  const packet2Pos = lerpPoint(coreOutE, cloudIn, packet2Progress);

  const opsZ = +anim.opsLift.toFixed(2);
  const coreZ = +anim.coreLift.toFixed(2);
  const cloudZ = +anim.cloudLift.toFixed(2);

  // Helper to render crisp isometric turntable guide ring on stationary plinth surface
  const renderTurntableRing = (ox: number, oy: number, radius: number, z: number) => {
    const ringPts: Point2D[] = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      ringPts.push(project3D(ox, oy, Math.cos(a) * radius, Math.sin(a) * radius, z, 0, pitch));
    }
    return (
      <polygon
        points={pts(ringPts)}
        fill="none"
        stroke="var(--line-strong)"
        strokeOpacity="0.35"
        strokeWidth="0.75"
        strokeDasharray="3 3"
      />
    );
  };

  // Builds Assembly 1 (Rotating 3D Laptop + Companion Mobile) with exact floor-plane 3D depth sorting
  const renderOpsRotatingScene = () => {
    const p = (u: number, v: number, z: number) => project3D(opsOx, opsOy, u, v, z + opsZ, opsYaw, pitch);

    const laptopBaseSpec: Box3DSpec = {
      u: -34,
      v: -22,
      z: 0 + opsZ,
      du: 52,
      dv: 42,
      dz: 5,
      topFill: "var(--paper)",
      posUFill: "var(--plane)",
      negUFill: "var(--paper-split)",
      posVFill: "var(--paper-card)",
      negVFill: "var(--paper-card)",
      stroke: "var(--ink)",
      strokeWidth: focusZone === "ops" ? 1.15 : 0.95,
    };

    const mobileSpec: Box3DSpec = {
      u: 24,
      v: 0,
      z: 0 + opsZ,
      du: 15,
      dv: 24,
      dz: 4,
      topFill: "var(--paper)",
      posUFill: "var(--plane)",
      negUFill: "var(--paper-split)",
      posVFill: "var(--paper-card)",
      negVFill: "var(--paper-card)",
      stroke: "var(--ink)",
      strokeWidth: 0.9,
    };

    // Hinged Laptop Screen Lid (true 3D thin slab rotated around back edge v=-20)
    const lidH = 42 + lidLift;
    const lidBackTilt = -17 - lidLift * 0.45;
    // Compare horizontal floor projection depth (z = 0) so vertical height never mis-sorts side-by-side parts
    const lidFloorDepth = p(-8, -20 + lidBackTilt * 0.5, -opsZ).depth;
    const baseFloorDepth = p(-8, -1, -opsZ).depth;
    const mobileFloorDepth = p(31.5, 12, -opsZ).depth;

    const items: Array<{ id: string; depth: number; render: () => React.ReactNode }> = [
      {
        id: "laptop-base",
        depth: baseFloorDepth,
        render: () => {
          const kb0 = p(-27, -14, 5);
          const kb1 = p(10, -14, 5);
          const kb2 = p(10, 7, 5);
          const kb3 = p(-27, 7, 5);
          const tp0 = p(-15, 10, 5);
          const tp1 = p(-2, 10, 5);
          const tp2 = p(-2, 16, 5);
          const tp3 = p(-15, 16, 5);
          const topVisible = isFrontFacing([p(-34, -22, 5), p(18, -22, 5), p(18, 20, 5), p(-34, 20, 5)]);
          return (
            <g key="laptop-base">
              {renderSortedBox("laptop-chassis", opsOx, opsOy, opsYaw, pitch, laptopBaseSpec)}
              {topVisible && (
                <g fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="0.72">
                  <polygon points={pts([kb0, kb1, kb2, kb3])} />
                  <polygon points={pts([tp0, tp1, tp2, tp3])} />
                </g>
              )}
            </g>
          );
        },
      },
      {
        id: "laptop-lid",
        depth: lidFloorDepth,
        render: () => {
          const hL = p(-32, -20, 5);
          const hR = p(16, -20, 5);
          const topL = p(-32, -20 + lidBackTilt, 5 + lidH);
          const topR = p(16, -20 + lidBackTilt, 5 + lidH);
          const frontVisible = isFrontFacing([topL, topR, hR, hL]);
          const innerBL = p(-28, -20 + lidBackTilt * 0.08, 8.5);
          const innerBR = p(12, -20 + lidBackTilt * 0.08, 8.5);
          const innerTL = p(-28, -20 + lidBackTilt * 0.9, 1.5 + lidH);
          const innerTR = p(12, -20 + lidBackTilt * 0.9, 1.5 + lidH);
          const bar1a = p(-24, -20 + lidBackTilt * 0.72, 1.5 + lidH * 0.78);
          const bar1b = p(0, -20 + lidBackTilt * 0.72, 1.5 + lidH * 0.78);
          const bar2a = p(-24, -20 + lidBackTilt * 0.54, 1.5 + lidH * 0.6);
          const bar2b = p(7, -20 + lidBackTilt * 0.54, 1.5 + lidH * 0.6);
          const bar3a = p(-24, -20 + lidBackTilt * 0.36, 1.5 + lidH * 0.42);
          const bar3b = p(3, -20 + lidBackTilt * 0.36, 1.5 + lidH * 0.42);
          const lidBackDot = p(-8, -20 + lidBackTilt * 0.5, 5 + lidH * 0.5);

          return (
            <g key="laptop-lid" strokeLinejoin="round">
              <polygon
                points={pts(frontVisible ? [topL, topR, hR, hL] : [hL, hR, topR, topL])}
                fill={frontVisible ? "var(--paper)" : "var(--paper-card)"}
                stroke="var(--ink)"
                strokeWidth={focusZone === "ops" ? 1.2 : 1}
              />
              {frontVisible ? (
                <>
                  <polygon
                    points={pts([innerBL, innerBR, innerTR, innerTL])}
                    fill="var(--paper-card)"
                    stroke="var(--line-strong)"
                    strokeWidth="0.72"
                  />
                  <line x1={bar1a.x} y1={bar1a.y} x2={bar1b.x} y2={bar1b.y} stroke="var(--signal)" strokeWidth="1.6" />
                  <line x1={bar2a.x} y1={bar2a.y} x2={bar2b.x} y2={bar2b.y} stroke="var(--ink)" strokeWidth="0.95" />
                  <line x1={bar3a.x} y1={bar3a.y} x2={bar3b.x} y2={bar3b.y} stroke="var(--line-strong)" strokeWidth="0.95" />
                </>
              ) : (
                <circle
                  cx={lidBackDot.x}
                  cy={lidBackDot.y}
                  r="3"
                  fill="var(--paper)"
                  stroke="var(--ink-soft)"
                  strokeWidth="0.8"
                />
              )}
            </g>
          );
        },
      },
      {
        id: "mobile-device",
        depth: mobileFloorDepth,
        render: () => (
          <g key="mobile-device">
            {renderSortedBox("mobile-body", opsOx, opsOy, opsYaw, pitch, mobileSpec)}
          </g>
        ),
      },
    ];

    items.sort((a, b) => a.depth - b.depth);
    return items.map((item) => item.render());
  };

  // Builds Assembly 2 (Rotating 3D 4-Layer SaaS Stack)
  const renderCoreRotatingScene = () => {
    const p = (u: number, v: number, z: number) => project3D(coreOx, coreOy, u, v, z + coreZ, coreYaw, pitch);
    const guideCoords: Array<[number, number]> = [
      [-40, -36],
      [40, -36],
      [40, 36],
      [-40, 36],
    ];
    const guides = guideCoords.map(([cu, cv]) => ({
      bot: p(cu, cv, 0),
      top: p(cu, cv, layerGap * 3 + 9),
      depth: p(cu, cv, -coreZ).depth,
    }));

    // Layer 3 KPI sub-columns depth-sorted among themselves before drawing on Layer 3 top surface
    const kpiCols = [0, 1, 2].map((idx) => {
      const cu = -2 + idx * 12;
      const cv = 12;
      const h = 8 + idx * 5.5;
      return {
        idx,
        depth: p(cu + 3.5, cv + 3.5, -coreZ).depth,
        spec: {
          u: cu,
          v: cv,
          z: layerGap * 2 + 8 + coreZ,
          du: 7,
          dv: 7,
          dz: h,
          topFill: idx === 2 ? "var(--signal)" : "var(--paper)",
          posVFill: idx === 2 ? "var(--signal-text)" : "var(--paper-card)",
          negVFill: idx === 2 ? "var(--signal-text)" : "var(--paper-card)",
          posUFill: idx === 2 ? "var(--signal-text)" : "var(--plane)",
          negUFill: idx === 2 ? "var(--signal-text)" : "var(--plane)",
          stroke: "var(--ink)",
          strokeWidth: 0.72,
        } satisfies Box3DSpec,
      };
    });
    kpiCols.sort((a, b) => a.depth - b.depth);

    return (
      <>
        {/* Back alignment guides */}
        <g stroke="var(--line-strong)" strokeOpacity="0.48" strokeWidth="0.72" strokeDasharray="3 3">
          {guides
            .filter((g) => g.depth < 0)
            .map((g, i) => (
              <line key={`bg-${i}`} x1={g.bot.x} y1={g.bot.y} x2={g.top.x} y2={g.top.y} />
            ))}
        </g>

        {/* Layer 1: Database Core */}
        {renderSortedBox("core-l1", coreOx, coreOy, coreYaw, pitch, {
          u: -40,
          v: -36,
          z: 0 + coreZ,
          du: 80,
          dv: 72,
          dz: 8,
          topFill: "var(--paper-card)",
          posVFill: "var(--paper-split)",
          negVFill: "var(--paper-split)",
          posUFill: "var(--plane)",
          negUFill: "var(--plane)",
          stroke: "var(--ink)",
          strokeWidth: 0.95,
        })}

        {/* Layer 2: API & Auth Layer */}
        {renderSortedBox("core-l2", coreOx, coreOy, coreYaw, pitch, {
          u: -40,
          v: -36,
          z: layerGap + coreZ,
          du: 80,
          dv: 72,
          dz: 7,
          topFill: "var(--paper)",
          stroke: "var(--ink)",
          strokeWidth: 0.95,
        })}
        {(() => {
          const a0 = p(-24, 0, layerGap + 7);
          const a1 = p(24, 0, layerGap + 7);
          const a2 = p(0, -20, layerGap + 7);
          const a3 = p(0, 20, layerGap + 7);
          return (
            <g stroke="var(--line-strong)" strokeWidth="0.8">
              <line x1={a0.x} y1={a0.y} x2={a1.x} y2={a1.y} />
              <line x1={a2.x} y1={a2.y} x2={a3.x} y2={a3.y} />
            </g>
          );
        })()}

        {/* Layer 3: Operations Dashboard + 3D KPI Columns */}
        {renderSortedBox("core-l3", coreOx, coreOy, coreYaw, pitch, {
          u: -40,
          v: -36,
          z: layerGap * 2 + coreZ,
          du: 80,
          dv: 72,
          dz: 8,
          topFill: "var(--paper)",
          stroke: "var(--ink)",
          strokeWidth: focusZone === "core" ? 1.25 : 1.05,
        })}
        {(() => {
          const sb0 = p(-31, -27, layerGap * 2 + 8);
          const sb1 = p(-14, -27, layerGap * 2 + 8);
          const sb2 = p(-14, 25, layerGap * 2 + 8);
          const sb3 = p(-31, 25, layerGap * 2 + 8);
          const ch0 = p(-7, -23, layerGap * 2 + 8);
          const ch1 = p(31, -23, layerGap * 2 + 8);
          const ch2 = p(31, 3, layerGap * 2 + 8);
          const ch3 = p(-7, 3, layerGap * 2 + 8);
          return (
            <g>
              <polygon
                points={pts([sb0, sb1, sb2, sb3])}
                fill="var(--paper-card)"
                stroke="var(--line-strong)"
                strokeWidth="0.72"
              />
              <polygon
                points={pts([ch0, ch1, ch2, ch3])}
                fill="var(--signal-tint)"
                stroke="var(--signal)"
                strokeWidth="0.88"
              />
            </g>
          );
        })()}
        {kpiCols.map((c) => renderSortedBox(`core-kpi-${c.idx}`, coreOx, coreOy, coreYaw, pitch, c.spec))}

        {/* Layer 4: Top Floating Frame */}
        {renderSortedBox("core-l4", coreOx, coreOy, coreYaw, pitch, {
          u: -23,
          v: -21,
          z: layerGap * 3 + 4 + coreZ,
          du: 46,
          dv: 42,
          dz: 5,
          topFill: "var(--paper)",
          posVFill: "var(--paper-card)",
          negVFill: "var(--paper-card)",
          stroke: "var(--ink)",
          strokeWidth: 1.08,
        })}

        {/* Front alignment guides */}
        <g stroke="var(--line-strong)" strokeOpacity="0.48" strokeWidth="0.72" strokeDasharray="3 3">
          {guides
            .filter((g) => g.depth >= 0)
            .map((g, i) => (
              <line key={`fg-${i}`} x1={g.bot.x} y1={g.bot.y} x2={g.top.x} y2={g.top.y} />
            ))}
        </g>
      </>
    );
  };

  // Builds Assembly 3 (Rotating 3D Cloud Server Stack + 3x3 Rising AI Pillars) with exact floor-plane depth sorting
  const renderCloudRotatingScene = () => {
    const p = (u: number, v: number, z: number) => project3D(cloudOx, cloudOy, u, v, z + cloudZ, cloudYaw, pitch);

    const serverFloorDepth = p(-18, 0, -cloudZ).depth;

    const pillarItems = PILLAR_COORDS.map(({ row, col, base }, idx) => {
      const wave = Math.sin(anim.phase * 1.65 + row * 0.9 + col * 0.7) * 5.5;
      const boost = focusZone === "cloud" ? (row + col) * 2.5 : 0;
      const pillarH = Math.max(8, +(base + wave + boost).toFixed(1));
      const isPeak = idx === 4 || idx === 8;
      const pu = 6 + col * 12;
      const pv = -15 + row * 12;
      return {
        id: `pillar-${row}-${col}`,
        depth: p(pu + 4.5, pv + 4.5, -cloudZ).depth,
        render: () => {
          const topCenter = p(pu + 4.5, pv + 4.5, pillarH);
          const antennaTip = p(pu + 4.5, pv + 4.5, pillarH + 14);
          return (
            <g key={`pillar-${row}-${col}`}>
              {renderSortedBox(`pbox-${row}-${col}`, cloudOx, cloudOy, cloudYaw, pitch, {
                u: pu,
                v: pv,
                z: 0 + cloudZ,
                du: 9,
                dv: 9,
                dz: pillarH,
                topFill: isPeak ? "var(--signal-tint)" : "var(--paper)",
                posVFill: isPeak ? "var(--signal)" : "var(--paper-card)",
                negVFill: isPeak ? "var(--signal)" : "var(--paper-card)",
                posUFill: isPeak ? "var(--signal-text)" : "var(--plane)",
                negUFill: isPeak ? "var(--signal-text)" : "var(--plane)",
                stroke: isPeak ? "var(--ink)" : "var(--ink-soft)",
                strokeWidth: 0.85,
              })}
              {isPeak && (
                <g>
                  <line
                    x1={topCenter.x}
                    y1={topCenter.y}
                    x2={antennaTip.x}
                    y2={antennaTip.y}
                    stroke="var(--signal)"
                    strokeWidth="0.95"
                    strokeDasharray="2 2"
                  />
                  <circle cx={antennaTip.x} cy={antennaTip.y} r="2.2" fill="var(--signal)" />
                </g>
              )}
            </g>
          );
        },
      };
    });

    const serverGroupItem = {
      id: "server-stack",
      depth: serverFloorDepth,
      render: () => (
        <g key="server-stack">
          {/* Modular 4-Tier Floating Cloud Compute Rack (clean 360-degree geometry) */}
          {[0, 14, 28, 42].map((bz, idx) =>
            renderSortedBox(`rack-blade-${bz}`, cloudOx, cloudOy, cloudYaw, pitch, {
              u: -36,
              v: -17 + (idx === 1 ? bladeSlide : idx === 2 ? bladeSlide * 0.45 : 0),
              z: bz + cloudZ,
              du: 34,
              dv: 32,
              dz: 8,
              topFill: idx === 1 ? "var(--signal-tint)" : idx === 3 ? "var(--paper)" : "var(--paper-card)",
              posVFill: idx === 1 ? "var(--signal)" : "var(--paper-card)",
              negVFill: idx === 1 ? "var(--signal)" : "var(--paper-card)",
              posUFill: "var(--plane)",
              negUFill: "var(--paper-split)",
              stroke: "var(--ink)",
              strokeWidth: idx === 3 ? 1 : 0.88,
            })
          )}
        </g>
      ),
    };

    const combined = [serverGroupItem, ...pillarItems];
    combined.sort((a, b) => a.depth - b.depth);
    return combined.map((item) => item.render());
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-hero-architecture="true"
      className="relative h-full w-full select-none overflow-hidden bg-[var(--hero-stage-edge)]"
    >
      {/* Warm architectural stone backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--hero-stage-center)_0%,var(--hero-stage-edge)_78%)]"
      />

      <svg
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Interactive rotating 3D isometric diagram featuring subtle CloudBoolean line typography behind clickable operations, SaaS, and cloud AI architecture islands"
        className="relative block h-full w-full"
      >
        <defs>
          <pattern id={gridId} width="38" height="38" patternUnits="userSpaceOnUse">
            <path
              d="M 38 0 L 0 0 0 38"
              fill="none"
              stroke="var(--ink-soft)"
              strokeWidth="0.6"
              strokeOpacity="0.12"
            />
            <path
              d="M 0 -2.5 L 0 2.5 M -2.5 0 L 2.5 0"
              fill="none"
              stroke="var(--ink-soft)"
              strokeWidth="0.65"
              strokeOpacity="0.22"
            />
          </pattern>

          <pattern id={hatchId} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="var(--ink)" fillOpacity="0.015" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="var(--ink)"
              strokeWidth="0.7"
              strokeOpacity="0.08"
            />
          </pattern>

          <radialGradient id={glowId} cx="50%" cy="56%" r="38%">
            <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.18" />
            <stop offset="55%" stopColor="var(--signal)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={fadeGradId} cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="68%" stopColor="white" stopOpacity="0.82" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id={fadeMaskId}>
            <rect x="0" y="0" width="1200" height="520" fill={`url(#${fadeGradId})`} />
          </mask>
        </defs>

        {/* LAYER 1: Drafting Grid & Ambient Warm Glow */}
        <g mask={`url(#${fadeMaskId})`} className="hero-hatch-reveal">
          <rect x="0" y="0" width="1200" height="520" fill={`url(#${gridId})`} />

          <g stroke="var(--ink-soft)" strokeOpacity="0.11" strokeWidth="0.7" strokeDasharray="4 6">
            <line x1="160" y1="450" x2="960" y2="-10" />
            <line x1="250" y1="535" x2="1090" y2="50" />
            <line x1="140" y1="65" x2="980" y2="550" />
            <line x1="240" y1="-25" x2="1040" y2="438" />
          </g>

          <g stroke="var(--ink-soft)" strokeOpacity="0.28" strokeWidth="0.9" fill="none">
            <path d="M 332 62 L 316 62 L 316 78" />
            <path d="M 868 62 L 884 62 L 884 78" />
            <path d="M 316 442 L 316 458 L 332 458" />
            <path d="M 884 442 L 884 458 L 868 458" />
          </g>
        </g>

        <rect x="0" y="0" width="1200" height="520" fill={`url(#${glowId})`} />

        {/* LAYER 2: Sculpted Line-Workmark Backdrop ("CLOUD BOOLEAN") */}
        <g transform={`translate(${bgParallaxX}, ${bgParallaxY})`} aria-hidden="true">
          <line
            x1="316"
            y1="258"
            x2="884"
            y2="258"
            stroke="var(--ink-soft)"
            strokeOpacity="0.18"
            strokeWidth="0.75"
            strokeDasharray="3 5"
          />

          <g
            transform="translate(4, 3)"
            fill="none"
            stroke="var(--ink)"
            strokeOpacity="0.09"
            strokeWidth="0.75"
            className="hero-sketch-stroke"
            style={{
              fontFamily: '"Space Grotesk", "Manrope", sans-serif',
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            <text x="600" y="142" textAnchor="middle" fontSize="98">
              CLOUD
            </text>
            <text x="600" y="236" textAnchor="middle" fontSize="98">
              BOOLEAN
            </text>
          </g>

          <g
            fill={`url(#${hatchId})`}
            stroke="var(--ink)"
            strokeOpacity="0.18"
            strokeWidth="0.95"
            className="hero-sketch-stroke hero-hatch-reveal"
            style={{
              fontFamily: '"Space Grotesk", "Manrope", sans-serif',
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            <text x="600" y="142" textAnchor="middle" fontSize="98">
              CLOUD
            </text>
            <text x="600" y="236" textAnchor="middle" fontSize="98">
              BOOLEAN
            </text>
          </g>
        </g>

        {/* Reset hover zone cleanly when pointer returns to open grid */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="520"
          fill="transparent"
          onPointerEnter={() => activateZone("all")}
        />

        {/* LAYER 3: 3D Rotating Turntable Assemblies above Stepped Plinths */}
        <g transform={`translate(${fgParallaxX}, ${fgParallaxY})`} className="hero-stage-rise">
          {/* Cast Shadows beneath Plinths */}
          <g fill="var(--ink)">
            {[
              { ox: cloudOx, oy: cloudOy + 18, u: -54, v: -44, du: 118, dv: 98, op: focusZone === "cloud" ? 0.1 : 0.075 },
              { ox: coreOx, oy: coreOy + 18, u: -60, v: -56, du: 120, dv: 112, op: focusZone === "core" ? 0.1 : 0.075 },
              { ox: opsOx, oy: opsOy + 18, u: -56, v: -46, du: 116, dv: 96, op: focusZone === "ops" ? 0.1 : 0.075 },
            ].map((s, idx) => (
              <polygon
                key={idx}
                fillOpacity={s.op}
                points={pts([
                  project3D(s.ox, s.oy, s.u, s.v, -8, 0, pitch),
                  project3D(s.ox, s.oy, s.u + s.du, s.v, -8, 0, pitch),
                  project3D(s.ox, s.oy, s.u + s.du, s.v + s.dv, -8, 0, pitch),
                  project3D(s.ox, s.oy, s.u, s.v + s.dv, -8, 0, pitch),
                ])}
              />
            ))}
          </g>

          {/* Bridge Conduits + Travelling Signal Dots */}
          <g fill="none">
            <path
              d={`M ${opsOut.x} ${opsOut.y} L ${coreInW.x} ${coreInW.y}`}
              stroke="var(--ink-soft)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d={`M ${opsOut.x} ${opsOut.y} L ${coreInW.x} ${coreInW.y}`}
              stroke="var(--signal)"
              strokeWidth="1.6"
              strokeDasharray="6 18"
              className="hero-signal-flow"
            />
            <path
              d={`M ${coreOutE.x} ${coreOutE.y} L ${cloudIn.x} ${cloudIn.y}`}
              stroke="var(--ink-soft)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d={`M ${coreOutE.x} ${coreOutE.y} L ${cloudIn.x} ${cloudIn.y}`}
              stroke="var(--signal)"
              strokeWidth="1.6"
              strokeDasharray="6 18"
              className="hero-signal-flow"
            />
            <circle cx={packet1Pos.x} cy={packet1Pos.y} r="5.2" fill="var(--signal)" fillOpacity="0.22" />
            <circle cx={packet1Pos.x} cy={packet1Pos.y} r="2.2" fill="var(--signal)" />
            <circle cx={packet2Pos.x} cy={packet2Pos.y} r="5.2" fill="var(--signal)" fillOpacity="0.22" />
            <circle cx={packet2Pos.x} cy={packet2Pos.y} r="2.2" fill="var(--signal)" />
          </g>

          {/* ASSEMBLY 3 (BACK-RIGHT): Cloud & AI 3D Rotating Turntable */}
          <g
            role="link"
            tabIndex={0}
            aria-label={ZONE_META.cloud.aria}
            onClick={() => navigate(ZONE_META.cloud.to)}
            onKeyDown={handleIslandKeyDown("cloud")}
            onPointerEnter={() => activateZone("cloud")}
            onFocus={() => activateZone("cloud")}
            onBlur={() => activateZone("all")}
            className="cursor-pointer focus:outline-none"
            style={{ opacity: zoneOpacity("cloud"), transition: "opacity 220ms ease" }}
          >
            <polygon
              fill="transparent"
              points={pts([
                project3D(cloudOx, cloudOy, -58, -48, 65, 0, pitch),
                project3D(cloudOx, cloudOy, 68, -48, 65, 0, pitch),
                project3D(cloudOx, cloudOy, 68, 58, -10, 0, pitch),
                project3D(cloudOx, cloudOy, -58, 58, -10, 0, pitch),
              ])}
            />
            {renderSortedBox("cloud-plinth", cloudOx, cloudOy, 0, pitch, {
              u: -54,
              v: -44,
              z: -8 + cloudZ,
              du: 118,
              dv: 98,
              dz: 8,
              topFill: "var(--paper)",
              stroke: focusZone === "cloud" ? "var(--signal)" : "var(--ink-soft)",
              strokeWidth: focusZone === "cloud" ? 1.35 : 0.9,
            })}
            {renderTurntableRing(cloudOx, cloudOy, 42, cloudZ)}
            {renderCloudRotatingScene()}
          </g>

          {/* ASSEMBLY 2 (CENTER): SaaS & ERP 3D Rotating Turntable */}
          <g
            role="link"
            tabIndex={0}
            aria-label={ZONE_META.core.aria}
            onClick={() => navigate(ZONE_META.core.to)}
            onKeyDown={handleIslandKeyDown("core")}
            onPointerEnter={() => activateZone("core")}
            onFocus={() => activateZone("core")}
            onBlur={() => activateZone("all")}
            className="cursor-pointer focus:outline-none"
            style={{ opacity: zoneOpacity("core"), transition: "opacity 220ms ease" }}
          >
            <polygon
              fill="transparent"
              points={pts([
                project3D(coreOx, coreOy, -64, -60, layerGap * 3 + 22, 0, pitch),
                project3D(coreOx, coreOy, 64, -60, layerGap * 3 + 22, 0, pitch),
                project3D(coreOx, coreOy, 64, 60, -10, 0, pitch),
                project3D(coreOx, coreOy, -64, 60, -10, 0, pitch),
              ])}
            />
            {renderSortedBox("core-plinth", coreOx, coreOy, 0, pitch, {
              u: -60,
              v: -56,
              z: -8 + coreZ,
              du: 120,
              dv: 112,
              dz: 8,
              topFill: "var(--paper)",
              stroke: focusZone === "core" ? "var(--signal)" : "var(--ink-soft)",
              strokeWidth: focusZone === "core" ? 1.35 : 0.9,
            })}
            {renderTurntableRing(coreOx, coreOy, 50, coreZ)}
            {renderCoreRotatingScene()}
          </g>

          {/* ASSEMBLY 1 (FRONT-LEFT): Operations Console 3D Rotating Turntable */}
          <g
            role="link"
            tabIndex={0}
            aria-label={ZONE_META.ops.aria}
            onClick={() => navigate(ZONE_META.ops.to)}
            onKeyDown={handleIslandKeyDown("ops")}
            onPointerEnter={() => activateZone("ops")}
            onFocus={() => activateZone("ops")}
            onBlur={() => activateZone("all")}
            className="cursor-pointer focus:outline-none"
            style={{ opacity: zoneOpacity("ops"), transition: "opacity 220ms ease" }}
          >
            <polygon
              fill="transparent"
              points={pts([
                project3D(opsOx, opsOy, -60, -50, 65, 0, pitch),
                project3D(opsOx, opsOy, 62, -50, 65, 0, pitch),
                project3D(opsOx, opsOy, 62, 52, -10, 0, pitch),
                project3D(opsOx, opsOy, -60, 52, -10, 0, pitch),
              ])}
            />
            {renderSortedBox("ops-plinth", opsOx, opsOy, 0, pitch, {
              u: -56,
              v: -46,
              z: -8 + opsZ,
              du: 116,
              dv: 96,
              dz: 8,
              topFill: "var(--paper)",
              stroke: focusZone === "ops" ? "var(--signal)" : "var(--ink-soft)",
              strokeWidth: focusZone === "ops" ? 1.35 : 0.9,
            })}
            {renderTurntableRing(opsOx, opsOy, 42, opsZ)}
            {renderOpsRotatingScene()}
          </g>
        </g>
      </svg>

      {/* Interactive micro-shortcut pill appearing cleanly on tablet/desktop hover/focus */}
      {focusZone !== "all" && (
        <div className="pointer-events-none absolute inset-x-0 z-10 hidden justify-center sm:top-3 sm:flex lg:top-auto lg:bottom-9">
          <Link
            to={ZONE_META[focusZone].to}
            onPointerEnter={() => activateZone(focusZone)}
            className="paper-glass pointer-events-auto inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
            <span>{ZONE_META[focusZone].label}</span>
            <ArrowUpRight className="h-3 w-3 text-[var(--signal-text)]" />
          </Link>
        </div>
      )}
    </div>
  );
}
