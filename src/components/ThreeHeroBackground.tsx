import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ThreeHeroBackgroundProps {
  variant?: 'hero' | 'banner' | 'subtle';
  className?: string;
}

// Reusable temp vectors outside render loops (zero GC per frame)
const _tmpColor = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function makeShieldSculpture(
  navyMat: THREE.MeshPhysicalMaterial,
  goldMat: THREE.MeshPhysicalMaterial,
  orangeMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const group = new THREE.Group();

  // Primary silhouette: beveled shield profile
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.05);
  shape.bezierCurveTo(0.55, 0.88, 0.86, 0.72, 0.86, 0.2);
  shape.bezierCurveTo(0.86, -0.45, 0.42, -0.82, 0, -1.12);
  shape.bezierCurveTo(-0.42, -0.82, -0.86, -0.45, -0.86, 0.2);
  shape.bezierCurveTo(-0.86, 0.72, -0.55, 0.88, 0, 1.05);

  const shieldGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  });
  shieldGeo.center();
  const body = new THREE.Mesh(shieldGeo, navyMat);
  group.add(body);

  // Secondary read: golden inner rim plate
  const innerGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  innerGeo.center();
  const rim = new THREE.Mesh(innerGeo, goldMat);
  rim.scale.set(0.76, 0.76, 1.0);
  rim.position.z = 0.16;
  group.add(rim);

  // Accent detail: glowing faceted core crystal
  const coreGeo = new THREE.OctahedronGeometry(0.28, 0);
  const core = new THREE.Mesh(coreGeo, orangeMat);
  core.position.z = 0.28;
  group.add(core);

  return group;
}

function makeDocumentSlab(
  glassMat: THREE.MeshPhysicalMaterial,
  goldMat: THREE.MeshPhysicalMaterial,
  orangeMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const group = new THREE.Group();

  // Primary slab
  const slabShape = new THREE.Shape();
  const w = 0.65;
  const h = 0.88;
  const r = 0.12;
  slabShape.moveTo(-w + r, -h);
  slabShape.lineTo(w - r, -h);
  slabShape.quadraticCurveTo(w, -h, w, -h + r);
  slabShape.lineTo(w, h - r);
  slabShape.quadraticCurveTo(w, h, w - r, h);
  slabShape.lineTo(-w + r, h);
  slabShape.quadraticCurveTo(-w, h, -w, h - r);
  slabShape.lineTo(-w, -h + r);
  slabShape.quadraticCurveTo(-w, -h, -w + r, -h);

  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  slabGeo.center();
  group.add(new THREE.Mesh(slabGeo, glassMat));

  // Secondary: embossed ledger bars
  const barGeo = new THREE.BoxGeometry(0.82, 0.09, 0.06);
  const barY = [0.36, 0.08, -0.2, -0.48];
  const barScale = [0.65, 1, 0.88, 0.55];
  barY.forEach((y, i) => {
    const bar = new THREE.Mesh(barGeo, i === 0 ? orangeMat : goldMat);
    bar.scale.x = barScale[i];
    bar.position.set(-0.41 * (1 - barScale[i]), y, 0.09);
    group.add(bar);
  });

  // Accent: top-right seal stamp
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20), goldMat);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0.36, 0.54, 0.09);
  group.add(seal);

  return group;
}

function makeGrowthCluster(
  navyMat: THREE.MeshPhysicalMaterial,
  orangeMat: THREE.MeshPhysicalMaterial,
  goldMat: THREE.MeshPhysicalMaterial,
  tealMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const group = new THREE.Group();

  // Base plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 0.65), navyMat);
  plinth.position.y = -0.62;
  group.add(plinth);

  // 3 stepped growth bars
  const heights = [0.55, 0.92, 1.35];
  const xPos = [-0.48, 0, 0.48];
  const mats = [tealMat, orangeMat, goldMat];

  heights.forEach((h, i) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.34, h, 0.34), mats[i]);
    bar.position.set(xPos[i], -0.55 + h / 2, 0);
    group.add(bar);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.38), goldMat);
    cap.position.set(xPos[i], -0.55 + h + 0.03, 0);
    group.add(cap);
  });

  return group;
}

function makeMedallionCoin(
  goldMat: THREE.MeshPhysicalMaterial,
  navyMat: THREE.MeshPhysicalMaterial,
  orangeMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const group = new THREE.Group();

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.12, 32), goldMat);
  disc.rotation.x = Math.PI / 2;
  group.add(disc);

  const innerDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.15, 28), navyMat);
  innerDisc.rotation.x = Math.PI / 2;
  group.add(innerDisc);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.04, 14, 48), orangeMat);
  ring.rotation.x = Math.PI / 3;
  group.add(ring);

  return group;
}

export default function ThreeHeroBackground({
  variant = 'hero',
  className = '',
}: ThreeHeroBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 420;
    const isSoftwareGl = detectSoftwareGl();

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f2544, variant === 'hero' ? 0.038 : 0.052);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.2, variant === 'hero' ? 10.5 : 11.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.warn('WebGL unavailable, using CSS 3D hero fallback:', err);
      return;
    }

    let frameId = 0;
    let disposed = false;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let pGeo: THREE.BufferGeometry | null = null;
    let pMat: THREE.Material | null = null;
    let onResize: (() => void) | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;

    try {
      // Studio environment map so metallic gold / navy / orange gleam realistically
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      pmremGenerator.dispose();

      // Warm/cool 3-point lighting rig
      const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x10243e, 1.1);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
      keyLight.position.set(7, 8, 9);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
      rimLight.position.set(-8, 4, -6);
      scene.add(rimLight);

      const warmAccent = new THREE.PointLight(0xf28c28, 3.2, 24);
      warmAccent.position.set(4, -3, 6);
      scene.add(warmAccent);

      // PBR Materials with varied roughness & metalness
      const navyMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e40af,
        roughness: 0.32,
        metalness: 0.72,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
      });
      const goldMat = new THREE.MeshPhysicalMaterial({
        color: 0xf4c44e,
        roughness: 0.18,
        metalness: 0.94,
        clearcoat: 0.6,
      });
      const orangeMat = new THREE.MeshPhysicalMaterial({
        color: 0xf28c28,
        roughness: 0.24,
        metalness: 0.78,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.28,
      });
      const tealMat = new THREE.MeshPhysicalMaterial({
        color: 0x14b8a6,
        roughness: 0.28,
        metalness: 0.7,
        clearcoat: 0.7,
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.18,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        clearcoat: 1.0,
      });

      const rig = new THREE.Group();
      scene.add(rig);

      interface FloatingSculpture {
        obj: THREE.Object3D;
        baseY: number;
        baseX: number;
        speed: number;
        amp: number;
        rotX: number;
        rotY: number;
        phase: number;
      }

      const floaters: FloatingSculpture[] = [];

      const addFloater = (
        obj: THREE.Object3D,
        x: number,
        y: number,
        z: number,
        scale: number,
        speed: number,
        amp: number,
        rotX: number,
        rotY: number,
        phase: number
      ) => {
        obj.position.set(x, y, z);
        obj.scale.setScalar(scale);
        rig.add(obj);
        floaters.push({ obj, baseX: x, baseY: y, speed, amp, rotX, rotY, phase });
      };

      if (variant === 'hero') {
        addFloater(makeShieldSculpture(navyMat, goldMat, orangeMat), -6.4, 2.2, -1.8, 1.05, 0.75, 0.35, 0.15, 0.35, 0.4);
        addFloater(makeGrowthCluster(navyMat, orangeMat, goldMat, tealMat), 6.2, -1.9, -1.5, 1.15, 0.6, 0.28, 0.1, 0.3, 1.2);
        addFloater(makeDocumentSlab(glassMat, goldMat, orangeMat), -5.8, -2.5, -2.6, 0.92, 0.85, 0.32, 0.18, -0.28, 2.1);
        addFloater(makeMedallionCoin(goldMat, navyMat, orangeMat), 5.6, 2.7, -2.2, 0.95, 0.9, 0.3, 0.2, 0.42, 0.8);
        addFloater(
          new THREE.Mesh(new THREE.TorusKnotGeometry(0.68, 0.16, 72, 12), orangeMat),
          0.5,
          3.4,
          -4.5,
          0.85,
          0.5,
          0.25,
          0.25,
          0.38,
          3.0
        );
        addFloater(
          new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 14, 48), tealMat),
          -2.2,
          -3.2,
          -4.0,
          0.9,
          0.65,
          0.22,
          0.3,
          -0.25,
          1.7
        );
      } else if (variant === 'banner') {
        addFloater(makeShieldSculpture(navyMat, goldMat, orangeMat), -6.8, 0.8, -2.6, 0.95, 0.7, 0.26, 0.14, 0.32, 0.2);
        addFloater(makeMedallionCoin(goldMat, navyMat, orangeMat), 6.7, 0.9, -2.4, 0.92, 0.8, 0.24, 0.18, -0.35, 1.5);
        addFloater(makeDocumentSlab(glassMat, goldMat, orangeMat), 5.2, -1.6, -3.8, 0.8, 0.65, 0.22, 0.12, 0.25, 2.4);
        addFloater(makeGrowthCluster(navyMat, orangeMat, goldMat, tealMat), -5.0, -1.7, -4.0, 0.85, 0.55, 0.22, 0.08, -0.22, 3.1);
      } else {
        addFloater(makeMedallionCoin(goldMat, navyMat, orangeMat), -6.4, 1.2, -3.8, 0.75, 0.5, 0.2, 0.15, 0.25, 0.3);
        addFloater(makeShieldSculpture(navyMat, goldMat, orangeMat), 6.4, -1.0, -3.8, 0.75, 0.55, 0.2, 0.12, -0.25, 1.9);
      }

      // Instanced floating geometric dust particles (draw-call efficient)
      const particleCount = variant === 'hero' ? 60 : 32;
      pGeo = new THREE.OctahedronGeometry(0.085, 0);
      pMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.2,
        metalness: 0.85,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.25,
      });
      const instanced = new THREE.InstancedMesh(pGeo, pMat, particleCount);
      instanced.frustumCulled = false;
      const dummy = new THREE.Object3D();
      const palette = [0xf28c28, 0xfcd34d, 0x38bdf8, 0x2dd4bf, 0xffffff];

      const pData = Array.from({ length: particleCount }, (_, i) => {
        const seed = (i * 137.508) % 360;
        const x = ((Math.sin(seed) * 10000) % 1) * 16;
        const y = ((Math.cos(seed * 1.3) * 10000) % 1) * 9;
        const z = -2 - Math.abs((Math.sin(seed * 2.1) * 10000) % 1) * 6;
        const s = 0.65 + (i % 5) * 0.2;
        _tmpColor.setHex(palette[i % palette.length]);
        instanced.setColorAt(i, _tmpColor);
        return { x, y, z, s, phase: i * 0.7, speed: 0.35 + (i % 4) * 0.12 };
      });
      if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
      rig.add(instanced);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Smooth mouse parallax target
      let targetMouseX = 0;
      let targetMouseY = 0;
      onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const clock = new THREE.Clock();

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 8);
      };

      const tick = () => {
        if (disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();

        // Exponential damping for silky camera/rig parallax
        rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, targetMouseX * 0.14, 3.5, dt);
        rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, targetMouseY * 0.08, 3.5, dt);

        for (let i = 0; i < floaters.length; i++) {
          const f = floaters[i];
          f.obj.rotation.x += f.rotX * dt;
          f.obj.rotation.y += f.rotY * dt;
          f.obj.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * f.amp;
        }

        for (let i = 0; i < particleCount; i++) {
          const p = pData[i];
          dummy.position.set(p.x, p.y + Math.sin(t * p.speed + p.phase) * 0.35, p.z);
          dummy.rotation.set(t * 0.6 + p.phase, t * 0.8 + p.phase, 0);
          dummy.scale.setScalar(p.s);
          dummy.updateMatrix();
          instanced.setMatrixAt(i, dummy.matrix);
        }
        instanced.instanceMatrix.needsUpdate = true;

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      onResize = () => {
        if (!container || disposed) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);
    } catch (err) {
      console.warn('Three.js background disabled, using CSS 3D fallback:', err);
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      return;
    }

    return () => {
      disposed = true;
      if (onResize) window.removeEventListener('resize', onResize);
      if (onPointerMove) window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      // Thorough disposal of all GPU resources
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      pGeo?.dispose();
      pMat?.dispose();
      envTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden z-0 ${
        variant === 'subtle' ? 'opacity-35' : variant === 'banner' ? 'opacity-65' : 'opacity-80'
      } ${className}`}
    />
  );
}
