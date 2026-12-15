"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

export default function ModelViewer({ url }: { url: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2;
    controls.maxDistance = 20;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x18232b, 2.5));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x83d98b, 2);
    rimLight.position.set(-6, 2, -5);
    scene.add(rimLight);

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    let model: THREE.Mesh | null = null;
    const loader = new STLLoader();
    loader.load(
      url,
      (geometry) => {
        geometry.computeVertexNormals();
        geometry.center();
        geometry.computeBoundingBox();

        const box = geometry.boundingBox;
        if (!box) return;
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const scale = 5 / Math.max(size.x, size.y, size.z);
        geometry.scale(scale, scale, scale);
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();

        const material = new THREE.MeshPhysicalMaterial({
          color: 0xcbd5e1,
          metalness: 0.38,
          roughness: 0.32,
          clearcoat: 0.5,
          clearcoatRoughness: 0.25,
        });
        model = new THREE.Mesh(geometry, material);
        model.rotation.x = -0.35;
        model.rotation.z = -0.12;
        scene.add(model);

        camera.position.set(7.2, 4.8, 7.2);
        controls.target.set(0, 0, 0);
        controls.update();
        setStatus("ready");
      },
      undefined,
      () => setStatus("error"),
    );

    let frame = 0;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      controls.dispose();
      if (model) {
        model.geometry.dispose();
        if (Array.isArray(model.material)) {
          model.material.forEach((material) => material.dispose());
        } else {
          model.material.dispose();
        }
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [url]);

  return (
    <div className="model-viewer" aria-label="Interactive 3D model of Action Stopwatch">
      <div ref={hostRef} className="model-canvas" />
      {status === "loading" && <div className="model-state">Loading 3D model...</div>}
      {status === "error" && <div className="model-state">The 3D model could not be loaded.</div>}
      {status === "ready" && <div className="model-hint">Drag to rotate / Scroll to zoom</div>}
    </div>
  );
}
