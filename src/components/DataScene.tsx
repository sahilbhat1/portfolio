import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const SIZE = 8;
const GAP = 1.15;

type Bar = { x: number; z: number; base: number; phase: number; delay: number };

function makeBars(): Bar[] {
  const bars: Bar[] = [];
  const offset = ((SIZE - 1) * GAP) / 2;
  for (let ix = 0; ix < SIZE; ix++) {
    for (let iz = 0; iz < SIZE; iz++) {
      const wave = 0.5 + 0.5 * Math.sin(ix * 0.75) * Math.cos(iz * 0.65);
      bars.push({
        x: ix * GAP - offset,
        z: iz * GAP - offset,
        base: 0.6 + wave * 2.6 + ix * 0.22,
        phase: ix * 0.6 + iz * 0.45,
        delay: (ix + iz) * 0.07,
      });
    }
  }
  return bars;
}

function Bars({ animate }: { animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const bars = useMemo(makeBars, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const low = useMemo(() => new THREE.Color("#1fb5a3"), []);
  const high = useMemo(() => new THREE.Color("#f2c811"), []);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = animate ? clock.elapsedTime : 10;
    bars.forEach((b, i) => {
      const intro = Math.min(1, Math.max(0, (t - b.delay) / 1.3));
      const ease = 1 - Math.pow(1 - intro, 3);
      const h = Math.max(0.04, b.base * (0.72 + 0.28 * Math.sin(t * 0.9 + b.phase)) * ease);
      dummy.position.set(b.x, h / 2, b.z);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      color.copy(low).lerp(high, Math.min(1, Math.pow(h / 3.6, 1.6)));
      m.setColorAt(i, color);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bars.length]}>
      <boxGeometry args={[0.72, 1, 0.72]} />
      <meshStandardMaterial roughness={0.35} metalness={0.25} />
    </instancedMesh>
  );
}

function Points({ animate }: { animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = 36;

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = animate ? clock.elapsedTime : 10;
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996 + t * 0.15;
      const r = 5.6 + Math.sin(i * 1.7) * 1.4;
      dummy.position.set(
        Math.cos(a) * r,
        2.4 + Math.sin(t * 0.6 + i) * 0.5 + (i % 6) * 0.45,
        Math.sin(a) * r,
      );
      dummy.scale.setScalar(0.06 + (i % 4) * 0.025);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshBasicMaterial color="#8fe6da" />
    </instancedMesh>
  );
}

function Rig({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = animate ? clock.elapsedTime : 0;
    const target = t * 0.1 + pointer.x * 0.35;
    g.rotation.y += (target - g.rotation.y) * 0.05;
    g.rotation.x += (pointer.y * -0.08 - g.rotation.x) * 0.05;
  });
  return (
    <group ref={group} position={[0, -1.4, 0]}>
      <gridHelper args={[14, 14, "#3b4a6b", "#27324d"]} />
      <Bars animate={animate} />
      <Points animate={animate} />
    </group>
  );
}

export default function DataScene() {
  const animate = useMemo(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [14, 9.5, 14], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 12, 4]} intensity={2.6} />
      <directionalLight position={[-8, 4, -6]} intensity={0.6} color="#7fd8ff" />
      <Rig animate={animate} />
    </Canvas>
  );
}
