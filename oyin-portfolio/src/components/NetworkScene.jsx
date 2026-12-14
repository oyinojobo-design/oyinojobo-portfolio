import { useEffect, useRef } from "react";
import * as THREE from "three";

const BLUE = 0x8ec5ff;
const BROWN = 0x3b2418;

// A rotating 3D network of nodes and connections — a nod to the
// systems, dashboards and trackers behind the work. Reacts to the
// mouse and speeds up as you scroll.
export default function NetworkScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      return; // no WebGL: the page still works without the scene
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 10;

    const group = new THREE.Group();
    group.rotation.set(0.25, 0.6, 0);
    scene.add(group);

    // ── Nodes spread over a sphere (Fibonacci lattice) ──
    const N = 76;
    const R = 3.2;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const rad = R * (0.92 + (0.16 * ((i * 37) % 10)) / 10);
      pts.push(new THREE.Vector3(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad));
    }

    // ── Connections between neighbours ──
    const edges = [];
    const adjacency = Array.from({ length: N }, () => []);
    const linePos = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.8) {
          edges.push([i, j]);
          adjacency[i].push(j);
          adjacency[j].push(i);
          linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
    const lines = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial({ color: BROWN, transparent: true, opacity: 0.28 })
    );
    group.add(lines);

    // ── Node spheres (instanced = cheap) ──
    const nodeGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const nodes = new THREE.InstancedMesh(nodeGeo, new THREE.MeshBasicMaterial(), N);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const hub = i % 9 === 0;
      dummy.position.copy(pts[i]);
      dummy.scale.setScalar(hub ? 1.9 : 1);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
      color.setHex(i % 4 === 0 ? BROWN : BLUE);
      nodes.setColorAt(i, color);
    }
    nodes.instanceMatrix.needsUpdate = true;
    nodes.instanceColor.needsUpdate = true;
    group.add(nodes);

    // ── Data "packets" travelling along connections ──
    const packetGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const packets = [];
    for (let k = 0; k < 14; k++) {
      const mesh = new THREE.Mesh(
        packetGeo,
        new THREE.MeshBasicMaterial({ color: k % 2 ? BROWN : BLUE })
      );
      const from = Math.floor(Math.random() * N);
      const to = adjacency[from][Math.floor(Math.random() * adjacency[from].length)] ?? from;
      packets.push({ mesh, from, to, t: Math.random(), speed: 0.006 + Math.random() * 0.008 });
      group.add(mesh);
    }

    // ── Inner core ──
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.55 })
    );
    scene.add(core);

    // ── Sizing ──
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = Math.max(9.8, 9.8 / camera.aspect);
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ── Input ──
    const mouse = { x: 0, y: 0 };
    const onPointer = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(mount);

    // ── Loop ──
    let raf = 0;
    let lastY = window.scrollY;
    let boost = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;

      const y = window.scrollY;
      boost += (Math.min(Math.abs(y - lastY), 80) * 0.0007 - boost) * 0.1;
      lastY = y;

      group.rotation.y += 0.0022 + boost;
      const targetX = mouse.y * 0.3 + Math.min(y, 1200) * 0.0004;
      group.rotation.x += (targetX - group.rotation.x) * 0.04;
      group.position.x += (mouse.x * 0.35 - group.position.x) * 0.04;
      core.rotation.y -= 0.004 + boost;
      core.rotation.x += 0.0025;

      packets.forEach((p) => {
        p.t += p.speed;
        if (p.t >= 1) {
          const next = adjacency[p.to];
          p.from = p.to;
          p.to = next[Math.floor(Math.random() * next.length)] ?? p.from;
          p.t = 0;
        }
        p.mesh.position.lerpVectors(pts[p.from], pts[p.to], p.t);
      });

      renderer.render(scene, camera);
    };
    if (!reduce) tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      [lineGeo, nodeGeo, packetGeo, core.geometry].forEach((g) => g.dispose());
      [lines.material, nodes.material, core.material].forEach((m) => m.dispose());
      packets.forEach((p) => p.mesh.material.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-scene" ref={mountRef} />;
}
