"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { softwareView } from "./softwareView";

function release(model: THREE.Group) {
  model.traverse(node => {
    if (!(node instanceof THREE.Mesh)) return;
    node.geometry.dispose();
    node.material.map?.image?.close?.();
    node.material.map?.dispose();
    node.material.dispose();
  });
}

export default function ExplorerViewer({ color, playing }: { color: string; playing: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const settings = useRef({ color, playing });
  useEffect(() => { settings.current = { color, playing }; }, [color, playing]);

  useEffect(() => {
    const root = host.current!;
    let disposed = false;
    let clean: (() => void) | undefined;
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 size-full drop-shadow-[0_20px_15px_#10050a66]";
    function mount(model: THREE.Group) {
      const back = model.getObjectByName("Blue_back") as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
      const scene = new THREE.Scene();
      scene.add(model, new THREE.HemisphereLight(0xfffaff, 0xffdfca, 1.85));
      const key = new THREE.DirectionalLight(0xffffff, 1.7);
      key.position.set(-3, 4, 6);
      const rim = new THREE.DirectionalLight(0xffe1b8, 1.6);
      rim.position.set(4, 2, -4);
      scene.add(key, rim);
      const camera = new THREE.OrthographicCamera(-4, 4, 4, -4, .1, 50);
      camera.position.z = 12;
      let gpu: THREE.WebGLRenderer | undefined;
      try {
        const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
        if (context) gpu = new THREE.WebGLRenderer({ canvas, context, alpha: true });
      } catch { /* The software renderer uses its own canvas. */ }
      const surface = gpu ? canvas : canvas.cloneNode() as HTMLCanvasElement;
      const draw = gpu ? () => gpu.render(scene, camera) : softwareView(surface, model);
      surface.dataset.renderer = gpu ? "webgl" : "software";
      let yaw = -.27, pitch = .09, previous = 0, resume = performance.now() + 2200;
      let pointer: { id: number; x: number; y: number } | null = null;
      let dirty = true, visible = false, frame = 0, currentColor = "";
      function resize() {
        const { clientWidth: w, clientHeight: h } = root;
        if (!w || !h) return;
        const ratio = Math.min(devicePixelRatio, gpu ? 2 : 1.5, (gpu ? 1400 : 620) / h);
        const width = Math.round(w * ratio), height = Math.round(h * ratio);
        if (gpu) gpu.setSize(width, height, false);
        else { surface.width = width; surface.height = height; }
        const unit = Math.min(width / 3.9, height / 7.35);
        camera.right = width / (2 * unit); camera.left = -camera.right;
        camera.top = height / (2 * unit); camera.bottom = -camera.top;
        camera.updateProjectionMatrix();
        dirty = true;
      }
      function render(now: number) {
        frame = requestAnimationFrame(render);
        if (now - previous < (gpu ? 16 : 32)) return;
        const elapsed = Math.min(now - previous, 70);
        previous = now;
        if (currentColor !== settings.current.color) {
          currentColor = settings.current.color;
          if (back) back.material.color.set(currentColor);
          dirty = true;
        }
        if (!pointer && settings.current.playing && now > resume) {
          yaw += elapsed * .00042;
          pitch += (.12 - pitch) * Math.min(1, elapsed * .003);
          dirty = true;
        }
        if (!dirty) return;
        model.rotation.set(pitch, yaw, -.065, "XYZ");
        draw();
        if (!root.dataset.ready) root.dataset.ready = "true";
        dirty = false;
      }
      const size = new ResizeObserver(resize);
      const observer = new IntersectionObserver(([entry]) => {
        if (visible === entry.isIntersecting) return;
        visible = entry.isIntersecting;
        if (visible) frame = requestAnimationFrame(render);
        else cancelAnimationFrame(frame);
      });
      const events = new AbortController();
      const opts = { signal: events.signal };
      surface.addEventListener("pointerdown", e => {
        if (!e.isPrimary || e.button !== 0) return;
        surface.setPointerCapture(e.pointerId);
        pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
      }, opts);
      surface.addEventListener("pointermove", e => {
        if (pointer?.id !== e.pointerId) return;
        yaw += (e.clientX - pointer.x) * .016;
        pitch += (e.clientY - pointer.y) * .016;
        pointer.x = e.clientX; pointer.y = e.clientY;
        dirty = true;
      }, opts);
      surface.addEventListener("lostpointercapture", () => {
        pointer = null; resume = performance.now() + 2600;
      }, opts);
      root.addEventListener("keydown", e => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
        e.preventDefault();
        yaw += e.key === "ArrowLeft" ? -.25 : e.key === "ArrowRight" ? .25 : 0;
        pitch += e.key === "ArrowUp" ? -.25 : e.key === "ArrowDown" ? .25 : 0;
        dirty = true; resume = performance.now() + 2600;
      }, opts);
      root.appendChild(surface);
      resize();
      size.observe(root);
      observer.observe(root);
      return () => {
        events.abort(); cancelAnimationFrame(frame);
        size.disconnect(); observer.disconnect();
        delete root.dataset.ready; surface.remove(); release(model); gpu?.dispose();
      };
    }
    new GLTFLoader().load("/explorer-case.glb", ({ scene }) => {
      if (disposed) release(scene);
      else clean = mount(scene);
    }, undefined, () => {
      if (!disposed) root.setAttribute("aria-label", "Explorer pencil case, front view");
    });
    return () => { disposed = true; clean?.(); };
  }, []);

  return (
    <div className="absolute inset-x-0 top-12 bottom-24 flex justify-center">
      <div aria-hidden className="absolute inset-x-[25%] bottom-0 h-[5%] rounded-[50%] bg-black/45 blur-xl" />
      <div ref={host} role="img" tabIndex={0}
        aria-label="Explorer pencil case. Drag or use the arrow keys to rotate in any direction."
        className="relative bg-[url(/explorer-preview.webp)] bg-contain bg-center bg-no-repeat data-[ready=true]:bg-none h-full w-[76%] max-w-[520px] touch-none cursor-grab rounded-3xl focus-visible:outline focus-visible:outline-[#c49a75] active:cursor-grabbing" />
    </div>
  );
}

