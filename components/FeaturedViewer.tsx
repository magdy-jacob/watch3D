"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { site } from "@/content/site";

const DEG = Math.PI / 180;
const { viewer } = site.featured;

type Hotspot = (typeof viewer.hotspots)[number];

const NORMALS: Record<string, [number, number, number]> = {
  dial: [0, 0, 1],
  hands: [0, 0, 1],
  bracelet: [0, 0, 1],
  crown: [1, 0, 0],
};

function Hotspot({
  h,
  i,
  active,
  onPick,
}: {
  h: Hotspot;
  i: number;
  active: string | null;
  onPick: (id: string) => void;
}) {
  const anchor = useRef<THREE.Group>(null);
  const dom = useRef<HTMLDivElement>(null);
  const pos = useRef(new THREE.Vector3());
  const quat = useRef(new THREE.Quaternion());
  const normal = useRef(new THREE.Vector3());
  const toCam = useRef(new THREE.Vector3());

  useFrame(({ camera }) => {
    if (!anchor.current || !dom.current) return;
    anchor.current.getWorldPosition(pos.current);
    anchor.current.getWorldQuaternion(quat.current);
    const base = NORMALS[h.id] ?? [0, 0, 1];
    normal.current.set(base[0], base[1], base[2]).applyQuaternion(quat.current).normalize();
    toCam.current.copy(camera.position).sub(pos.current).normalize();
    const facing = normal.current.dot(toCam.current);
    const show = facing > 0.16;
    dom.current.style.opacity = show ? "1" : "0";
    dom.current.style.pointerEvents = show ? "auto" : "none";
  });

  return (
    <Html center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
      <div ref={dom} className="transition-opacity duration-200">
        <button
          type="button"
          onClick={() => onPick(h.id)}
          aria-label={`${h.label}: ${h.body}`}
          className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-medium tracking-[0.04em] backdrop-blur-sm transition-all duration-300 ${
            active === h.id
              ? "border-brand bg-brand text-white shadow-[0_0_0_6px_rgba(31,75,170,0.22)]"
              : "border-white/70 bg-night/70 text-white/90 hover:border-brand-soft hover:bg-brand/80"
          }`}
        >
          {i + 1}
        </button>
      </div>
    </Html>
  );
}

function Piece({
  az,
  el,
  active,
  onPick,
  reduce,
}: {
  az: React.RefObject<number>;
  el: React.RefObject<number>;
  active: string | null;
  onPick: (id: string) => void;
  reduce: boolean;
}) {
  const { scene } = useGLTF("/models/watch.glb");
  const { camera, size } = useThree();
  const group = useRef<THREE.Group>(null);
  const touched = useRef(false);

  const { model, radius } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const center = box.getCenter(new THREE.Vector3());
    const dims = box.getSize(new THREE.Vector3());
    clone.position.sub(center);
    clone.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh) {
        const material = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (material && "envMapIntensity" in material) material.envMapIntensity = 1.15;
      }
    });
    return { model: clone, radius: Math.max(dims.x, dims.y, dims.z) / 2 };
  }, [scene]);

  useEffect(() => {
    const perspective = camera as THREE.PerspectiveCamera;
    const aspect = Math.max(0.35, size.width / Math.max(1, size.height));
    const fov = 30;
    const fitH = radius / Math.tan((fov * DEG) / 2);
    const fitW = fitH / aspect;
    const dist = Math.max(fitH, fitW) * 1.24;
    perspective.aspect = aspect;
    perspective.fov = fov;
    perspective.near = radius / 100;
    perspective.far = dist * 12;
    perspective.position.set(0, 0, dist);
    perspective.lookAt(0, 0, 0);
    perspective.updateProjectionMatrix();
  }, [camera, radius, size]);

  useFrame((state, dt) => {
    if (!group.current) return;
    const k = Math.min(1, dt * 7);
    if (!touched.current && !reduce) {
      az.current = -0.32 + Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
    }
    group.current.rotation.y += (az.current - group.current.rotation.y) * k;
    group.current.rotation.x += (el.current - group.current.rotation.x) * k;
  });

  useEffect(() => {
    const mark = () => {
      touched.current = true;
    };
    window.addEventListener("pointerdown", mark, { passive: true });
    return () => window.removeEventListener("pointerdown", mark);
  }, []);

  return (
    <group ref={group}>
      <primitive object={model} />
      {viewer.hotspots.map((h: Hotspot, i) => (
        <group key={h.id} position={[h.pos[0] * radius, h.pos[1] * radius, h.pos[2] * radius]}>
          <Hotspot h={h} i={i} active={active} onPick={onPick} />
        </group>
      ))}
    </group>
  );
}

export default function FeaturedViewer() {
  const wrap = useRef<HTMLDivElement>(null);
  const az = useRef(-0.32);
  const el = useRef(0.06);
  const drag = useRef({ on: false, x: 0, y: 0 });
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const node = wrap.current;
    if (!node) return;
    const io = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? false), {
      rootMargin: "160px",
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const pick = (id: string) => setActive((prev) => (prev === id ? null : id));
  const current = viewer.hotspots.find((h) => h.id === active) ?? null;

  return (
    <div className="mx-auto mt-4 w-full max-w-[720px]">
      <div
        ref={wrap}
        onPointerDown={(e) => {
          drag.current = { on: true, x: e.clientX, y: e.clientY };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current.on) return;
          const dx = e.clientX - drag.current.x;
          const dy = e.clientY - drag.current.y;
          drag.current.x = e.clientX;
          drag.current.y = e.clientY;
          az.current = Math.max(-2.6, Math.min(2.6, az.current + dx * 0.0075));
          el.current = Math.max(-0.32, Math.min(0.32, el.current - dy * 0.004));
        }}
        onPointerUp={() => {
          drag.current.on = false;
        }}
        onPointerLeave={() => {
          drag.current.on = false;
        }}
        className="relative h-[62svh] max-h-[560px] min-h-[340px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,75,170,0.16)_0%,rgba(31,75,170,0)_70%)] blur-2xl" />
        <Canvas
          className="!absolute inset-0"
          dpr={[1, 1.7]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ fov: 30, position: [0, 0, 0.3] }}
          frameloop={inView ? "always" : "never"}
        >
          <Suspense fallback={null}>
            <Piece az={az} el={el} active={active} onPick={pick} reduce={reduce} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[2, 3, 3]} intensity={2.1} color="#ffffff" />
            <directionalLight position={[-3, 1.4, -2]} intensity={1.5} color="#9dbcff" />
            <Environment resolution={256} frames={1}>
              <Lightformer form="rect" intensity={4.5} color="#dce7ff" scale={[9, 9, 1]} position={[0, 3, -3]} />
              <Lightformer
                form="rect"
                intensity={3}
                color="#1f4baa"
                scale={[7, 4, 1]}
                position={[-4, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#ffffff"
                scale={[7, 4, 1]}
                position={[4, -0.5, 1.5]}
                rotation={[0, -Math.PI / 2, 0]}
              />
              <Lightformer
                form="circle"
                intensity={1.8}
                color="#9dbcff"
                scale={4}
                position={[0, -3.5, 0.5]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </Environment>
          </Suspense>
        </Canvas>
      </div>

      <div className="mx-auto mt-2 min-h-[86px] max-w-xl text-center">
        <p className="text-[9.5px] uppercase tracking-[0.3em] text-ink/35">
          {current ? current.label : "Interactive"}
        </p>
        <p className="mt-3 text-[13.5px] leading-[1.75] text-ink/65">{current ? current.body : viewer.hint}</p>
      </div>
    </div>
  );
}
