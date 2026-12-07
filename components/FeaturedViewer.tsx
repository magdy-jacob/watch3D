"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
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

function Piece({
  az,
  el,
  dotRefs,
}: {
  az: React.RefObject<number>;
  el: React.RefObject<number>;
  dotRefs: React.RefObject<Array<HTMLButtonElement | null>>;
}) {
  const { scene } = useGLTF("/models/watch.glb");
  const { camera, size } = useThree();
  const group = useRef<THREE.Group>(null);
  const tmp = useRef(new THREE.Vector3());
  const quat = useRef(new THREE.Quaternion());
  const normal = useRef(new THREE.Vector3());
  const toCam = useRef(new THREE.Vector3());
  const ndc = useRef(new THREE.Vector3());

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

  useFrame((_state, dt) => {
    const g = group.current;
    if (!g) return;
    const k = Math.min(1, dt * 7);
    g.rotation.y += (az.current - g.rotation.y) * k;
    g.rotation.x += (el.current - g.rotation.x) * k;
    g.updateMatrixWorld();

    g.getWorldQuaternion(quat.current);
    const w = size.width;
    const h = size.height;
    viewer.hotspots.forEach((hs: Hotspot, i: number) => {
      const node = dotRefs.current?.[i];
      if (!node) return;
      tmp.current.set(hs.pos[0] * radius, hs.pos[1] * radius, hs.pos[2] * radius).applyMatrix4(g.matrixWorld);
      const base = NORMALS[hs.id] ?? [0, 0, 1];
      normal.current.set(base[0], base[1], base[2]).applyQuaternion(quat.current).normalize();
      toCam.current.copy(camera.position).sub(tmp.current).normalize();
      const show = normal.current.dot(toCam.current) > 0.16;
      ndc.current.copy(tmp.current).project(camera as THREE.PerspectiveCamera);
      const x = (ndc.current.x * 0.5 + 0.5) * w;
      const y = (-ndc.current.y * 0.5 + 0.5) * h;
      node.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0)`;
      node.style.opacity = show ? "1" : "0";
      node.style.pointerEvents = show ? "auto" : "none";
    });
  });

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

export default function FeaturedViewer() {
  const wrap = useRef<HTMLDivElement>(null);
  const az = useRef(-0.32);
  const el = useRef(0.06);
  const drag = useRef({ on: false, moved: false, x: 0, y: 0 });
  const dotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;
    const io = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? false), {
      rootMargin: "160px",
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const lastPick = useRef(0);
  const pick = (id: string) => {
    const now = Date.now();
    if (now - lastPick.current < 350) return;
    lastPick.current = now;
    setActive((prev) => (prev === id ? null : id));
  };
  const current = viewer.hotspots.find((h) => h.id === active) ?? null;

  return (
    <div className="mx-auto mt-4 w-full max-w-[720px]">
      <div
        ref={wrap}
        onPointerDown={(e) => {
          drag.current = { on: true, moved: false, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!drag.current.on) return;
          const dx = e.clientX - drag.current.x;
          const dy = e.clientY - drag.current.y;
          if (!drag.current.moved) {
            if (Math.abs(dx) + Math.abs(dy) < 6) return;
            drag.current.moved = true;
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          }
          drag.current.x = e.clientX;
          drag.current.y = e.clientY;
          az.current = Math.max(-2.6, Math.min(2.6, az.current + dx * 0.0075));
          el.current = Math.max(-0.32, Math.min(0.32, el.current - dy * 0.004));
        }}
        onPointerUp={() => {
          drag.current.on = false;
          drag.current.moved = false;
        }}
        onPointerLeave={() => {
          drag.current.on = false;
          drag.current.moved = false;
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
            <Piece az={az} el={el} dotRefs={dotRefs} />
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

        <div className="pointer-events-none absolute inset-0 z-20">
          {viewer.hotspots.map((h: Hotspot, i: number) => (
            <button
              key={h.id}
              ref={(node) => {
                dotRefs.current[i] = node;
              }}
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => {
                e.stopPropagation();
                if (e.pointerType === "touch") pick(h.id);
              }}
              onClick={(e) => {
                e.stopPropagation();
                pick(h.id);
              }}
              aria-label={`${h.label}: ${h.body}`}
              style={{ opacity: 0, pointerEvents: "none", left: 0, top: 0 }}
              className={`absolute flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-medium tracking-[0.04em] shadow-[0_2px_10px_rgba(4,10,22,0.25)] ${
                active === h.id
                  ? "border-brand bg-brand text-white"
                  : "border-white/80 bg-night/80 text-white/90"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-2 bottom-2 z-30 rounded-sm border border-ink/10 bg-paper/90 px-4 py-3 shadow-[0_10px_30px_rgba(10,23,46,0.10)] md:inset-x-6 md:bottom-4 md:px-5">
          <p className="text-[9.5px] uppercase tracking-[0.3em] text-brand/70">
            {current ? current.label : "Tap a numbered point"}
          </p>
          <p className="mt-2 text-[12.5px] leading-[1.7] text-ink/70 md:text-[13.5px]">
            {current ? current.body : viewer.hint}
          </p>
        </div>
      </div>
    </div>
  );
}
