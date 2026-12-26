"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import "flag-icons/css/flag-icons.min.css";

// [country code, latitude, longitude]
const origins: [string, number, number][] = [
  ["ir", 35.7, 51.4], ["af", 34.5, 69.2], ["tj", 38.5, 68.8], ["am", 40.2, 44.5],
  ["tr", 39.9, 32.9], ["de", 52.5, 13.4], ["fr", 48.9, 2.35], ["it", 41.9, 12.5],
];

function point(lat: number, lng: number, r = 1) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export default function Globe() {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = stage.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 4.7;
    const world = new THREE.Group();
    scene.add(world);

    const map = new THREE.TextureLoader().load("/earth-night.jpg");
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    world.add(new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 96),
      new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1.8, 1.7, 1.6) }),
    ));

    // soft blue atmosphere
    scene.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.17, 96, 96),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader: "varying vec3 n; void main(){ float i = pow(max(0.0, 0.55 - n.z), 3.5); gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * i; }",
      }),
    ));

    // flight routes to New York, each with a travelling light
    const gold = new THREE.MeshBasicMaterial({ color: 0xe2b84c, transparent: true, opacity: 0.55 });
    const light = new THREE.MeshBasicMaterial({ color: 0xfff4c4 });
    const dot = new THREE.SphereGeometry(0.016, 12, 12);
    const newYork = point(40.7, -74);
    const flights = origins.map(([, lat, lng]) => {
      const a = point(lat, lng);
      const middle = a.clone().add(newYork).normalize().multiplyScalar(1 + a.distanceTo(newYork) * 0.42);
      const curve = new THREE.QuadraticBezierCurve3(a, middle, newYork);
      world.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.0035, 6), gold));
      const start = new THREE.Mesh(dot, gold);
      start.position.copy(a);
      const traveller = new THREE.Mesh(dot, light);
      world.add(start, traveller);
      return { curve, traveller };
    });

    const resize = () => renderer.setSize(host.clientWidth, host.clientWidth);
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let px = 0, py = 0, frame = 0;
    const onMove = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);
    const chips = box.current!.querySelectorAll<HTMLElement>("[data-flag]");

    const render = (ms: number) => {
      const t = still ? 0 : ms / 1000;
      world.rotation.y = -1.25 + Math.sin(t * 0.15) * 0.7 + window.scrollY * 0.0016 + px * 0.35;
      world.rotation.x = 0.45 + py * 0.25;
      flights.forEach(({ curve, traveller }, i) => traveller.position.copy(curve.getPoint((t * 0.16 + i * 0.13) % 1)));
      const r = box.current!.clientWidth * 0.46;
      chips.forEach((chip, i) => {
        const a = t * 0.2 + window.scrollY * 0.003 + (i / chips.length) * Math.PI * 2;
        const depth = (Math.sin(a) + 1) / 2;
        chip.style.transform = `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r * 0.32}px) scale(${0.55 + depth * 0.45})`;
        chip.style.opacity = String(0.3 + depth * 0.7);
        chip.style.zIndex = depth > 0.5 ? "20" : "0";
      });
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="relative isolate mx-auto flex aspect-square w-full max-w-[20rem] items-center justify-center sm:max-w-[36rem]">
      <div ref={stage} className="relative z-10 w-[96%]" />
      {origins.map(([code]) => (
        <span key={code} data-flag className={`fi fi-${code} fis glass rounded-full`}
          style={{ position: "absolute", left: "calc(50% - 1.4rem)", top: "calc(50% - 1.4rem)", width: "2.8rem", height: "2.8rem", backgroundSize: "cover" }} />
      ))}
    </div>
  );
}
