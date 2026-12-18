// ==============================================================================
// @sciencekh/lab-render — Realistic 3D Acid-Base Titration Bench
// Drop-in 3D WebGL scene for TitrationBenchSceneProps:
// - Interactive 3D PTFE Stopcock (tap to drip / close)
// - Interactive 3D Erlenmeyer Flask (click or drag to swirl & settle pH!)
// - Real-time burette meniscus, falling droplets, unmixed plume when mixGapMl > 0
// - Camera presets: Bench, Meniscus, Flask
// ==============================================================================

import { useRef, useMemo, useState, useEffect, Component, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Html } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { LabLocale } from "@lab-core/types";
import { formatLabNumber } from "@lab-core/i18n";

export type TitrationCameraPreset = "bench" | "meniscus" | "flask";

export interface Titration3DBenchProps {
  volumeAddedMl: number;
  solutionColor: string;
  incomingColor?: string;
  mixGapMl?: number;
  swirl?: number;
  locale: LabLocale;
  khmerNumerals?: boolean;
  onValveTap?: (deltaMl: number) => void;
  onDispense?: (deltaMl: number) => void;
  onSwirl?: (intensity: number) => void;
  disabled?: boolean;
  fallback2D: ReactNode;
}

function parseCssColor(css: string): { color: THREE.Color; opacity: number } {
  const rgbaMatch = css.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i);
  if (rgbaMatch) {
    return {
      color: new THREE.Color(
        Number(rgbaMatch[1]) / 255,
        Number(rgbaMatch[2]) / 255,
        Number(rgbaMatch[3]) / 255
      ),
      opacity: rgbaMatch[4] !== undefined ? Math.max(0.35, Number(rgbaMatch[4])) : 0.75,
    };
  }
  try {
    return { color: new THREE.Color(css || "#e2e8f0"), opacity: 0.65 };
  } catch {
    return { color: new THREE.Color("#e2e8f0"), opacity: 0.5 };
  }
}

function CameraRig({
  preset,
  controlsRef,
}: {
  preset: TitrationCameraPreset;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(2.6, 2.25, 4.2));
  const targetLook = useRef(new THREE.Vector3(0, 1.4, 0));
  const isAnimating = useRef(false);

  useEffect(() => {
    if (preset === "bench") {
      targetPos.current.set(2.6, 2.25, 4.2);
      targetLook.current.set(0, 1.4, 0);
    } else if (preset === "meniscus") {
      targetPos.current.set(0.6, 2.55, 1.3);
      targetLook.current.set(0, 2.45, 0);
    } else if (preset === "flask") {
      targetPos.current.set(1.1, 1.05, 1.6);
      targetLook.current.set(0, 0.62, 0);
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

function ErlenmeyerFlask3D({
  volumeAddedMl,
  solutionColor,
  incomingColor,
  mixGapMl,
  swirl,
  isKhmer,
  onSwirlClick,
}: {
  volumeAddedMl: number;
  solutionColor: string;
  incomingColor?: string;
  mixGapMl: number;
  swirl: number;
  isKhmer: boolean;
  onSwirlClick: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const liquidMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const liquidMeshRef = useRef<THREE.Mesh>(null);
  const unmixedPlumeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) document.body.style.cursor = "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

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

  const totalMl = 25 + volumeAddedMl;
  const fillFraction = THREE.MathUtils.clamp((totalMl - 10) / 70, 0.2, 0.72);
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

  const parsedMain = useMemo(() => parseCssColor(solutionColor), [solutionColor]);
  const parsedIncoming = useMemo(
    () => parseCssColor(incomingColor || "#ec4899"),
    [incomingColor]
  );

  useFrame((state, delta) => {
    if (liquidMatRef.current) {
      liquidMatRef.current.color.lerp(parsedMain.color, 1 - Math.exp(-delta * 6));
      liquidMatRef.current.opacity = THREE.MathUtils.lerp(
        liquidMatRef.current.opacity,
        parsedMain.opacity,
        1 - Math.exp(-delta * 6)
      );
    }

    // Swirl animation on flask & liquid when user swirls
    const activeSwirl = Math.max(swirl, 0);
    if (groupRef.current && activeSwirl > 0.02) {
      const t = state.clock.elapsedTime * 14;
      groupRef.current.position.x = Math.sin(t) * 0.03 * activeSwirl;
      groupRef.current.rotation.z = Math.cos(t) * 0.04 * activeSwirl;
    } else if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, delta * 8);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, delta * 8);
    }

    if (liquidMeshRef.current) {
      if (activeSwirl > 0.02) {
        const t = state.clock.elapsedTime * 14;
        liquidMeshRef.current.rotation.z = Math.sin(t) * 0.06 * activeSwirl;
        liquidMeshRef.current.rotation.x = Math.cos(t) * 0.06 * activeSwirl;
      } else {
        liquidMeshRef.current.rotation.z = THREE.MathUtils.lerp(liquidMeshRef.current.rotation.z, 0, delta * 6);
        liquidMeshRef.current.rotation.x = THREE.MathUtils.lerp(liquidMeshRef.current.rotation.x, 0, delta * 6);
      }
    }

    // Show unmixed incoming indicator plume when mixGapMl > 0.04
    if (unmixedPlumeRef.current) {
      const showPlume = mixGapMl > 0.04;
      unmixedPlumeRef.current.visible = showPlume;
      if (showPlume) {
        const s = Math.min(1.6, 0.7 + mixGapMl * 0.45);
        unmixedPlumeRef.current.scale.set(s, 0.55, s);
        const mat = unmixedPlumeRef.current.material as THREE.MeshBasicMaterial;
        mat.color.copy(parsedIncoming.color);
        mat.opacity = Math.min(0.8, 0.35 + mixGapMl * 0.25);
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.14, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSwirlClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Internal Solution */}
      <mesh ref={liquidMeshRef} geometry={liquidGeo}>
        <meshPhysicalMaterial
          ref={liquidMatRef}
          color={parsedMain.color}
          transparent
          opacity={parsedMain.opacity}
          roughness={0.12}
          ior={1.33}
          transmission={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Unmixed Titrant Plume at Surface */}
      <mesh ref={unmixedPlumeRef} position={[0, liquidHeight - 0.02, 0]} visible={false}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={parsedIncoming.color} transparent opacity={0.6} depthWrite={false} />
      </mesh>

      {/* Borosilicate Glass Flask */}
      <mesh geometry={flaskGeo} castShadow>
        <meshPhysicalMaterial
          color="#e0f2fe"
          transparent
          opacity={0.34}
          roughness={0.06}
          ior={1.48}
          reflectivity={0.9}
          transmission={0.78}
          thickness={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {hovered && (
        <Html position={[0.45, 0.65, 0]} center distanceFactor={6}>
          <div className="px-2 py-1 rounded-lg bg-slate-900/90 border border-emerald-400/50 text-[10px] font-bold text-emerald-200 whitespace-nowrap pointer-events-none shadow-lg">
            {isKhmer ? "ចុចដើម្បីក្រឡុកហ្លាស់" : "Click to Swirl Flask"}
          </div>
        </Html>
      )}
    </group>
  );
}

function Burette3D({
  volumeAddedMl,
  isOpen,
  isKhmer,
  onToggleStopcock,
}: {
  volumeAddedMl: number;
  isOpen: boolean;
  isKhmer: boolean;
  onToggleStopcock: () => void;
}) {
  const valveRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) document.body.style.cursor = "pointer";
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

  const maxColHeight = 1.65;
  const remainingFraction = THREE.MathUtils.clamp((50 - volumeAddedMl) / 50, 0.02, 1);
  const colHeight = maxColHeight * remainingFraction;
  const buretteBaseY = 1.52;

  return (
    <group>
      {/* Glass Burette Tube */}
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

      {/* Graduations */}
      {[0, 10, 20, 30, 40, 50].map((ml) => {
        const y = buretteBaseY + ((50 - ml) / 50) * maxColHeight;
        return (
          <mesh key={ml} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.067, 0.003, 6, 32]} />
            <meshBasicMaterial color={ml === 25 ? "#10b981" : "#cbd5e1"} transparent opacity={0.75} />
          </mesh>
        );
      })}

      {/* NaOH Column */}
      <mesh position={[0, buretteBaseY + colHeight / 2, 0]}>
        <cylinderGeometry args={[0.056, 0.056, colHeight, 24]} />
        <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.62} roughness={0.1} ior={1.33} />
      </mesh>

      {/* Concave Meniscus */}
      <mesh position={[0, buretteBaseY + colHeight, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.048, 0.007, 10, 24]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.95} />
      </mesh>

      {/* Tapered Tip */}
      <mesh position={[0, 1.31, 0]}>
        <cylinderGeometry args={[0.055, 0.015, 0.24, 24]} />
        <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.4} roughness={0.08} ior={1.48} />
      </mesh>

      {/* Interactive Stopcock */}
      <group
        position={[0, 1.42, 0]}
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
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.16, 20]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.3} />
        </mesh>
        <group ref={valveRef} position={[0.1, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.03, 0.18, 0.04]} />
            <meshStandardMaterial
              color={isOpen ? "#10b981" : hovered ? "#38bdf8" : "#0F766E"}
              emissive={isOpen ? "#059669" : hovered ? "#0284c7" : "#000000"}
              emissiveIntensity={isOpen || hovered ? 0.45 : 0}
              roughness={0.25}
            />
          </mesh>
        </group>

        {hovered && (
          <Html position={[0.28, 0.08, 0]} center distanceFactor={6}>
            <div className="px-2 py-1 rounded-lg bg-slate-900/90 border border-cyan-400/50 text-[10px] font-bold text-cyan-200 whitespace-nowrap pointer-events-none shadow-lg">
              {isOpen
                ? isKhmer
                  ? "បិទរ៉ូប៊ីណេ"
                  : "Close Stopcock"
                : isKhmer
                ? "បើកបន្តក់"
                : "Open Stopcock"}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

function FallingDroplets3D({ active }: { active: boolean }) {
  const drop1Ref = useRef<THREE.Mesh>(null);
  const drop2Ref = useRef<THREE.Mesh>(null);
  const y1 = useRef(1.17);
  const y2 = useRef(0.92);

  useFrame((_, delta) => {
    const speed = 1.9;
    const minY = 0.62;
    const startY = 1.17;

    const updateDrop = (mesh: THREE.Mesh | null, yRef: React.MutableRefObject<number>) => {
      if (!mesh) return;
      if (!active && yRef.current >= startY - 0.01) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      yRef.current -= delta * speed;
      if (yRef.current <= minY) {
        yRef.current = startY;
        if (!active) mesh.visible = false;
      }
      mesh.position.y = yRef.current;
    };

    updateDrop(drop1Ref.current, y1);
    updateDrop(drop2Ref.current, y2);
  });

  return (
    <group>
      <mesh ref={drop1Ref} position={[0, 1.17, 0]} visible={false}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshPhysicalMaterial color="#38bdf8" roughness={0.05} transmission={0.5} />
      </mesh>
      <mesh ref={drop2Ref} position={[0, 0.92, 0]} visible={false}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshPhysicalMaterial color="#38bdf8" roughness={0.05} transmission={0.5} />
      </mesh>
    </group>
  );
}

function LabBenchHardware() {
  return (
    <group>
      {/* Lab Bench */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[7.5, 0.1, 4.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.15} />
      </mesh>
      {/* White Porcelain Base Tile under Flask (classic titration contrast tile) */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 0.12, 1.15]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.25} />
      </mesh>
      {/* Retort Stand Base */}
      <mesh position={[-0.65, 0.03, -0.25]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 0.06, 1.2]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.6} />
      </mesh>
      {/* Support Rod */}
      <mesh position={[-0.9, 1.8, -0.55]} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 3.6, 16]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.2} metalness={0.85} />
      </mesh>
      {/* Clamp Arm */}
      <mesh position={[-0.45, 2.45, -0.27]} rotation={[0, -0.52, 0]} castShadow>
        <boxGeometry args={[1.05, 0.045, 0.045]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Clamp Collar */}
      <mesh position={[0, 2.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.085, 0.016, 10, 24]} />
        <meshStandardMaterial color="#64748b" roughness={0.35} metalness={0.7} />
      </mesh>
      {/* Glass pH Electrode dipped into Flask */}
      <mesh position={[0.075, 0.84, 0.03]} rotation={[0, 0, -0.14]}>
        <cylinderGeometry args={[0.014, 0.014, 0.82, 12]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.25} metalness={0.3} />
      </mesh>
    </group>
  );
}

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

export function Titration3DBench({
  volumeAddedMl,
  solutionColor,
  incomingColor,
  mixGapMl = 0,
  swirl = 0,
  locale,
  khmerNumerals = false,
  onValveTap,
  onDispense,
  onSwirl,
  disabled = false,
  fallback2D,
}: Titration3DBenchProps) {
  const isKhmer = locale === "km";
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [cameraPreset, setCameraPreset] = useState<TitrationCameraPreset>("bench");
  const [isDripping, setIsDripping] = useState(false);

  const dispenseFn = onDispense ?? onValveTap;

  useEffect(() => {
    if (disabled && isDripping) {
      setIsDripping(false);
    }
  }, [disabled, isDripping]);

  useEffect(() => {
    if (!isDripping || disabled || !dispenseFn) return;
    const timer = window.setInterval(() => {
      dispenseFn(0.18);
    }, 180);
    return () => window.clearInterval(timer);
  }, [isDripping, disabled, dispenseFn]);

  return (
    <WebGLErrorBoundary fallback={fallback2D}>
      <div className="relative w-full h-[380px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [2.6, 2.25, 4.2], fov: 38 }}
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

          <LabBenchHardware />

          <Burette3D
            volumeAddedMl={volumeAddedMl}
            isOpen={isDripping}
            isKhmer={isKhmer}
            onToggleStopcock={() => {
              if (disabled) return;
              setIsDripping((d) => !d);
            }}
          />

          <FallingDroplets3D active={isDripping && !disabled} />

          <ErlenmeyerFlask3D
            volumeAddedMl={volumeAddedMl}
            solutionColor={solutionColor}
            incomingColor={incomingColor}
            mixGapMl={mixGapMl}
            swirl={swirl}
            isKhmer={isKhmer}
            onSwirlClick={() => onSwirl?.(1.0)}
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

        {/* Top-Left Camera Presets + Burette Readout */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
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
          <span className="px-2.5 py-1 rounded-xl bg-slate-900/80 border border-slate-700 text-[11px] font-mono font-bold text-cyan-300 backdrop-blur-md">
            {formatLabNumber(volumeAddedMl, { decimals: 1, khmerNumerals })} mL
          </span>
        </div>

        {/* Bottom Interactive Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setIsDripping((d) => !d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md border transition cursor-pointer select-none disabled:opacity-40 ${
                isDripping
                  ? "bg-emerald-500/30 border-emerald-400 text-emerald-200 animate-pulse"
                  : "bg-slate-900/85 border-slate-700 text-cyan-300 hover:border-cyan-400"
              }`}
            >
              {isDripping
                ? isKhmer
                  ? "⏸ បិទរ៉ូប៊ីណេ"
                  : "⏸ Close Valve"
                : isKhmer
                ? "💧 បើកបន្តក់"
                : "💧 Drip NaOH"}
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={() => dispenseFn?.(0.1)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md bg-slate-900/85 border border-slate-700 text-white hover:border-cyan-400 transition cursor-pointer select-none active:scale-95 disabled:opacity-40"
            >
              +0.1 mL
            </button>

            <button
              type="button"
              onClick={() => onSwirl?.(1.0)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md border transition cursor-pointer select-none active:scale-95 ${
                mixGapMl > 0.04
                  ? "bg-amber-500/25 border-amber-400 text-amber-200 animate-pulse"
                  : "bg-slate-900/85 border-slate-700 text-emerald-300 hover:border-emerald-400"
              }`}
            >
              {isKhmer ? "🌀 ក្រឡុកហ្លាស់" : "🌀 Swirl Flask"}
            </button>
          </div>

          <span className="px-2.5 py-1 rounded-xl bg-slate-900/75 border border-slate-800 text-[10px] font-mono text-slate-300 backdrop-blur-md">
            {isKhmer ? "អូសដើម្បីបង្វិល 3D" : "Drag to orbit 3D"}
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
