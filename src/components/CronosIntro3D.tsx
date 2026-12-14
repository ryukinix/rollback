import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Badge, Button } from '@bruceblay/materia-ui';

interface CronosIntro3DProps {
  onComplete: () => void;
}

interface PhaseInfo {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  start: number;
  end: number;
}

const INTRO_DURATION = 16.5;

const PHASES: ReadonlyArray<PhaseInfo> = [
  {
    id: 0,
    tag: '01 · CRONOS-97',
    title: 'ACIONAMENTO DA MÁQUINA CRONOS-97',
    subtitle: 'Núcleo temporal energizado. Iniciando protocolo de rollback global: 2026 → 1997.',
    start: 0,
    end: 4.0,
  },
  {
    id: 1,
    tag: '02 · SMARTPHONES',
    title: 'DISSIPAÇÃO DOS SMARTPHONES',
    subtitle: 'Telas, feeds infinitos, notificações e aplicativos se desfazem em poeira luminosa.',
    start: 4.0,
    end: 8.0,
  },
  {
    id: 2,
    tag: '03 · IA OFFLINE',
    title: 'COLAPSO DA INTELIGÊNCIA ARTIFICIAL',
    subtitle: 'Sinapses sintéticas entram em curto. A nuvem neural desliga — resta apenas o silêncio.',
    start: 8.0,
    end: 12.0,
  },
  {
    id: 3,
    tag: '04 · LOCADORAS VHS',
    title: 'MATERIALIZAÇÃO ANALÓGICA: 1997',
    subtitle: 'Locadoras de VHS, fitas cassete, orelhões e vitrines de bairro voltam a existir.',
    start: 12.0,
    end: 16.5,
  },
];

function createCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPhoneScreenTexture(): THREE.CanvasTexture {
  return createCanvasTexture(128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#0c182e';
    ctx.fillRect(0, 0, w, h);
    // Status bar
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, 10, 32, 6);
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.arc(w - 18, 16, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('99+', w - 27, 20);
    // App icon grid
    const colors = ['#38bdf8', '#f472b6', '#4ade80', '#facc15', '#a78bfa', '#fb7185'];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = colors[(r * 3 + c) % colors.length];
        ctx.fillRect(16 + c * 34, 38 + r * 38, 24, 24);
      }
    }
    // Bottom dock
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(12, h - 26, w - 24, 16);
  });
}

function createVhsSignTexture(): THREE.CanvasTexture {
  return createCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#140826';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ff5ca8';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#ffd966';
    ctx.font = 'bold 46px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LOCADORA VHS 97', w / 2, 68);
    ctx.fillStyle = '#5ef2ff';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('SEJA GENTIL · REBOBINE A FITA', w / 2, 104);
  });
}

function createVhsWindowTexture(): THREE.CanvasTexture {
  return createCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1b1630';
    ctx.fillRect(0, 0, w, h);
    const colors = ['#ff5c8a', '#ffd966', '#4cc9f0', '#64f090', '#f78c6b', '#c77dff'];
    for (let shelf = 0; shelf < 3; shelf++) {
      const y = 12 + shelf * 38;
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = colors[(shelf * 5 + i) % colors.length];
        ctx.fillRect(10 + i * 15, y, 11, 28);
      }
      ctx.fillStyle = '#4c4270';
      ctx.fillRect(6, y + 29, w - 12, 4);
    }
  });
}

function createVhsTapeLabelTexture(): THREE.CanvasTexture {
  return createCanvasTexture(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#f2ead3';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(0, 0, w, 20);
    ctx.fillStyle = '#1d3557';
    ctx.fillRect(0, 20, w, 10);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VHS · T-120 · 1997', w / 2, 66);
  });
}

export default function CronosIntro3D({ onComplete }: CronosIntro3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const timeRef = useRef<number>(0);

  const [phaseIdx, setPhaseIdx] = useState<number>(0);
  const [displayYear, setDisplayYear] = useState<number>(2026);
  const [progress, setProgress] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Keyboard shortcut: ESC to skip, Enter/Space when finished
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      } else if ((e.key === 'Enter' || e.key === ' ') && finished) {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, onComplete]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050814');
    scene.fog = new THREE.FogExp2('#050814', 0.042);

    const camera = new THREE.PerspectiveCamera(
      52,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      120,
    );
    camera.position.set(0, 3.2, 11.5);

    // Lighting
    const ambient = new THREE.AmbientLight('#8fb8e8', 0.85);
    scene.add(ambient);

    const coreLight = new THREE.PointLight('#44e5ff', 4.5, 28);
    coreLight.position.set(0, 2.2, 0);
    scene.add(coreLight);

    const aiLight = new THREE.PointLight('#d946ef', 3.2, 22);
    aiLight.position.set(0, 5.2, -1.5);
    scene.add(aiLight);

    const vhsWarmLight = new THREE.PointLight('#ff9e44', 0, 24);
    vhsWarmLight.position.set(0, 3.5, 4.5);
    scene.add(vhsWarmLight);

    // Retro horizon grid
    const grid = new THREE.GridHelper(60, 48, '#28b8d6', '#102447');
    grid.position.y = -2.2;
    scene.add(grid);

    // Ambient star/dust field
    const starCount = 450;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 46;
      starPos[i * 3 + 1] = Math.random() * 20 - 1;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 46;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#7cf4ff',
      size: 0.08,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ==================== 1. MÁQUINA CRONOS-97 ====================
    const cronosGroup = new THREE.Group();
    cronosGroup.position.set(0, 1.4, -1.8);
    scene.add(cronosGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#44e5ff',
      emissive: '#18c8f0',
      emissiveIntensity: 1.6,
      roughness: 0.2,
      metalness: 0.7,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cronosGroup.add(coreMesh);

    const ringMat1 = new THREE.MeshStandardMaterial({
      color: '#5ef2ff',
      emissive: '#22d3ee',
      emissiveIntensity: 1.1,
      metalness: 0.8,
      roughness: 0.25,
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: '#ffd966',
      emissive: '#f59e0b',
      emissiveIntensity: 0.9,
      metalness: 0.8,
      roughness: 0.3,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.07, 12, 48), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.06, 12, 48), ringMat2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.045, 10, 48), ringMat1);
    cronosGroup.add(ring1, ring2, ring3);

    // Pedestal console beneath Cronos-97
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#1b2b44',
      metalness: 0.6,
      roughness: 0.4,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.5, 1.1, 8), baseMat);
    pedestal.position.y = -3.05;
    cronosGroup.add(pedestal);

    // Expanding shockwave torus (sleek thin glowing ring)
    const shockMat = new THREE.MeshBasicMaterial({
      color: '#5ef2ff',
      transparent: true,
      opacity: 0,
    });
    const shockwave = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.024, 8, 64), shockMat);
    shockwave.rotation.x = Math.PI / 2;
    cronosGroup.add(shockwave);

    // ==================== 2. SMARTPHONES SE DISSIPANDO ====================
    const phoneScreenTex = createPhoneScreenTexture();
    const phonesGroup = new THREE.Group();
    scene.add(phonesGroup);

    interface PhoneRecord {
      mesh: THREE.Group;
      angle: number;
      radius: number;
      yBase: number;
      bodyMat: THREE.MeshStandardMaterial;
      screenMat: THREE.MeshBasicMaterial;
    }

    const phones: PhoneRecord[] = [];
    const phoneBodyGeo = new THREE.BoxGeometry(0.74, 1.48, 0.09);
    const phoneScreenGeo = new THREE.PlaneGeometry(0.64, 1.32);

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 4.4 + (i % 2) * 0.7;
      const yBase = 0.9 + Math.sin(i * 1.4) * 1.1;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.85,
        roughness: 0.2,
        transparent: true,
        opacity: 1,
      });
      const screenMat = new THREE.MeshBasicMaterial({
        map: phoneScreenTex,
        transparent: true,
        opacity: 1,
      });

      const phone = new THREE.Group();
      const body = new THREE.Mesh(phoneBodyGeo, bodyMat);
      const screen = new THREE.Mesh(phoneScreenGeo, screenMat);
      screen.position.z = 0.05;
      phone.add(body, screen);
      phone.position.set(Math.cos(angle) * radius, yBase, Math.sin(angle) * radius);
      phonesGroup.add(phone);

      phones.push({ mesh: phone, angle, radius, yBase, bodyMat, screenMat });
    }

    // Dissolving smartphone dust particles
    const dustCount = 640;
    const dustBase = new Float32Array(dustCount * 3);
    const dustVel = new Float32Array(dustCount * 3);
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const p = phones[i % phones.length];
      const bx = Math.cos(p.angle) * p.radius + (Math.random() - 0.5) * 0.7;
      const by = p.yBase + (Math.random() - 0.5) * 1.3;
      const bz = Math.sin(p.angle) * p.radius + (Math.random() - 0.5) * 0.5;
      dustBase[i * 3] = bx;
      dustBase[i * 3 + 1] = by;
      dustBase[i * 3 + 2] = bz;
      dustPos[i * 3] = bx;
      dustPos[i * 3 + 1] = by;
      dustPos[i * 3 + 2] = bz;
      dustVel[i * 3] = (Math.random() - 0.5) * 4.5 + Math.cos(p.angle) * 2.4;
      dustVel[i * 3 + 1] = (Math.random() - 0.2) * 3.5;
      dustVel[i * 3 + 2] = (Math.random() - 0.5) * 4.5 + Math.sin(p.angle) * 2.4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: '#67e8f9',
      size: 0.14,
      transparent: true,
      opacity: 0,
    });
    const phoneDust = new THREE.Points(dustGeo, dustMat);
    scene.add(phoneDust);

    // ==================== 3. INTELIGÊNCIA ARTIFICIAL MORRENDO ====================
    const aiGroup = new THREE.Group();
    aiGroup.position.set(0, 4.3, -1.5);
    scene.add(aiGroup);

    const aiShellGeo = new THREE.IcosahedronGeometry(1.85, 1);
    const aiShellMat = new THREE.MeshBasicMaterial({
      color: '#d946ef',
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });
    const aiShell = new THREE.Mesh(aiShellGeo, aiShellMat);
    aiGroup.add(aiShell);

    const aiEyeMat = new THREE.MeshStandardMaterial({
      color: '#ff4df0',
      emissive: '#e879f9',
      emissiveIntensity: 2.0,
      transparent: true,
      opacity: 1,
    });
    const aiCoreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), aiEyeMat);
    aiGroup.add(aiCoreSphere);

    interface AiNode {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      fallSpeed: number;
      mat: THREE.MeshBasicMaterial;
    }

    const aiNodes: AiNode[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.11, 8, 8);
    const lineVerts: number[] = [];

    for (let i = 0; i < 24; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.25;
      const pos = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      );
      const mat = new THREE.MeshBasicMaterial({
        color: '#e879f9',
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(pos);
      aiGroup.add(mesh);
      aiNodes.push({ mesh, basePos: pos.clone(), fallSpeed: 1.8 + Math.random() * 2.8, mat });

      lineVerts.push(0, 0, 0, pos.x, pos.y, pos.z);
    }

    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    const synapseMat = new THREE.LineBasicMaterial({
      color: '#c084fc',
      transparent: true,
      opacity: 0.75,
    });
    const synapses = new THREE.LineSegments(synapseGeo, synapseMat);
    aiGroup.add(synapses);

    // ==================== 4. MATERIALIZAÇÃO DE LOCADORAS DE VHS (1997) ====================
    const vhsGroup = new THREE.Group();
    vhsGroup.position.set(0, -2.2, 2.2);
    vhsGroup.visible = false;
    scene.add(vhsGroup);

    const vhsSignTex = createVhsSignTexture();
    const vhsWindowTex = createVhsWindowTexture();
    const vhsTapeTex = createVhsTapeLabelTexture();

    const buildingMaterials: THREE.Material[] = [];

    function buildVhsStore(xOffset: number, zOffset: number, rotY: number) {
      const store = new THREE.Group();
      store.position.set(xOffset, 0, zOffset);
      store.rotation.y = rotY;

      const wallMat = new THREE.MeshStandardMaterial({
        color: '#251e3d',
        roughness: 0.75,
        metalness: 0.15,
        transparent: true,
        opacity: 0,
      });
      const signMat = new THREE.MeshBasicMaterial({
        map: vhsSignTex,
        transparent: true,
        opacity: 0,
      });
      const winMat = new THREE.MeshBasicMaterial({
        map: vhsWindowTex,
        transparent: true,
        opacity: 0,
      });
      const awningMat = new THREE.MeshStandardMaterial({
        color: '#e63946',
        emissive: '#59101a',
        roughness: 0.6,
        transparent: true,
        opacity: 0,
      });
      const wireMat = new THREE.MeshBasicMaterial({
        color: '#5ef2ff',
        wireframe: true,
        transparent: true,
        opacity: 0,
      });

      buildingMaterials.push(wallMat, signMat, winMat, awningMat, wireMat);

      // Main building block
      const wall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 2.4), wallMat);
      wall.position.y = 1.6;
      store.add(wall);

      // Holographic materialization wireframe shell
      const wire = new THREE.Mesh(new THREE.BoxGeometry(5.28, 3.28, 2.48), wireMat);
      wire.position.y = 1.6;
      store.add(wire);

      // Neon VHS Marquee Sign
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.05), signMat);
      sign.position.set(0, 2.75, 1.24);
      store.add(sign);

      // Awning
      const awning = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.28, 0.85), awningMat);
      awning.position.set(0, 2.02, 1.45);
      awning.rotation.x = 0.22;
      store.add(awning);

      // Lit VHS shelves storefront window
      const win = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.55), winMat);
      win.position.set(0, 1.05, 1.23);
      store.add(win);

      // Classic Brazilian Blue Telesp Orelhão (payphone) beside the storefront
      const orelhaoMat = new THREE.MeshStandardMaterial({
        color: '#1d75d8',
        emissive: '#0c2f59',
        roughness: 0.35,
        transparent: true,
        opacity: 0,
      });
      buildingMaterials.push(orelhaoMat);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 8), wallMat);
      pole.position.set(3.2, 0.9, 0.9);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
        orelhaoMat,
      );
      dome.position.set(3.2, 1.75, 0.9);
      store.add(pole, dome);

      return store;
    }

    const mainStore = buildVhsStore(0, 0, 0);
    const leftStore = buildVhsStore(-6.4, -1.6, 0.35);
    const rightStore = buildVhsStore(6.4, -1.6, -0.35);
    vhsGroup.add(mainStore, leftStore, rightStore);

    // Floating 3D VHS Cassettes materializing in front of the rental shops
    interface VhsTapeRecord {
      group: THREE.Group;
      basePos: THREE.Vector3;
      rotSpeed: number;
    }
    const vhsTapes: VhsTapeRecord[] = [];
    const tapeCaseMat = new THREE.MeshStandardMaterial({
      color: '#151922',
      roughness: 0.45,
      metalness: 0.3,
      transparent: true,
      opacity: 0,
    });
    const tapeLabelMat = new THREE.MeshBasicMaterial({
      map: vhsTapeTex,
      transparent: true,
      opacity: 0,
    });
    buildingMaterials.push(tapeCaseMat, tapeLabelMat);

    const tapeGeo = new THREE.BoxGeometry(1.15, 0.66, 0.18);
    const labelGeo = new THREE.PlaneGeometry(0.92, 0.34);

    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(tapeGeo, tapeCaseMat);
      const label = new THREE.Mesh(labelGeo, tapeLabelMat);
      label.position.set(0, 0.08, 0.095);
      g.add(body, label);
      const angle = (i / 6) * Math.PI * 2;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * 3.1,
        1.7 + (i % 3) * 0.75,
        2.4 + Math.sin(angle) * 1.1,
      );
      g.position.copy(basePos);
      vhsGroup.add(g);
      vhsTapes.push({ group: g, basePos, rotSpeed: 0.7 + (i % 3) * 0.35 });
    }

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTs = performance.now();
    let lastUiUpdate = 0;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      timeRef.current += dt;
      const t = timeRef.current;

      // Update React HUD ~15fps to avoid unnecessary re-renders
      if (now - lastUiUpdate > 65) {
        lastUiUpdate = now;
        const clamped = Math.min(t, INTRO_DURATION);
        setProgress(Math.round((clamped / INTRO_DURATION) * 100));

        const yr =
          t < 1.2
            ? 2026
            : t >= 13.5
              ? 1997
              : Math.round(2026 - ((t - 1.2) / (13.5 - 1.2)) * 29);
        setDisplayYear(yr);

        const idx = t < 4.0 ? 0 : t < 8.0 ? 1 : t < 12.0 ? 2 : 3;
        setPhaseIdx(idx);

        if (t >= INTRO_DURATION) {
          setFinished(true);
        }
      }

      // ---- 1. CRONOS-97 CORE ANIMATION ----
      const speedMult = t < 4 ? 1 + t * 0.7 : t < 12 ? 3.8 : 1.4;
      coreMesh.rotation.y += dt * 1.3 * speedMult;
      coreMesh.rotation.x += dt * 0.7 * speedMult;
      ring1.rotation.x += dt * 0.9 * speedMult;
      ring1.rotation.y += dt * 0.5 * speedMult;
      ring2.rotation.y -= dt * 1.1 * speedMult;
      ring2.rotation.z += dt * 0.6 * speedMult;
      ring3.rotation.x -= dt * 0.6 * speedMult;
      ring3.rotation.z -= dt * 0.8 * speedMult;

      const pulse = 1 + Math.sin(t * 6) * 0.08;
      coreMesh.scale.setScalar(pulse);
      coreLight.intensity = t < 4 ? 2.5 + t * 1.1 : t < 12 ? 6.0 : 3.2;

      // Shockwave bursts at phase transitions (3.2s, 7.6s, 11.8s)
      const waveLocal = (t - 2.6) % 4.2;
      if (t > 2.6 && waveLocal >= 0 && waveLocal < 1.8) {
        const p = waveLocal / 1.8;
        shockwave.scale.setScalar(1 + p * 8.5);
        shockMat.opacity = (1 - p) * 0.85;
      } else {
        shockMat.opacity = 0;
      }

      // ---- 2. SMARTPHONES DISSOLVING (4.0s -> 8.0s) ----
      const dissolveP = THREE.MathUtils.clamp((t - 4.2) / 3.4, 0, 1);
      phones.forEach((p, idx) => {
        const orbitAngle = p.angle + t * 0.48;
        const jitter = dissolveP > 0 && dissolveP < 1 ? (Math.random() - 0.5) * 0.25 * dissolveP : 0;
        p.mesh.position.set(
          Math.cos(orbitAngle) * (p.radius + dissolveP * 1.4) + jitter,
          p.yBase + Math.sin(t * 2 + idx) * 0.25 + jitter,
          Math.sin(orbitAngle) * (p.radius + dissolveP * 1.4),
        );
        p.mesh.rotation.y = -orbitAngle + Math.PI / 2 + dissolveP * 2.2;
        p.mesh.rotation.z = dissolveP * (idx % 2 === 0 ? 1.4 : -1.4);

        const scale = Math.max(0.001, 1 - dissolveP);
        p.mesh.scale.setScalar(scale);
        p.bodyMat.opacity = 1 - dissolveP;
        p.screenMat.opacity = 1 - dissolveP;
        p.mesh.visible = dissolveP < 0.99;
      });

      if (dissolveP > 0 && t < 10.5) {
        const pAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
        const expand = Math.min(1.6, (t - 4.2) * 0.45);
        for (let i = 0; i < dustCount; i++) {
          pAttr.setXYZ(
            i,
            dustBase[i * 3] + dustVel[i * 3] * expand,
            dustBase[i * 3 + 1] + dustVel[i * 3 + 1] * expand,
            dustBase[i * 3 + 2] + dustVel[i * 3 + 2] * expand,
          );
        }
        pAttr.needsUpdate = true;
        dustMat.opacity = dissolveP < 0.6 ? dissolveP * 1.5 : Math.max(0, 1 - (t - 6.6) / 3.2);
      } else {
        dustMat.opacity = 0;
      }

      // ---- 3. ARTIFICIAL INTELLIGENCE DYING (8.0s -> 12.0s) ----
      const aiDeathP = THREE.MathUtils.clamp((t - 8.2) / 3.4, 0, 1);
      if (aiDeathP < 0.99) {
        aiGroup.visible = true;
        const glitch = aiDeathP > 0.05 && aiDeathP < 0.85 ? (Math.random() - 0.5) * 0.45 * aiDeathP : 0;
        aiGroup.position.set(glitch, 4.3 - aiDeathP * 1.5, -1.5 + glitch);
        aiShell.rotation.y += dt * (0.9 + aiDeathP * 4.5);
        aiShell.rotation.x += dt * (0.5 + aiDeathP * 2.5);
        aiShell.scale.setScalar(Math.max(0.05, 1 - aiDeathP * 0.82));

        // Shift magenta -> dying crimson -> dead gray
        const flickerRed = aiDeathP > 0.05 && Math.sin(t * 36) > 0;
        aiShellMat.color.set(flickerRed ? '#ff3344' : aiDeathP > 0.5 ? '#7f1d1d' : '#d946ef');
        aiShellMat.opacity = Math.max(0, (1 - aiDeathP) * 0.95);
        aiEyeMat.color.set(flickerRed ? '#ff2a3c' : '#e879f9');
        aiEyeMat.emissive.set(flickerRed ? '#ff1e30' : '#a855f7');
        aiEyeMat.emissiveIntensity = Math.max(0, (1 - aiDeathP) * 2.2);
        aiEyeMat.opacity = Math.max(0, 1 - aiDeathP);
        synapseMat.color.set(flickerRed ? '#ff4d5a' : '#c084fc');
        synapseMat.opacity = Math.max(0, (1 - aiDeathP * 1.2) * 0.8);
        aiLight.intensity = Math.max(0, (1 - aiDeathP) * 3.5);
        aiLight.color.set(flickerRed ? '#ff3344' : '#d946ef');

        aiNodes.forEach((n) => {
          n.mesh.position.set(
            n.basePos.x * (1 + aiDeathP * 0.9),
            n.basePos.y - aiDeathP * aiDeathP * n.fallSpeed * 2.2,
            n.basePos.z * (1 + aiDeathP * 0.9),
          );
          n.mat.color.set(flickerRed ? '#ff3b47' : '#e879f9');
          n.mat.opacity = Math.max(0, 1 - aiDeathP * 1.15);
        });
      } else {
        aiGroup.visible = false;
        aiLight.intensity = 0;
      }

      // ---- 4. VHS RENTAL SHOPS MATERIALIZING (12.0s -> 16.5s) ----
      const vhsP = THREE.MathUtils.clamp((t - 11.8) / 2.6, 0, 1);
      if (vhsP > 0) {
        vhsGroup.visible = true;
        // Rise smoothly into clear center viewport above bottom HUD
        vhsGroup.position.y = -0.8 - (1 - vhsP) * 2.2;
        vhsWarmLight.intensity = vhsP * 5.2;

        buildingMaterials.forEach((m) => {
          const mat = m as THREE.Material & { wireframe?: boolean; opacity: number };
          if (mat.wireframe) {
            // Wireframe scan strong during materialization, fades once solid
            mat.opacity = vhsP < 0.7 ? vhsP * 1.1 : Math.max(0.08, (1 - vhsP) * 2.2);
          } else {
            mat.opacity = Math.min(1, vhsP * 1.25);
          }
        });

        vhsTapes.forEach((tp, idx) => {
          tp.group.position.y = tp.basePos.y + Math.sin(t * 2.2 + idx) * 0.18;
          tp.group.rotation.y += dt * tp.rotSpeed;
          tp.group.rotation.x = Math.sin(t * 1.3 + idx) * 0.25;
        });
      } else {
        vhsGroup.visible = false;
        vhsWarmLight.intensity = 0;
      }

      // ---- CAMERA CHOREOGRAPHY ----
      stars.rotation.y += dt * 0.04;
      if (t < 4.0) {
        // Approach Cronos-97 core
        const p = t / 4.0;
        camera.position.set(Math.sin(p * 1.1) * 3.2, 2.8 - p * 0.5, 11.5 - p * 3.2);
        camera.lookAt(0, 1.4, -1.8);
      } else if (t < 8.0) {
        // Orbit around dissolving smartphones
        const p = (t - 4.0) / 4.0;
        const a = 0.6 + p * 1.6;
        camera.position.set(Math.sin(a) * 9.5, 2.5 + Math.sin(p * Math.PI) * 1.0, Math.cos(a) * 9.5);
        camera.lookAt(0, 1.2, 0);
      } else if (t < 12.0) {
        // Tilt up toward dying AI neural core
        const p = (t - 8.0) / 4.0;
        camera.position.set(Math.sin(p * 1.5) * 4.2, 3.8 + p * 1.1, 7.6 - p * 1.0);
        camera.lookAt(0, 3.8 - p * 0.8, -1.5);
      } else {
        // Pull back & frame materializing 1997 VHS rental stores clearly above HUD
        const p = Math.min(1, (t - 12.0) / 3.5);
        const gentleOrbit = Math.sin((t - 12.0) * 0.35) * 2.0;
        camera.position.set(gentleOrbit, 1.4 + p * 0.4, 11.2 + p * 1.0);
        camera.lookAt(0, 0.85, 2.0);
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      starGeo.dispose();
      starMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      baseMat.dispose();
      shockMat.dispose();
      phoneBodyGeo.dispose();
      phoneScreenGeo.dispose();
      phoneScreenTex.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      aiShellGeo.dispose();
      aiShellMat.dispose();
      aiEyeMat.dispose();
      nodeGeo.dispose();
      synapseGeo.dispose();
      synapseMat.dispose();
      vhsSignTex.dispose();
      vhsWindowTex.dispose();
      vhsTapeTex.dispose();
      tapeGeo.dispose();
      labelGeo.dispose();
      buildingMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  const currentPhase = PHASES[phaseIdx] ?? PHASES[0];

  function jumpToPhase(phase: PhaseInfo) {
    const targetT = phase.id === 3 ? phase.start + 1.8 : phase.start + 0.4;
    timeRef.current = targetT;
    setPhaseIdx(phase.id);
    setProgress(Math.round((Math.min(targetT, INTRO_DURATION) / INTRO_DURATION) * 100));
    const yr =
      targetT < 1.2
        ? 2026
        : targetT >= 13.5
          ? 1997
          : Math.round(2026 - ((targetT - 1.2) / (13.5 - 1.2)) * 29);
    setDisplayYear(yr);
    setFinished(false);
  }

  return (
    <div className="rb-intro-overlay" role="dialog" aria-label="Introdução 3D do Rollback">
      {webglError ? (
        <div className="rb-intro-fallback">
          <h2>CRONOS-97 // ROLLBACK 2026 → 1997</h2>
          <p>WebGL indisponível neste navegador.</p>
          <Button onClick={onComplete}>Entrar no Rollback →</Button>
        </div>
      ) : (
        <div ref={mountRef} className="rb-intro-canvas-mount" />
      )}

      <div className="rb-crt-scanlines" aria-hidden="true" />

      {/* Top HUD */}
      <div className="rb-intro-hud-top">
        <div className="rb-intro-brand">
          <Badge variant="cyan">PROJETO CRONOS-97 // INTRO 3D</Badge>
          <div className="rb-intro-year" aria-live="polite">
            ANO: <span className={displayYear === 1997 ? 'rb-year-1997' : ''}>{displayYear}</span>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={onComplete}>
          Pular Intro [ESC]
        </Button>
      </div>

      {/* Bottom Cinematic Subtitle + Controls */}
      <div className="rb-intro-hud-bottom">
        <div className="rb-intro-phases">
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`rb-intro-phase-btn ${phaseIdx === p.id ? 'is-active' : ''}`}
              onClick={() => jumpToPhase(p)}
            >
              {p.tag}
            </button>
          ))}
        </div>

        <div className="rb-intro-caption-box">
          <div className="rb-intro-caption-title">{currentPhase.title}</div>
          <div className="rb-intro-caption-sub">{currentPhase.subtitle}</div>
          <div className="rb-intro-progress-track">
            <div className="rb-intro-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="rb-intro-cta">
          {finished ? (
            <Button onClick={onComplete}>Entrar em 1997 →</Button>
          ) : (
            <span className="rb-intro-hint">Clique nas fases acima para navegar ou ESC para pular</span>
          )}
        </div>
      </div>
    </div>
  );
}
