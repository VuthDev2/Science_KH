// ==============================================================================
// ScienceKH — Realistic 3D Acid-Base Titration Apparatus (React Three Fiber)
// Procedural borosilicate glassware (LatheGeometry), interactive 3D stopcock,
// dynamic burette meniscus, falling droplets, swirling magnetic stir bar,
// smooth indicator color transitions, and camera presets.
// ==============================================================================

import { useRef, useMemo, useState, useEffect, Component, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html, Environment } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { IndicatorType } from "@/lib/labs/titration-engine";

export type CameraPreset = "bench" | "meniscus" | "flask";

export interface Titration3DSceneProps {
  volBase: number; // 0 to 50 mL
  totalSolutionVolMl: number; // 25 to 75 mL
  currentPH: number;
  indicator: IndicatorType;
  indicatorColorRgba: string;
  isDropping: boolean;
  isContinuousDrip: boolean;
  isStirring: boolean;
  isKhmer?: boolean;
  onToggleContinuousDrip: () => void;
  onDispenseDrop: () => void;
}

/** Parse `rgba(r, g, b, a)` into a THREE.Color + opacity */
function parseRgbaColor(rgba: string): { color: THREE.Color; opacity: number } {
  const match = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i);
  if (!match) {
    return { color: new THREE.Color("#e2e8f0"), opacity: 0.45 };
  }
  const r = Number(match[1]) / 255;
  const g = Number(match[2]) / 255;
  const b = Number(match[3]) / 255;
  const a = match[4] !== undefined ? Number(match[4]) : 0.75;
  return { color: new THREE.Color(r, g, b), opacity: Math.max(0.35, a) };
}

/** Camera controller that smoothly animates between presets when requested */
function CameraRig({
  preset,
  controlsRef,
}: {
  preset: CameraPreset;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(2.8, 2.35, 4.4));
  const targetLook = useRef(new THREE.Vector3(0, 1.45, 0));
  const isAnimating = useRef(false);

  useEffect(() => {
    if (preset === "bench") {
      targetPos.current.set(2.8, 2.35, 4.4);
      targetLook.current.set(0, 1.45, 0);
    } else if (preset === "meniscus") {
      targetPos.current.set(0.65, 2.65, 1.35);
      targetLook.current.set(0, 2.55, 0);
    } else if (preset === "flask") {
      targetPos.current.set(1.15, 1.1, 1.65);
      targetLook.current.set(0, 0.65, 0);
    }
    isAnimating.current = true;
  }, [preset]);

  useFrame((_, delta) => {
    if (!isAnimating.current) return;
    const step = 1 - Math.exp(-delta * 6);
    camera.position.lerp(targetPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(targetPos.current) < 0.02) {
      isAnimating.current = false;
    }
  });

  return null;
}

/** Authentic 250 mL Erlenmeyer Flask profile using LatheGeometry */
function ErlenmeyerFlask({
  totalSolutionVolMl,
  indicatorColorRgba,
  indicator,
  isStirring,
  dropImpactTime,
}: {
  totalSolutionVolMl: number;
  indicatorColorRgba: string;
  indicator: IndicatorType;
  isStirring: boolean;
  dropImpactTime: number;
}) {
  const stirBarRef = useRef<THREE.Mesh>(null);
  const liquidMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const liquidMeshRef = useRef<THREE.Mesh>(null);
  const plumeRef = useRef<THREE.Mesh>(null);

  const flaskGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.47, 0.05),
      new THREE.Vector2(0.46, 0.12),
      new THREE.Vector2(0.16, 0.68),
      new THREE.Vector2(0.145, 0.92),
      new THREE.Vector2(0.175, 0.97),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Fill fraction from 25 mL (initial) to 75 mL (max)
  const fillFraction = THREE.MathUtils.clamp((totalSolutionVolMl - 10) / 70, 0.2, 0.72);
  const liquidHeight = 0.14 + fillFraction * 0.42;

  const liquidGeo = useMemo(() => {
    const topRadius = THREE.MathUtils.lerp(0.44, 0.18, (liquidHeight - 0.05) / 0.63);
    const pts = [
      new THREE.Vector2(0.0, 0.02),
      new THREE.Vector2(0.43, 0.02),
      new THREE.Vector2(0.445, 0.07),
      new THREE.Vector2(topRadius, liquidHeight),
      new THREE.Vector2(0.0, liquidHeight),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, [liquidHeight]);

  const parsedColor = useMemo(() => parseRgbaColor(indicatorColorRgba), [indicatorColorRgba]);
  const plumeColor = useMemo(() => {
    if (indicator === "phenolphthalein") return new THREE.Color("#ec4899");
    if (indicator === "bromothymol_blue") return new THREE.Color("#2563eb");
    return new THREE.Color("#eab308");
  }, [indicator]);

  useFrame((state, delta) => {
    if (stirBarRef.current && isStirring) {
      stirBarRef.current.rotation.y += delta * 18;
    }
    if (liquidMatRef.current) {
      liquidMatRef.current.color.lerp(parsedColor.color, 1 - Math.exp(-delta * 6));
      liquidMatRef.current.opacity = THREE.MathUtils.lerp(
        liquidMatRef.current.opacity,
        parsedColor.opacity,
        1 - Math.exp(-delta * 6)
      );
    }
    if (liquidMeshRef.current && isStirring) {
      // Subtle swirling wobble
      liquidMeshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 7) * 0.015;
      liquidMeshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 7) * 0.015;
    } else if (liquidMeshRef.current) {
      liquidMeshRef.current.rotation.z = THREE.MathUtils.lerp(liquidMeshRef.current.rotation.z, 0, delta * 5);
      liquidMeshRef.current.rotation.x = THREE.MathUtils.lerp(liquidMeshRef.current.rotation.x, 0, delta * 5);
    }

    // Transient indicator plume flash at the surface when a drop hits
    if (plumeRef.current) {
      const elapsed = state.clock.elapsedTime - dropImpactTime;
      if (elapsed >= 0 && elapsed < 0.75) {
        const progress = elapsed / 0.75;
        const scale = 0.4 + progress * 1.4;
        plumeRef.current.visible = true;
        plumeRef.current.scale.set(scale, 0.35 + progress * 0.4, scale);
        const mat = plumeRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - progress) * 0.65;
      } else {
        plumeRef.current.visible = false;
      }
    }
  });

  return (
    <group position={[0, 0.24, 0]}>
      {/* Internal Solution */}
      <mesh ref={liquidMeshRef} geometry={liquidGeo}>
        <meshPhysicalMaterial
          ref={liquidMatRef}
          color={parsedColor.color}
          transparent
          opacity={parsedColor.opacity}
          roughness={0.12}
          metalness={0.0}
          ior={1.33}
          transmission={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Drop Impact Swirl Plume */}
      <mesh ref={plumeRef} position={[0, liquidHeight - 0.02, 0]} visible={false}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={plumeColor} transparent opacity={0.6} depthWrite={false} />
      </mesh>

      {/* Spinning PTFE Magnetic Stir Bar */}
      <mesh ref={stirBarRef} position={[0, 0.045, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.022, 0.11, 8, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.05} />
      </mesh>

      {/* Outer Borosilicate Glass Flask */}
      <mesh geometry={flaskGeo} castShadow>
        <meshPhysicalMaterial
          color="#e0f2fe"
          transparent
          opacity={0.32}
          roughness={0.06}
          metalness={0.02}
          ior={1.48}
          reflectivity={0.9}
          transmission={0.78}
          thickness={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/** 50 mL Graduated Glass Burette with Dynamic Meniscus & Interactive Stopcock */
function BuretteAssembly({
  volBase,
  isOpen,
  isKhmer,
  onToggleStopcock,
}: {
  volBase: number;
  isOpen: boolean;
  isKhmer?: boolean;
  onToggleStopcock: () => void;
}) {
  const valveRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  useFrame((_, delta) => {
    if (valveRef.current) {
      const targetRot = isOpen ? Math.PI / 2 : 0;
      valveRef.current.rotation.z = THREE.MathUtils.lerp(
        valveRef.current.rotation.z,
        targetRot,
        1 - Math.exp(-delta * 12)
      );
    }
  });

  // Burette liquid column: 50 mL = full height (1.65), 0 mL remaining = 0.04
  const maxColHeight = 1.65;
  const remainingFraction = THREE.MathUtils.clamp((50 - volBase) / 50, 0.02, 1);
  const colHeight = maxColHeight * remainingFraction;
  const buretteBaseY = 1.62;

  return (
    <group position={[0, 0, 0]}>
      {/* Burette Glass Cylinder */}
      <mesh position={[0, buretteBaseY + maxColHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.065, maxColHeight + 0.14, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#e0f2fe"
          transparent
          opacity={0.34}
          roughness={0.06}
          ior={1.48}
          transmission={0.8}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Graduation Rings (0, 10, 20, 30, 40, 50 mL) */}
      {[0, 10, 20, 30, 40, 50].map((ml) => {
        const y = buretteBaseY + ((50 - ml) / 50) * maxColHeight;
        return (
          <mesh key={ml} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.067, 0.003, 6, 32]} />
            <meshBasicMaterial color={ml === 25 ? "#10b981" : "#cbd5e1"} transparent opacity={0.75} />
          </mesh>
        );
      })}

      {/* NaOH Titrant Liquid Column */}
      <mesh position={[0, buretteBaseY + colHeight / 2, 0]}>
        <cylinderGeometry args={[0.056, 0.056, colHeight, 24]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          transparent
          opacity={0.62}
          roughness={0.1}
          ior={1.33}
        />
      </mesh>

      {/* Concave Meniscus Ring at Top of Column */}
      <mesh position={[0, buretteBaseY + colHeight, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.048, 0.007, 10, 24]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.9} />
      </mesh>

      {/* Tapered Glass Tip */}
      <mesh position={[0, 1.41, 0]}>
        <cylinderGeometry args={[0.055, 0.015, 0.24, 24]} />
        <meshPhysicalMaterial
          color="#e0f2fe"
          transparent
          opacity={0.4}
          roughness={0.08}
          ior={1.48}
        />
      </mesh>

      {/* Interactive PTFE Stopcock Valve */}
      <group
        position={[0, 1.52, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleStopcock();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Valve Housing */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.16, 20]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.3} />
        </mesh>

        {/* Rotating Stopcock Handle */}
        <group ref={valveRef} position={[0.1, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.03, 0.18, 0.04]} />
            <meshStandardMaterial
              color={isOpen ? "#10b981" : hovered ? "#38bdf8" : "#0284c7"}
              emissive={isOpen ? "#059669" : hovered ? "#0284c7" : "#000000"}
              emissiveIntensity={isOpen || hovered ? 0.45 : 0}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Subtle interactive badge on hover */}
        {hovered && (
          <Html position={[0.28, 0.08, 0]} center distanceFactor={6}>
            <div className="px-2 py-1 rounded-lg bg-slate-900/90 border border-cyan-400/50 text-[10px] font-bold text-cyan-200 whitespace-nowrap pointer-events-none shadow-lg">
              {isOpen
                ? isKhmer
                  ? "បិទក្បាលរ៉ូប៊ីណេ"
                  : "Close Stopcock"
                : isKhmer
                ? "ចុចបើកតំណក់"
                : "Tap to Drip"}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

/** Falling NaOH Droplets from Burette Tip into Erlenmeyer Flask */
function FallingDroplets({
  active,
  onImpact,
}: {
  active: boolean;
  onImpact: (time: number) => void;
}) {
  const drop1Ref = useRef<THREE.Mesh>(null);
  const drop2Ref = useRef<THREE.Mesh>(null);
  const y1 = useRef(1.27);
  const y2 = useRef(1.02);

  useFrame((state, delta) => {
    const speed = 1.9;
    const minY = 0.72;
    const startY = 1.27;

    const updateDrop = (mesh: THREE.Mesh | null, yRef: React.MutableRefObject<number>) => {
      if (!mesh) return;
      if (!active && yRef.current >= startY - 0.01) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      yRef.current -= delta * speed;
      if (yRef.current <= minY) {
        onImpact(state.clock.elapsedTime);
        yRef.current = active ? startY : startY;
        if (!active) {
          mesh.visible = false;
        }
      }
      mesh.position.y = yRef.current;
    };

    updateDrop(drop1Ref.current, y1);
    updateDrop(drop2Ref.current, y2);
  });

  return (
    <group>
      <mesh ref={drop1Ref} position={[0, 1.27, 0]} visible={false}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshPhysicalMaterial color="#38bdf8" roughness={0.05} transmission={0.5} />
      </mesh>
      <mesh ref={drop2Ref} position={[0, 1.02, 0]} visible={false}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshPhysicalMaterial color="#38bdf8" roughness={0.05} transmission={0.5} />
      </mesh>
    </group>
  );
}

/** Retort Stand, Magnetic Stirrer Plate, Lab Bench & Digital pH Probe */
function LabHardware({
  currentPH,
  isStirring,
}: {
  currentPH: number;
  isStirring: boolean;
}) {
  return (
    <group>
      {/* Epoxy Resin Laboratory Bench Top */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[7.5, 0.1, 4.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Retort Stand Heavy Base */}
      <mesh position={[-0.65, 0.03, -0.25]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 0.06, 1.2]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.6} />
      </mesh>

      {/* Vertical Chrome Support Rod */}
      <mesh position={[-0.9, 1.85, -0.55]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 3.65, 16]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Burette Clamp Arm */}
      <mesh position={[-0.45, 2.55, -0.27]} rotation={[0, -0.52, 0]} castShadow>
        <boxGeometry args={[1.05, 0.045, 0.045]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Clamp Collar around Burette */}
      <mesh position={[0, 2.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.085, 0.016, 10, 24]} />
        <meshStandardMaterial color="#64748b" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* White Ceramic Magnetic Stirrer Plate */}
      <group position={[0, 0.12, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.22, 1.25]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.1} />
        </mesh>
        {/* Top Ceramic Heating/Stirring Pad */}
        <mesh position={[0, 0.115, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.015, 32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} />
        </mesh>
        {/* Front Control Panel & LED */}
        <mesh position={[0, -0.02, 0.63]}>
          <boxGeometry args={[0.95, 0.11, 0.02]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[-0.3, -0.02, 0.645]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshStandardMaterial
            color={isStirring ? "#10b981" : "#64748b"}
            emissive={isStirring ? "#10b981" : "#000000"}
            emissiveIntensity={isStirring ? 1.5 : 0}
          />
        </mesh>
      </group>

      {/* Benchtop Digital pH Meter & Electrode Probe */}
      <group position={[1.15, 0.14, 0.15]} rotation={[0, -0.35, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.28, 0.52]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.2} />
        </mesh>
        {/* Screen Bezel */}
        <mesh position={[0, 0.04, 0.265]}>
          <planeGeometry args={[0.52, 0.16]} />
          <meshStandardMaterial color="#064e3b" emissive="#065f46" emissiveIntensity={0.45} />
        </mesh>
        <Html position={[0, 0.04, 0.275]} transform occlude distanceFactor={3.5}>
          <div className="px-2 py-0.5 text-center font-mono select-none pointer-events-none">
            <div className="text-[7px] uppercase tracking-wider text-emerald-300">pH Meter</div>
            <div className="text-sm font-black text-emerald-400">{currentPH.toFixed(2)}</div>
          </div>
        </Html>
      </group>

      {/* Glass pH Electrode dipped into Flask Neck */}
      <mesh position={[0.075, 0.92, 0.03]} rotation={[0, 0, -0.14]}>
        <cylinderGeometry args={[0.014, 0.014, 0.82, 12]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.25} metalness={0.3} />
      </mesh>
    </group>
  );
}

/** ErrorBoundary so devices without WebGL gracefully fall back */
class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function Titration3DScene({
  volBase,
  totalSolutionVolMl,
  currentPH,
  indicator,
  indicatorColorRgba,
  isDropping,
  isContinuousDrip,
  isStirring,
  isKhmer = true,
  onToggleContinuousDrip,
  onDispenseDrop,
  fallback2D,
}: Titration3DSceneProps & { fallback2D: ReactNode }) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("bench");
  const lastImpactRef = useRef<number>(-10);

  return (
    <WebGLErrorBoundary fallback={fallback2D}>
      <div className="relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [2.8, 2.35, 4.4], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight
            position={[4, 7, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-3, 3, -2]} intensity={0.7} color="#bae6fd" />
          <Environment preset="studio" />

          <CameraRig preset={cameraPreset} controlsRef={controlsRef} />

          <LabHardware currentPH={currentPH} isStirring={isStirring} />

          <BuretteAssembly
            volBase={volBase}
            isOpen={isContinuousDrip || isDropping}
            isKhmer={isKhmer}
            onToggleStopcock={onToggleContinuousDrip}
          />

          <FallingDroplets
            active={isContinuousDrip || isDropping}
            onImpact={(t) => {
              lastImpactRef.current = t;
            }}
          />

          <ErlenmeyerFlask
            totalSolutionVolMl={totalSolutionVolMl}
            indicatorColorRgba={indicatorColorRgba}
            indicator={indicator}
            isStirring={isStirring}
            dropImpactTime={lastImpactRef.current}
          />

          <ContactShadows position={[0, 0.002, 0]} opacity={0.45} scale={6} blur={2.2} far={3} />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={1.1}
            maxDistance={7.0}
            minPolarAngle={0.25}
            maxPolarAngle={Math.PI / 2 - 0.04}
          />
        </Canvas>

        {/* Top-Left Camera Preset Pills */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {(
            [
              { id: "bench", km: "តុពិសោធន៍", en: "Bench" },
              { id: "meniscus", km: "មើលខ្នាតប៊ុយរ៉ែត", en: "Meniscus" },
              { id: "flask", km: "កែវ Erlenmeyer", en: "Flask" },
            ] as const
          ).map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => setCameraPreset(cam.id)}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold backdrop-blur-md border transition cursor-pointer select-none ${
                cameraPreset === cam.id
                  ? "bg-cyan-500/25 border-cyan-400 text-cyan-200"
                  : "bg-slate-900/75 border-slate-700 text-slate-300 hover:text-white"
              }`}
            >
              {isKhmer ? cam.km : cam.en}
            </button>
          ))}
        </div>

        {/* Bottom-Left Quick 3D Action Bar */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={onToggleContinuousDrip}
              disabled={volBase >= 50}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md border transition cursor-pointer select-none disabled:opacity-40 ${
                isContinuousDrip
                  ? "bg-emerald-500/30 border-emerald-400 text-emerald-200 animate-pulse"
                  : "bg-slate-900/80 border-slate-700 text-cyan-300 hover:border-cyan-400"
              }`}
            >
              {isContinuousDrip
                ? isKhmer
                  ? "⏸ បិទរ៉ូប៊ីណេ"
                  : "⏸ Close Valve"
                : isKhmer
                ? "💧 បើកបន្តក់ជាប់"
                : "💧 Auto Drip"}
            </button>

            <button
              type="button"
              onClick={onDispenseDrop}
              disabled={volBase >= 50}
              className="px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md bg-slate-900/80 border border-slate-700 text-white hover:border-cyan-400 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
            >
              +0.1 mL
            </button>
          </div>

          <span className="px-2.5 py-1 rounded-xl bg-slate-900/75 border border-slate-800 text-[10px] font-mono text-slate-300 backdrop-blur-md">
            {isKhmer ? "អូសដើម្បីបង្វិល • ពង្រីកមើល 3D" : "Drag to orbit • Pinch/scroll to zoom"}
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
