"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type WatchTarget = {
  az: number;
  el: number;
  scale: number;
  px: number;
  py: number;
};

const DEG = Math.PI / 180;

function WatchModel({ target }: { target: React.RefObject<WatchTarget> }) {
  const { scene } = useGLTF("/models/watch.glb");
  const group = useRef<THREE.Group>(null);
  const { camera, size } = useThree();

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
        if (material && "envMapIntensity" in material) {
          material.envMapIntensity = 1.15;
        }
      }
    });
    return { model: clone, radius: Math.max(dims.x, dims.y, dims.z) / 2 };
  }, [scene]);

  const isPortrait = size.height >= size.width;

  useEffect(() => {
    const perspective = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const fov = 30;
    const fitH = radius / Math.tan((fov * DEG) / 2);
    const fitW = fitH / aspect;
    const dist = Math.max(fitH, fitW) * (isPortrait ? 1.4 : 1.86);
    perspective.aspect = aspect;
    perspective.fov = fov;
    perspective.near = radius / 100;
    perspective.far = dist * 12;
    perspective.position.set(0, 0, dist);
    perspective.lookAt(0, 0, 0);
    perspective.updateProjectionMatrix();
  }, [camera, radius, size, isPortrait]);

  useEffect(() => {
    if (group.current) {
      group.current.rotation.order = "YXZ";
    }
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    const t = target.current;
    if (!g || !t) return;
    const damp = 4.2;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, t.az + t.px, damp, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, t.el + t.py, damp, delta);
    const nextScale = THREE.MathUtils.damp(g.scale.x, t.scale, damp, delta);
    g.scale.setScalar(nextScale);
    const floatY = Math.sin(state.clock.elapsedTime * 0.55) * radius * 0.12;
    const baseY = 0;
    g.position.y = THREE.MathUtils.damp(g.position.y, baseY + floatY, 3, delta);
  });

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

export default function WatchStage() {
  const target = useRef<WatchTarget>({ az: -24 * DEG, el: 8 * DEG, scale: 1, px: 0, py: 0 });
  const [visible, setVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const [textUnder, setTextUnder] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const triggers: ScrollTrigger[] = [];

    const apply = (el: HTMLElement) => {
      const t = target.current;
      const az = Number(el.dataset.az ?? -24);
      const elv = Number(el.dataset.el ?? 8);
      const scale = Number(el.dataset.scale ?? 1);
      if (reduce) {
        t.az = -20 * DEG;
        t.el = 6 * DEG;
        t.scale = 1;
        return;
      }
      t.az = az * DEG;
      t.el = elv * DEG;
      t.scale = scale;
    };

    const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-watch-stop]"));
    stops.forEach((el) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 78%",
          end: "bottom 22%",
          onToggle: (self) => {
            if (self.isActive) apply(el);
          },
          onEnter: () => apply(el),
          onEnterBack: () => apply(el),
        }),
      );
    });

    const hideEl = document.querySelector<HTMLElement>("[data-watch-hide]");

    if (isDesktop) {
      if (hideEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: hideEl,
            start: "top 92%",
            onEnter: () => setVisible(false),
            onLeaveBack: () => setVisible(true),
          }),
        );
      }
    } else {
      const hero = document.querySelector<HTMLElement>("#hero");
      if (hero) {
        triggers.push(
          ScrollTrigger.create({
            trigger: hero,
            start: "bottom 72%",
            onEnter: () => setCompact(true),
            onLeaveBack: () => setCompact(false),
          }),
        );
      }
      if (hideEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: hideEl,
            start: "top 88%",
            end: "bottom 12%",
            onToggle: (self) => setVisible(!self.isActive),
          }),
        );
      }
    }

    const onPointer = (event: PointerEvent) => {
      const t = target.current;
      t.px = (event.clientX / window.innerWidth - 0.5) * 0.26;
      t.py = (event.clientY / window.innerHeight - 0.5) * 0.18;
    };
    if (!reduce && isDesktop) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(id);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!compact) {
      setTextUnder(false);
      return;
    }
    let raf = 0;
    const check = () => {
      raf = 0;
      const cx = Math.max(1, window.innerWidth - 72);
      const cy = Math.max(1, window.innerHeight - 72);
      const r = 56;
      const nodes = document.querySelectorAll<HTMLElement>(
        "main p, main h1, main h2, main h3, main h4, main li, main a, footer p, footer a, footer h2",
      );
      let text = false;
      for (const el of Array.from(nodes)) {
        if ((el.textContent ?? "").trim().length < 4) continue;
        const b = el.getBoundingClientRect();
        if (b.width === 0 || b.height === 0) continue;
        if (b.bottom > cy - r && b.top < cy + r && b.right > cx - r && b.left < cx + r) {
          text = true;
          break;
        }
      }
      setTextUnder(text);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [compact]);



  return (
    <div
      aria-hidden="true"
      data-text-under={textUnder ? "1" : "0"}
      className={`pointer-events-none z-0 ${
        compact
          ? "fixed bottom-4 right-4 h-28 w-28 overflow-hidden rounded-full border border-brand-soft/30 bg-night/70 shadow-[0_12px_34px_rgba(4,10,22,0.45)] backdrop-blur-md md:bottom-0 md:right-0 md:left-[31%] md:top-0 md:h-auto md:w-auto md:rounded-none md:border-0 md:bg-transparent md:shadow-none md:backdrop-blur-none"
          : "absolute inset-x-0 top-[76svh] h-[40svh] md:fixed md:inset-y-0 md:left-[31%] md:right-0 md:top-0 md:h-auto md:w-auto"
      }`}
      style={{ opacity: visible && ready && !textUnder ? 1 : 0 }}
    >
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,124,224,0.30)_0%,rgba(31,75,170,0.10)_45%,rgba(4,10,22,0)_72%)] blur-2xl ${
          compact ? "h-full w-full" : "h-[70vmin] w-[70vmin]"
        }`}
      />
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 30, position: [0, 0, 0.3] }}
        frameloop={visible ? "always" : "never"}
      >
        <Suspense fallback={null}>
          <WatchModel target={target} />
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
  );
}

useGLTF.preload("/models/watch.glb");
