"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BrainViewer() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const host = hostRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.set(0, 0.2, 5);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    const material = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.38, metalness: 0.08, transparent: true, opacity: 0.92 });
    const geometry = new THREE.SphereGeometry(1.55, 48, 32);
    geometry.scale(1.12, 0.92, 0.88);
    const brain = new THREE.Mesh(geometry, material);
    group.add(brain);

    for (let i = -3; i <= 3; i++) {
      const curve = new THREE.EllipseCurve(0, i * 0.32, 1.35 - Math.abs(i) * 0.08, 0.48, 0, Math.PI * 2);
      const points = curve.getPoints(48);
      const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, p.y, 1.22 + Math.sin(p.x * 2) * 0.08))), 48, 0.018, 5, false);
      const fold = new THREE.Mesh(tube, new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5 }));
      fold.rotation.x = Math.PI * 0.08;
      group.add(fold);
    }
    scene.add(group);

    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(3, 4, 5);
    scene.add(key);
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x172554, 1.4));

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      group.rotation.y += 0.003;
      group.rotation.x = Math.sin(Date.now() * 0.0005) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className="h-full min-h-[420px] w-full" aria-label="Interactive 3D human brain model" />;
}
