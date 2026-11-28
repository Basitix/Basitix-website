import * as THREE from 'three';

export type CoreId = 'logic' | 'memory' | 'comms' | 'canvas' | 'input' | 'flow' | 'pulse';

interface LobeSpec {
  id: CoreId;
  center: [number, number, number];
  radii: [number, number, number];
  hexPos: [number, number, number];
  freq: number;
}

const LOBES: LobeSpec[] = [
  { id: 'logic',  center: [0.64, 0.26, 0.16],   radii: [0.68, 0.54, 0.58], hexPos: [0, 1.38, 0],       freq: 4.5 },
  { id: 'memory', center: [0.06, 0.04, 0.0],    radii: [0.42, 0.32, 0.36], hexPos: [1.20, 0.69, 0],    freq: 3.8 },
  { id: 'comms',  center: [0.12, -0.24, 0.38],  radii: [0.62, 0.38, 0.48], hexPos: [1.20, -0.69, 0],   freq: 4.2 },
  { id: 'canvas', center: [-0.82, 0.04, 0.06],  radii: [0.50, 0.44, 0.50], hexPos: [0, -1.38, 0],      freq: 4.8 },
  { id: 'input',  center: [-0.22, 0.50, 0.14],  radii: [0.66, 0.48, 0.56], hexPos: [-1.20, -0.69, 0],  freq: 4.4 },
  { id: 'flow',   center: [-0.62, -0.54, 0.10], radii: [0.44, 0.34, 0.42], hexPos: [-1.20, 0.69, 0],   freq: 6.5 },
  { id: 'pulse',  center: [-0.08, -0.84, 0.0],  radii: [0.22, 0.44, 0.24], hexPos: [0, 0, 0],          freq: 3.2 },
];

const SYNAPSE_PAIRS: [number, number][] = [
  [0, 1], [0, 2], [0, 4], [0, 6],
  [1, 2], [1, 4], [1, 6],
  [2, 3], [2, 5], [2, 6],
  [3, 4], [3, 5], [3, 6],
  [4, 6], [5, 6],
];

export interface Brain3DController {
  setActiveCore: (id: CoreId) => void;
  setMorphProgress: (t: number) => void;
  setPaused: (paused: boolean) => void;
  setPointerOffset: (nx: number, ny: number) => void;
}

export function mountBrain3D(
  canvas: HTMLCanvasElement,
  initialCore: CoreId = 'logic',
  onSelectCore?: (id: CoreId) => void
): Brain3DController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0.05, 4.75);

  // Studio 3-point lighting for sculptural obsidian-glass depth
  const ambientLight = new THREE.AmbientLight(0x94a8d0, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xf7f8f8, 2.2);
  keyLight.position.set(3.5, 4.0, 3.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff7a18, 1.65);
  rimLight.position.set(-3.2, -1.8, -2.5);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0x8b75ff, 1.2, 10);
  fillLight.position.set(0, 2.2, 2.5);
  scene.add(fillLight);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // 1. Build 7 Sculptural Obsidian-Glass Anatomical Lobe Meshes + Geodesic Neural Lattices
  interface LobeObject {
    spec: LobeSpec;
    group: THREE.Group;
    glassMesh: THREE.Mesh;
    glassMat: THREE.MeshPhongMaterial;
    wireSegments: THREE.LineSegments;
    wireMat: THREE.LineBasicMaterial;
    coreNode: THREE.Mesh;
    coreMat: THREE.MeshBasicMaterial;
    ringMesh: THREE.Mesh;
    ringMat: THREE.MeshBasicMaterial;
  }

  const lobeObjects: LobeObject[] = LOBES.map((spec) => {
    const group = new THREE.Group();
    group.position.set(spec.center[0], spec.center[1], spec.center[2]);

    // Deform icosahedron with organic cortical gyral folds
    const geom = new THREE.IcosahedronGeometry(1, 3);
    const pos = geom.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const gyri =
        Math.sin(v.x * spec.freq + v.y * 3.2) *
        Math.cos(v.y * spec.freq - v.z * 2.8) *
        0.085;
      const s = 1 + gyri;
      pos.setXYZ(
        i,
        v.x * spec.radii[0] * s,
        v.y * spec.radii[1] * s,
        v.z * spec.radii[2] * s
      );
    }
    geom.computeVertexNormals();

    // Dark obsidian-glass volume material
    const glassMat = new THREE.MeshPhongMaterial({
      color: 0x101726,
      emissive: 0x0a0e18,
      specular: 0xd8e2f8,
      shininess: 68,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(geom, glassMat);
    glassMesh.userData = { coreId: spec.id };
    group.add(glassMesh);

    // Crisp geodesic neural wireframe shell
    const wireGeom = new THREE.WireframeGeometry(geom);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x5c687e,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const wireSegments = new THREE.LineSegments(wireGeom, wireMat);
    group.add(wireSegments);

    // Inner glowing Core nucleus sphere + orbital halo ring
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x8a93a6,
      transparent: true,
      opacity: 0.9,
    });
    const coreNode = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), coreMat);
    group.add(coreNode);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff7a18,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
    });
    const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.11, 0.13, 32), ringMat);
    group.add(ringMesh);

    rootGroup.add(group);
    return {
      spec,
      group,
      glassMesh,
      glassMat,
      wireSegments,
      wireMat,
      coreNode,
      coreMat,
      ringMesh,
      ringMat,
    };
  });

  // 2. Outer Studio Point-Cloud Halo (1,800 fine cortical dust points)
  let seed = 918273;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const PARTICLE_COUNT = 1800;
  const basePositions = new Float32Array(PARTICLE_COUNT * 3);
  const morphPositions = new Float32Array(PARTICLE_COUNT * 3);
  const livePositions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const lobeIndices = new Uint8Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const lobeIdx = i % LOBES.length;
    const lobe = LOBES[lobeIdx];
    lobeIndices[i] = lobeIdx;

    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);
    const shell = 0.96 + 0.14 * rand();

    const nx = Math.sin(v) * Math.cos(u);
    const ny = Math.sin(v) * Math.sin(u);
    const nz = Math.cos(v);

    const bx = lobe.center[0] + nx * lobe.radii[0] * shell;
    const by = lobe.center[1] + ny * lobe.radii[1] * shell;
    const bz = lobe.center[2] + nz * lobe.radii[2] * shell;

    basePositions[i * 3] = bx;
    basePositions[i * 3 + 1] = by;
    basePositions[i * 3 + 2] = bz;

    livePositions[i * 3] = bx;
    livePositions[i * 3 + 1] = by;
    livePositions[i * 3 + 2] = bz;

    const cr = (lobe.id === 'pulse' ? 0.18 : 0.12) * Math.pow(rand(), 0.5);
    morphPositions[i * 3] = lobe.hexPos[0] + nx * cr;
    morphPositions[i * 3 + 1] = lobe.hexPos[1] + ny * cr;
    morphPositions[i * 3 + 2] = lobe.hexPos[2] + nz * cr * 0.3;
  }

  const ptGeom = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(livePositions, 3);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  ptGeom.setAttribute('position', posAttr);
  ptGeom.setAttribute('color', colAttr);

  const ptMat = new THREE.PointsMaterial({
    size: 0.032,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const pointsMesh = new THREE.Points(ptGeom, ptMat);
  rootGroup.add(pointsMesh);

  // 3. Synaptic Bridge Lines + Traveling Light Pulse Beads between the 7 Cores
  const filamentBase = new Float32Array(SYNAPSE_PAIRS.length * 6);
  const filamentMorph = new Float32Array(SYNAPSE_PAIRS.length * 6);
  const filamentLive = new Float32Array(SYNAPSE_PAIRS.length * 6);
  const filamentColors = new Float32Array(SYNAPSE_PAIRS.length * 6);

  SYNAPSE_PAIRS.forEach(([aIdx, bIdx], idx) => {
    const a = LOBES[aIdx];
    const b = LOBES[bIdx];
    const offset = idx * 6;
    filamentBase[offset] = a.center[0];
    filamentBase[offset + 1] = a.center[1];
    filamentBase[offset + 2] = a.center[2];
    filamentBase[offset + 3] = b.center[0];
    filamentBase[offset + 4] = b.center[1];
    filamentBase[offset + 5] = b.center[2];

    filamentMorph[offset] = a.hexPos[0];
    filamentMorph[offset + 1] = a.hexPos[1];
    filamentMorph[offset + 2] = a.hexPos[2];
    filamentMorph[offset + 3] = b.hexPos[0];
    filamentMorph[offset + 4] = b.hexPos[1];
    filamentMorph[offset + 5] = b.hexPos[2];

    for (let k = 0; k < 6; k++) {
      filamentLive[offset + k] = filamentBase[offset + k];
    }
  });

  const filamentGeom = new THREE.BufferGeometry();
  const filamentPosAttr = new THREE.BufferAttribute(filamentLive, 3);
  const filamentColAttr = new THREE.BufferAttribute(filamentColors, 3);
  filamentGeom.setAttribute('position', filamentPosAttr);
  filamentGeom.setAttribute('color', filamentColAttr);

  const filamentMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
  });
  const filamentLines = new THREE.LineSegments(filamentGeom, filamentMat);
  rootGroup.add(filamentLines);

  // Traveling synaptic light beads along active pathways
  const pulseBeadGeom = new THREE.SphereGeometry(0.032, 10, 10);
  const pulseBeadMat = new THREE.MeshBasicMaterial({
    color: 0xffb347,
    transparent: true,
    opacity: 0.95,
  });
  const pulseBeads = SYNAPSE_PAIRS.map(() => {
    const bead = new THREE.Mesh(pulseBeadGeom, pulseBeadMat);
    rootGroup.add(bead);
    return bead;
  });

  let activeCoreId: CoreId = initialCore;
  let morphProgress = 0;
  let isPaused = false;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let rafId = 0;

  const accentColor = new THREE.Color(0xff7a18);
  const highlightColor = new THREE.Color(0xffb347);
  const neutralBright = new THREE.Color(0xdbe3f2);
  const neutralDim = new THREE.Color(0x4a556a);

  function updateVisualState() {
    const activeIdx = LOBES.findIndex((l) => l.id === activeCoreId);

    // Update 7 Lobe Sculptural Meshes & Wireframes
    lobeObjects.forEach((obj, idx) => {
      const isSelected = idx === activeIdx;
      if (isSelected) {
        obj.glassMat.color.setHex(0x281814);
        obj.glassMat.emissive.setHex(0x662908);
        obj.glassMat.opacity = 0.78 * (1 - morphProgress * 0.65);
        obj.wireMat.color.setHex(0xff7a18);
        obj.wireMat.opacity = 0.74 * (1 - morphProgress * 0.45);
        obj.coreMat.color.setHex(0xffb347);
        obj.coreNode.scale.setScalar(1.55);
        obj.ringMat.opacity = 0.85;
      } else {
        obj.glassMat.color.setHex(0x101726);
        obj.glassMat.emissive.setHex(0x070a12);
        obj.glassMat.opacity = 0.52 * (1 - morphProgress * 0.75);
        obj.wireMat.color.setHex(0x6e7b94);
        obj.wireMat.opacity = 0.22 * (1 - morphProgress * 0.6);
        obj.coreMat.color.setHex(0x9aa6bc);
        obj.coreNode.scale.setScalar(1.0);
        obj.ringMat.opacity = 0.16;
      }
    });

    // Update outer point-cloud halo
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const lIdx = lobeIndices[i];
      const c = lIdx === activeIdx ? highlightColor : neutralBright;
      const factor = lIdx === activeIdx ? 1.0 : 0.45;
      colors[i * 3] = c.r * factor;
      colors[i * 3 + 1] = c.g * factor;
      colors[i * 3 + 2] = c.b * factor;
    }
    colAttr.needsUpdate = true;

    // Update synaptic bridge colors
    SYNAPSE_PAIRS.forEach(([aIdx, bIdx], idx) => {
      const isConnected = aIdx === activeIdx || bIdx === activeIdx;
      const c = isConnected ? accentColor : neutralDim;
      const offset = idx * 6;
      filamentColors[offset] = c.r;
      filamentColors[offset + 1] = c.g;
      filamentColors[offset + 2] = c.b;
      filamentColors[offset + 3] = c.r;
      filamentColors[offset + 4] = c.g;
      filamentColors[offset + 5] = c.b;
      pulseBeads[idx].visible = isConnected;
    });
    filamentColAttr.needsUpdate = true;
  }

  function updateMorphGeometry() {
    const t = morphProgress;
    const smooth = t * t * (3 - 2 * t);

    // Move 7 lobe groups from anatomical 3D positions to symmetrical hexagonal constellation
    lobeObjects.forEach((obj) => {
      const { center, hexPos } = obj.spec;
      obj.group.position.set(
        center[0] + (hexPos[0] - center[0]) * smooth,
        center[1] + (hexPos[1] - center[1]) * smooth,
        center[2] + (hexPos[2] - center[2]) * smooth
      );
      const shrink = Math.max(0.22, 1 - smooth * 0.78);
      obj.glassMesh.scale.setScalar(shrink);
      obj.wireSegments.scale.setScalar(shrink);
    });

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      livePositions[i] = basePositions[i] + (morphPositions[i] - basePositions[i]) * smooth;
    }
    posAttr.needsUpdate = true;

    for (let i = 0; i < filamentLive.length; i++) {
      filamentLive[i] = filamentBase[i] + (filamentMorph[i] - filamentBase[i]) * smooth;
    }
    filamentPosAttr.needsUpdate = true;
    updateVisualState();
  }

  // Interactive 3D Raycasting on click/tap
  const raycaster = new THREE.Raycaster();
  const ndcPointer = new THREE.Vector2();
  const pickTargets = lobeObjects.map((o) => o.glassMesh);

  canvas.addEventListener('click', (e) => {
    if (!onSelectCore) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    ndcPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndcPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndcPointer, camera);
    const hits = raycaster.intersectObjects(pickTargets, false);
    if (hits.length > 0) {
      const hitCore = hits[0].object.userData?.coreId as CoreId | undefined;
      if (hitCore) onSelectCore(hitCore);
    }
  });

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }

  resize();
  updateVisualState();
  window.addEventListener('resize', resize, { passive: true });

  let lastTime = performance.now();
  let elapsed = 0;

  function tick(now: number) {
    if (isPaused) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += dt;

    smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, dt * 5);
    smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, dt * 5);

    // Weighted studio rotation + pointer parallax
    rootGroup.rotation.y =
      Math.sin(elapsed * 0.28) * 0.34 * (1 - morphProgress) + smoothPointerX * 0.28;
    rootGroup.rotation.x =
      morphProgress * -0.25 +
      Math.cos(elapsed * 0.2) * 0.08 * (1 - morphProgress) +
      smoothPointerY * 0.18;

    // Animate traveling synaptic beads along active pathways
    SYNAPSE_PAIRS.forEach((_, idx) => {
      const bead = pulseBeads[idx];
      if (!bead.visible) return;
      const offset = idx * 6;
      const phase = (elapsed * 0.75 + idx * 0.23) % 1;
      bead.position.set(
        filamentLive[offset] + (filamentLive[offset + 3] - filamentLive[offset]) * phase,
        filamentLive[offset + 1] + (filamentLive[offset + 4] - filamentLive[offset + 1]) * phase,
        filamentLive[offset + 2] + (filamentLive[offset + 5] - filamentLive[offset + 2]) * phase
      );
    });

    // Billboard orbital rings toward camera
    lobeObjects.forEach((obj) => {
      obj.ringMesh.lookAt(camera.position);
    });

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(tick);
  }

  rafId = window.requestAnimationFrame(tick);

  return {
    setActiveCore(id: CoreId) {
      if (activeCoreId === id) return;
      activeCoreId = id;
      updateVisualState();
      if (isPaused) renderer.render(scene, camera);
    },
    setMorphProgress(t: number) {
      const clamped = Math.max(0, Math.min(1, t));
      if (Math.abs(clamped - morphProgress) < 0.002) return;
      morphProgress = clamped;
      updateMorphGeometry();
      if (isPaused) renderer.render(scene, camera);
    },
    setPaused(nextPaused: boolean) {
      if (isPaused === nextPaused) return;
      isPaused = nextPaused;
      if (!isPaused) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    },
    setPointerOffset(nx: number, ny: number) {
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));
    },
  };
}
