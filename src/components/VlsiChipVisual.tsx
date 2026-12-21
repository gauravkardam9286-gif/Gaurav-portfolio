"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface VlsiChipVisualProps {
  /** Enables subtle continuous scroll-linked rotation when used as a full-page background. */
  scrollSync?: boolean;
}

/**
 * Lightweight 3D VLSI QFP-48 semiconductor microchip visualization (Three.js).
 * Crisp architectural navy/slate geometry tuned for a white engineering canvas:
 *  - Package substrate body + beveled edge lines + Pin-1 marker dot
 *  - Recessed central silicon die with etched functional block layout & micro-grid
 *  - Symmetrical 48-pin leadframe pins along all four sides
 *  - Fine bond wires bridging die pads to package leads
 */
export function VlsiChipVisual({ scrollSync = true }: VlsiChipVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    // Pulled slightly back so all 48 pins & trace stubs stay cleanly unclipped while rotating
    camera.position.set(0, 6.8, 8.8);
    camera.lookAt(0, -0.1, 0);

    // Clean studio lighting tuned for white background
    const ambient = new THREE.AmbientLight(0xffffff, 0.92);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xdbeafe, 1.0);
    keyLight.position.set(5, 10, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.5);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const chip = new THREE.Group();
    chip.rotation.y = Math.PI * 0.22;
    scene.add(chip);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Main IC Package Body (QFP substrate)
    const bodyGeo = new THREE.BoxGeometry(3.5, 0.34, 3.5);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.5,
      metalness: 0.1,
    });
    chip.add(new THREE.Mesh(bodyGeo, bodyMat));
    disposables.push(bodyGeo, bodyMat);

    const bodyEdges = new THREE.EdgesGeometry(bodyGeo);
    const bodyEdgeMat = new THREE.LineBasicMaterial({
      color: 0x0f294a,
      transparent: true,
      opacity: 0.55,
    });
    chip.add(new THREE.LineSegments(bodyEdges, bodyEdgeMat));
    disposables.push(bodyEdges, bodyEdgeMat);

    // 2. Pin-1 orientation recess dot
    const dotGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.02, 24);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.8,
    });
    const dotMesh = new THREE.Mesh(dotGeo, dotMat);
    dotMesh.position.set(-1.32, 0.175, -1.32);
    chip.add(dotMesh);
    disposables.push(dotGeo, dotMat);

    // 3. Recessed Silicon Die Cavity & Die Slab
    const cavityGeo = new THREE.BoxGeometry(1.98, 0.08, 1.98);
    const cavityMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.4,
      metalness: 0.2,
    });
    const cavityMesh = new THREE.Mesh(cavityGeo, cavityMat);
    cavityMesh.position.y = 0.17;
    chip.add(cavityMesh);
    disposables.push(cavityGeo, cavityMat);

    const dieGeo = new THREE.BoxGeometry(1.56, 0.05, 1.56);
    const dieMat = new THREE.MeshStandardMaterial({
      color: 0x0f294a,
      roughness: 0.26,
      metalness: 0.68,
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieMesh.position.y = 0.21;
    chip.add(dieMesh);
    disposables.push(dieGeo, dieMat);

    // 4. Etched VLSI Functional Sub-blocks on silicon die (SRAM / Logic / I/O Bus)
    const blockDefs: Array<[number, number, number, number, number]> = [
      [-0.36, -0.36, 0.68, 0.64, 0x2563eb],
      [0.39, -0.36, 0.56, 0.64, 0x3b82f6],
      [-0.36, 0.36, 0.68, 0.56, 0x1e3a8a],
      [0.39, 0.22, 0.56, 0.28, 0x60a5fa],
      [0.39, 0.52, 0.56, 0.24, 0x93c5fd],
    ];
    const blockEdgeMat = new THREE.LineBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.65,
    });
    disposables.push(blockEdgeMat);

    blockDefs.forEach(([x, z, w, d, color]) => {
      const g = new THREE.PlaneGeometry(w, d);
      const m = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.3,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, 0.242, z);
      chip.add(mesh);

      const e = new THREE.EdgesGeometry(g);
      const l = new THREE.LineSegments(e, blockEdgeMat);
      l.rotation.x = -Math.PI / 2;
      l.position.set(x, 0.244, z);
      chip.add(l);

      disposables.push(g, m, e);
    });

    // Fine internal die micro-grid lines
    const gridPoints: number[] = [];
    const dieHalf = 0.76;
    for (let i = -3; i <= 3; i++) {
      const p = i * 0.22;
      gridPoints.push(-dieHalf, 0.241, p, dieHalf, 0.241, p);
      gridPoints.push(p, 0.241, -dieHalf, p, 0.241, dieHalf);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gridPoints, 3)
    );
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.26,
    });
    chip.add(new THREE.LineSegments(gridGeo, gridMat));
    disposables.push(gridGeo, gridMat);

    // 5. Symmetrical 48-pin Leadframe Pins + Fine Bond Wires
    const pinsPerSide = 12;
    const pinSpacing = 0.24;
    const startOffset = -((pinsPerSide - 1) * pinSpacing) / 2;

    const pinGeo = new THREE.BoxGeometry(0.085, 0.06, 0.62);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.32,
      metalness: 0.78,
    });
    disposables.push(pinGeo, pinMat);

    const wirePositions: number[] = [];

    for (let side = 0; side < 4; side++) {
      const sideGroup = new THREE.Group();
      sideGroup.rotation.y = (side * Math.PI) / 2;

      for (let i = 0; i < pinsPerSide; i++) {
        const offset = startOffset + i * pinSpacing;
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(offset, -0.1, 2.02);
        sideGroup.add(pin);

        if (i % 2 === 0 || i === pinsPerSide - 1) {
          const dieX = offset * 0.44;
          const dieZ = 0.76;
          const padX = offset * 0.62;
          const padZ = 1.18;
          wirePositions.push(
            ...rotateY(dieX, 0.238, dieZ, sideGroup.rotation.y),
            ...rotateY(padX, 0.19, padZ, sideGroup.rotation.y)
          );
        }
      }
      chip.add(sideGroup);
    }

    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(wirePositions, 3)
    );
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.46,
    });
    chip.add(new THREE.LineSegments(wireGeo, wireMat));
    disposables.push(wireGeo, wireMat);

    // Subtle PCB trace frame beneath the chip
    const tracePts: number[] = [];
    for (let i = 0; i < 6; i++) {
      const offset = -1.2 + i * 0.48;
      tracePts.push(offset, -0.2, 2.35, offset, -0.2, 2.95);
      tracePts.push(offset, -0.2, -2.35, offset, -0.2, -2.95);
      tracePts.push(2.35, -0.2, offset, 2.95, -0.2, offset);
      tracePts.push(-2.35, -0.2, offset, -2.95, -0.2, offset);
    }
    const traceGeo = new THREE.BufferGeometry();
    traceGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(tracePts, 3)
    );
    const traceMat = new THREE.LineBasicMaterial({
      color: 0x0f294a,
      transparent: true,
      opacity: 0.2,
    });
    chip.add(new THREE.LineSegments(traceGeo, traceMat));
    disposables.push(traceGeo, traceMat);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const scroll = { value: 0, target: 0 };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      if (!scrollSync) return;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scroll.target = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const nw = container.clientWidth || 420;
      const nh = container.clientHeight || 420;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (scrollSync) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    window.addEventListener("resize", onResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        if (scrollSync) window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      scroll.value += (scroll.target - scroll.value) * 0.05;

      // Smooth continuous rotation across the entire site, subtly accelerating with scroll
      chip.rotation.y =
        Math.PI * 0.22 + t * 0.24 + scroll.value * Math.PI * 1.4 + mouse.x * 0.22;
      chip.rotation.x =
        0.14 + Math.sin(t * 0.4) * 0.08 + mouse.y * 0.1 + scroll.value * 0.18;
      chip.rotation.z = Math.cos(t * 0.28) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      if (scrollSync) window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollSync]);

  return (
    <div
      ref={containerRef}
      aria-label="Rotating 3D VLSI microchip background"
      className="h-full w-full"
    />
  );
}

function rotateY(
  x: number,
  y: number,
  z: number,
  angle: number
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos + z * sin, y, -x * sin + z * cos];
}
