import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function Scene() {
  const host = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    const container = host.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = document.createElement('canvas');
    let renderer: THREE.WebGLRenderer;
    try {
      const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
        ?? canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
      if (!context) {
        setUnavailable(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: context as WebGLRenderingContext,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 10.25);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    let frame = 0;
    let contextLost = false;
    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frame);
      renderer.domElement.remove();
      setUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const group = new THREE.Group();
    group.position.set(0.18, 0, 0);
    scene.add(group);
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.62, 0.095, 260, 18, 2, 5),
      new THREE.MeshPhysicalMaterial({ color: 0xd9ff62, emissive: 0x294800, emissiveIntensity: 0.32, metalness: 0.44, roughness: 0.18, transmission: 0.18, transparent: true, opacity: 0.9 }),
    );
    knot.rotation.set(-0.45, 0.2, 0.5);
    group.add(knot);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.45, 2),
      new THREE.MeshBasicMaterial({ color: 0x91a4ff, wireframe: true, transparent: true, opacity: 0.105 }),
    );
    group.add(wire);

    const count = reduced ? 240 : 760;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color('#d9ff62'), new THREE.Color('#8fa6ff'), new THREE.Color('#ff8b77')];
    let seed = 48151623;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < count; i++) {
      const radius = 2.7 + random() * 3.5;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      const color = palette[i % palette.length];
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dustGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ size: 0.018, vertexColors: true, transparent: true, opacity: 0.65 }));
    scene.add(dust);
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.PointLight(0xcfff56, 18, 12); key.position.set(2, 3, 4); scene.add(key);
    const fill = new THREE.PointLight(0x647cff, 13, 12); fill.position.set(-4, -2, 3); scene.add(fill);

    let pointerX = 0, pointerY = 0, scroll = 0;
    const onPointer = (event: PointerEvent) => { pointerX = (event.clientX / innerWidth - 0.5) * 0.16; pointerY = (event.clientY / innerHeight - 0.5) * 0.12; };
    const onScroll = () => { scroll = scrollY / Math.max(1, document.body.scrollHeight - innerHeight); };
    const resize = () => { const rect = container.getBoundingClientRect(); renderer.setSize(rect.width, rect.height, false); camera.aspect = rect.width / Math.max(rect.height, 1); camera.updateProjectionMatrix(); };
    addEventListener('pointermove', onPointer, { passive: true }); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', resize); resize();
    const tick = (time: number) => {
      if (!reduced) {
        group.rotation.y += 0.00135; group.rotation.x += 0.00045; dust.rotation.y -= 0.00025;
        group.rotation.y += pointerX * 0.0008;
        group.rotation.x -= pointerY * 0.0008;
        knot.rotation.z = 0.5 + Math.sin(time * 0.0003) * 0.16 + scroll * 1.3; wire.scale.setScalar(1 + Math.sin(time * 0.0007) * 0.025);
      }
      if (!contextLost) {
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame); removeEventListener('pointermove', onPointer); removeEventListener('scroll', onScroll); removeEventListener('resize', resize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.dispose(); knot.geometry.dispose(); wire.geometry.dispose(); dustGeometry.dispose();
      (knot.material as THREE.Material).dispose(); (wire.material as THREE.Material).dispose(); (dust.material as THREE.Material).dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div className={unavailable ? 'scene scene-unavailable' : 'scene'} ref={host} aria-hidden="true" />;
}
