import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ThreeEmeraldPrism() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallMobile = window.innerWidth < 640;

    if (isSmallMobile) {
      setFallbackActive(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRenderTarget: THREE.WebGLRenderTarget | null = null;
    let frameId = 0;
    let isDisposed = false;

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      const width = container.clientWidth || 160;
      const height = container.clientHeight || 160;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
      camera.position.set(0, 0.1, 5.1);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      pmremGenerator = new THREE.PMREMGenerator(renderer);
      envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRenderTarget.texture;
      pmremGenerator.dispose();
      pmremGenerator = null;

      // Monochromatic studio lighting (soft silver key + graphite fill)
      const hemi = new THREE.HemisphereLight(0xe8eaec, 0x15191d, 0.95);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xe8eaec, 2.1);
      keyLight.position.set(3, 4, 4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xafb5bb, 1.4);
      rimLight.position.set(-3, -2, -2);
      scene.add(rimLight);

      // Composite 5-part smoked graphite glass sculpture
      const group = new THREE.Group();
      scene.add(group);

      const outerGeo = new THREE.IcosahedronGeometry(0.86, 0);
      const outerMat = new THREE.MeshPhysicalMaterial({
        color: 0x3b4147,
        metalness: 0.15,
        roughness: 0.14,
        transmission: isSoftwareGl ? 0 : 0.72,
        transparent: true,
        opacity: isSoftwareGl ? 0.62 : 0.92,
        ior: 1.54,
        thickness: 1.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.35,
      });
      const outerCrystal = new THREE.Mesh(outerGeo, outerMat);
      group.add(outerCrystal);

      const innerGeo = new THREE.OctahedronGeometry(0.42, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0xafb5bb,
        emissive: 0x3b4147,
        emissiveIntensity: 0.35,
        metalness: 0.78,
        roughness: 0.22,
      });
      const innerCore = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerCore);

      const ringGeo1 = new THREE.TorusGeometry(1.14, 0.024, 16, 64);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x1c2024,
        metalness: 0.9,
        roughness: 0.24,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat);
      ring1.rotation.x = Math.PI / 2.6;
      ring1.rotation.y = Math.PI / 6;
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(1.28, 0.018, 16, 64);
      const ringMat2 = new THREE.MeshStandardMaterial({
        color: 0xd0d5da,
        metalness: 0.85,
        roughness: 0.18,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 3.2;
      ring2.rotation.z = Math.PI / 5;
      group.add(ring2);

      const capGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.2, 16);
      const capTop = new THREE.Mesh(capGeo, ringMat2);
      capTop.position.set(0, 0.98, 0);
      group.add(capTop);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      let pointerX = 0;
      let pointerY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
        if (prefersReducedMotion || isSoftwareGl) {
          requestOnDemandRender();
        }
      };
      container.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (isDisposed || !container) return;
        const w = container.clientWidth || 160;
        const h = container.clientHeight || 160;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReducedMotion || isSoftwareGl) {
          requestOnDemandRender();
        }
      };
      window.addEventListener('resize', onResize);

      let renderBusy = false;
      let renderDirty = false;

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (isDisposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
        } else {
          frameId = window.setTimeout(cb, 80);
        }
      };

      function requestOnDemandRender() {
        if (isDisposed) return;
        if (renderBusy) {
          renderDirty = true;
          return;
        }
        renderBusy = true;
        frameId = requestAnimationFrame(() => {
          if (isDisposed) return;
          renderDirty = false;
          group.rotation.y = 0.55 + pointerX * 0.45;
          group.rotation.x = 0.2 + pointerY * 0.35;
          renderer.render(scene, camera);
          const done = () => {
            renderBusy = false;
            if (renderDirty && !isDisposed) requestOnDemandRender();
          };
          if (isSoftwareGl) afterDraw(done);
          else done();
        });
      }

      const startTime = performance.now();
      let lastTime = startTime;

      function tick() {
        if (isDisposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.05);
        const elapsed = (now - startTime) / 1000;
        lastTime = now;

        group.rotation.y = THREE.MathUtils.damp(
          group.rotation.y,
          elapsed * 0.45 + pointerX * 0.7,
          4,
          delta,
        );
        group.rotation.x = THREE.MathUtils.damp(
          group.rotation.x,
          Math.sin(elapsed * 0.7) * 0.15 + pointerY * 0.5,
          4,
          delta,
        );
        group.position.y = Math.sin(elapsed * 1.4) * 0.08;
        innerCore.rotation.y -= delta * 0.9;
        ring1.rotation.z += delta * 0.35;
        ring2.rotation.y -= delta * 0.25;

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }

      if (prefersReducedMotion || isSoftwareGl) {
        requestOnDemandRender();
      } else {
        tick();
      }

      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        container.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo1.dispose();
        ringGeo2.dispose();
        ringMat.dispose();
        ringMat2.dispose();
        capGeo.dispose();
        envRenderTarget?.dispose();
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFallbackActive(true);
    }
  }, []);

  if (fallbackActive) {
    return (
      <div
        data-testid="hero-3d-fallback"
        aria-hidden="true"
        className="flex h-32 w-32 items-center justify-center rounded-2xl border border-[#484E54] bg-[#1C2024]/90 p-4 shadow-xl"
      >
        <svg viewBox="0 0 100 100" className="h-20 w-20">
          <polygon
            points="50,8 88,30 88,70 50,92 12,70 12,30"
            fill="rgba(175,181,187,0.14)"
            stroke="#AFB5BB"
            strokeWidth="2"
          />
          <polygon
            points="50,20 74,50 50,80 26,50"
            fill="rgba(232,234,236,0.22)"
            stroke="#E8EAEC"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      aria-label="Interactive 3D smoked graphite glass sculpture"
      className="h-36 w-36 cursor-grab active:cursor-grabbing"
    />
  );
}
