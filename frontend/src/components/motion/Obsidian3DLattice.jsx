import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Three.js WebGL 3D undulating wireframe field + floating geometric prisms
 * for dark obsidian editorial showcase bands.
 */
export default function Obsidian3DLattice({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    const disposables = [];

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || 1200;
      const height = container.clientHeight || 600;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 3.2, 8.5);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Undulating topographic wireframe mesh
      const planeGeo = new THREE.PlaneGeometry(24, 14, 42, 26);
      planeGeo.rotateX(-Math.PI / 2.35);
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0x3f3d39,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });
      const terrain = new THREE.Mesh(planeGeo, planeMat);
      terrain.position.set(0, -1.5, -1.5);
      scene.add(terrain);
      disposables.push(planeGeo, planeMat);

      const posAttr = planeGeo.attributes.position;
      const baseZ = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i += 1) {
        baseZ[i] = posAttr.getY(i);
      }

      // Floating champagne-brass wireframe prisms
      const prismGroup = new THREE.Group();
      scene.add(prismGroup);

      const brassLineMat = new THREE.LineBasicMaterial({
        color: 0xc8b9a6,
        transparent: true,
        opacity: 0.36,
      });
      disposables.push(brassLineMat);

      const prismSpecs = [
        { radius: 0.9, x: -4.2, y: 1.1, z: -1.8 },
        { radius: 0.65, x: 4.5, y: 0.85, z: -2.2 },
        { radius: 0.5, x: 0.6, y: 1.65, z: -3.4 },
      ];

      const prisms = [];
      prismSpecs.forEach((spec, idx) => {
        const octGeo = new THREE.OctahedronGeometry(spec.radius, 0);
        const edges = new THREE.EdgesGeometry(octGeo);
        const lines = new THREE.LineSegments(edges, brassLineMat);
        lines.position.set(spec.x, spec.y, spec.z);
        prismGroup.add(lines);
        prisms.push({ mesh: lines, baseY: spec.y, phase: idx * 1.9 });
        disposables.push(octGeo, edges);
      });

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 1200;
        const h = container.clientHeight || 600;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const startTime = performance.now();

      const animateLoop = () => {
        frameId = requestAnimationFrame(animateLoop);
        const t = (performance.now() - startTime) * 0.001;

        for (let i = 0; i < posAttr.count; i += 1) {
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          const wave =
            Math.sin(x * 0.45 + t * 0.8) * 0.28 +
            Math.cos(z * 0.55 + t * 0.65) * 0.22;
          posAttr.setY(i, baseZ[i] + wave);
        }
        posAttr.needsUpdate = true;

        prisms.forEach((p, i) => {
          p.mesh.rotation.y = t * (0.28 + i * 0.08);
          p.mesh.rotation.x = t * 0.16;
          p.mesh.position.y = p.baseY + Math.sin(t * 0.9 + p.phase) * 0.22;
        });

        camera.position.x += (mouseX * 0.75 - camera.position.x) * 0.04;
        camera.position.y += (3.2 - mouseY * 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, -0.5);

        renderer.render(scene, camera);
      };

      animateLoop();

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        disposables.forEach((d) => d.dispose?.());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch (err) {
      console.warn('Obsidian3DLattice WebGL initialization skipped:', err);
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    />
  );
}
