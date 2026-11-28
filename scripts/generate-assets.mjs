import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const imagesDir = path.join(publicDir, 'images');

fs.mkdirSync(imagesDir, { recursive: true });

// 1. Minimal Studio Brand Symbol SVG (symbol only for favicons)
const symbolSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="#0A0D14"/>
  <g fill="none" stroke="#F7F8F8" stroke-width="2" stroke-linejoin="round" stroke-opacity="0.72">
    <polygon points="32,10 51,21 51,43 32,54 13,43 13,21"/>
    <line x1="32" y1="10" x2="32" y2="32" stroke-opacity="0.35"/>
    <line x1="51" y1="21" x2="32" y2="32" stroke-opacity="0.35"/>
    <line x1="51" y1="43" x2="32" y2="32" stroke-opacity="0.35"/>
    <line x1="32" y1="54" x2="32" y2="32" stroke-opacity="0.35"/>
    <line x1="13" y1="43" x2="32" y2="32" stroke-opacity="0.35"/>
    <line x1="13" y1="21" x2="32" y2="32" stroke-opacity="0.35"/>
  </g>
  <circle cx="32" cy="10" r="2.8" fill="#F7F8F8"/>
  <circle cx="51" cy="21" r="2.8" fill="#F7F8F8"/>
  <circle cx="51" cy="43" r="2.8" fill="#F7F8F8"/>
  <circle cx="32" cy="54" r="2.8" fill="#F7F8F8"/>
  <circle cx="13" cy="43" r="2.8" fill="#F7F8F8"/>
  <circle cx="13" cy="21" r="2.8" fill="#F7F8F8"/>
  <circle cx="32" cy="32" r="4.6" fill="#ff7a18"/>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), symbolSvg, 'utf8');

const faviconSizes = [
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
];

for (const [filename, size] of faviconSizes) {
  await sharp(Buffer.from(symbolSvg))
    .resize(size, size)
    .png()
    .toFile(path.join(publicDir, filename));
}

// 2. Sculptural Dark-Glass & Fine Studio Point-Cloud Brain (1200x1000, zero wireframe mesh, zero embedded text)
function buildSculpturalBrainSvg() {
  const width = 1200;
  const height = 1000;
  const cx = 600;
  const cy = 480;

  // Deterministic PRNG for studio point-cloud & sulci contour shading
  let seed = 42197;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Anatomical lobe ellipsoids in normalized brain coordinates
  const lobes = [
    // Prefrontal / Frontal cortex (right-anterior)
    { id: 'logic', x: 0.34, y: -0.14, z: 0.12, rx: 0.46, ry: 0.38, rz: 0.42, freq: 11.5 },
    // Parietal lobe (top-posterior)
    { id: 'input', x: -0.14, y: -0.28, z: 0.10, rx: 0.42, ry: 0.32, rz: 0.40, freq: 12.0 },
    // Occipital lobe (far posterior-left)
    { id: 'canvas', x: -0.52, y: -0.02, z: 0.05, rx: 0.30, ry: 0.28, rz: 0.34, freq: 13.0 },
    // Temporal lobe (mid-lower lateral)
    { id: 'comms', x: 0.04, y: 0.12, z: 0.24, rx: 0.40, ry: 0.24, rz: 0.34, freq: 10.5 },
    // Hippocampus / deep limbic core (inner central)
    { id: 'memory', x: 0.02, y: -0.02, z: 0.0, rx: 0.26, ry: 0.18, rz: 0.22, freq: 8.0 },
    // Cerebellum (lower posterior, fine folia striations)
    { id: 'flow', x: -0.38, y: 0.34, z: 0.08, rx: 0.26, ry: 0.20, rz: 0.28, freq: 22.0 },
    // Brainstem (inferior central pillar)
    { id: 'pulse', x: -0.06, y: 0.50, z: -0.04, rx: 0.13, ry: 0.28, rz: 0.16, freq: 7.0 },
  ];

  const points = [];
  const scaleX = 430;
  const scaleY = 390;

  // Generate 4,200 surface & volumetric dark-glass points across anatomical regions
  for (let i = 0; i < 4200; i++) {
    const lobe = lobes[i % lobes.length];
    // Sample point on/near ellipsoid surface
    const u = rand() * Math.PI * 2;
    const v = Math.acos(2 * rand() - 1);
    const shell = 0.78 + 0.24 * Math.pow(rand(), 0.35);

    const nx = Math.sin(v) * Math.cos(u);
    const ny = Math.sin(v) * Math.sin(u);
    const nz = Math.cos(v);

    // Gyral/sulcal surface modulation (organic cortical folds)
    const gyri =
      Math.sin((nx * lobe.freq + ny * 6.5) * 1.4) *
      Math.cos((ny * lobe.freq - nz * 5.2) * 1.2);
    const disp = 1 + gyri * 0.055;

    const px = lobe.x + nx * lobe.rx * shell * disp;
    const py = lobe.y + ny * lobe.ry * shell * disp;
    const pz = lobe.z + nz * lobe.rz * shell * disp;

    // Studio key light from upper-right-front + soft rim backlight
    const lx = 0.62;
    const ly = -0.58;
    const lz = 0.52;
    const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
    const rim = Math.pow(1 - Math.abs(nz), 2.1);
    const sulciHighlight = Math.max(0, gyri);

    const intensity = Math.min(
      1,
      0.12 + ndotl * 0.52 + rim * 0.44 + sulciHighlight * 0.18
    );

    const sx = cx + px * scaleX;
    const sy = cy + py * scaleY;

    const r = 0.85 + rim * 1.35 + ndotl * 0.9;
    const alpha = +(0.12 + intensity * 0.72).toFixed(3);

    // Subtle warm silver-ivory highlights on rim, cool slate in deep sulci
    const color =
      intensity > 0.74
        ? '#F7F8F8'
        : intensity > 0.46
          ? '#C4CDDF'
          : '#69758C';

    points.push({ sx, sy, pz, r: +r.toFixed(2), alpha, color });
  }

  // Sort back-to-front by z depth
  points.sort((a, b) => a.pz - b.pz);

  // Build organic cortical contour ribbons (gyral light ridges)
  const ribbons = [];
  for (let rIdx = 0; rIdx < 36; rIdx++) {
    const lobe = lobes[rIdx % 6];
    const baseAngle = (rIdx / 36) * Math.PI * 2;
    const pts = [];
    for (let step = 0; step <= 28; step++) {
      const t = step / 28;
      const theta = baseAngle + (t - 0.5) * 1.65;
      const phi = 0.35 + t * 1.15;
      const wave = Math.sin(t * Math.PI * 3 + rIdx) * 0.04;
      const x =
        cx +
        (lobe.x + Math.cos(theta) * Math.sin(phi) * (lobe.rx + wave)) * scaleX;
      const y =
        cy +
        (lobe.y + Math.sin(theta) * Math.sin(phi) * (lobe.ry + wave)) * scaleY;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const opacity = (0.06 + (rIdx % 5) * 0.028).toFixed(3);
    ribbons.push(
      `<polyline points="${pts.join(' ')}" fill="none" stroke="#C4CDDF" stroke-width="1.1" stroke-linecap="round" stroke-opacity="${opacity}"/>`
    );
  }

  const circlesSvg = points
    .map(
      (p) =>
        `<circle cx="${p.sx.toFixed(1)}" cy="${p.sy.toFixed(1)}" r="${p.r}" fill="${p.color}" fill-opacity="${p.alpha}"/>`
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <radialGradient id="studioAmbient" cx="54%" cy="44%" r="48%">
      <stop offset="0%" stop-color="#1C2336" stop-opacity="0.65"/>
      <stop offset="60%" stop-color="#10141F" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0A0D14" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glassShell" cx="62%" cy="34%" r="54%">
      <stop offset="0%" stop-color="#F7F8F8" stop-opacity="0.11"/>
      <stop offset="55%" stop-color="#737E96" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#0A0D14" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="rimSheen" cx="68%" cy="28%" r="44%">
      <stop offset="0%" stop-color="#F7F8F8" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#A8B2C6" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#0A0D14" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Seamless studio near-black background (#0A0D14) -->
  <rect width="${width}" height="${height}" fill="#0A0D14"/>
  <circle cx="${cx}" cy="${cy}" r="450" fill="url(#studioAmbient)"/>

  <!-- Sculptural dark-glass inner volume -->
  <g>
    <ellipse cx="640" cy="435" rx="310" ry="235" fill="url(#glassShell)"/>
    <ellipse cx="520" cy="420" rx="280" ry="220" fill="url(#glassShell)"/>
    <ellipse cx="435" cy="610" rx="135" ry="95" fill="url(#glassShell)"/>
    <ellipse cx="575" cy="680" rx="64" ry="125" fill="url(#glassShell)"/>
    <ellipse cx="670" cy="390" rx="275" ry="205" fill="url(#rimSheen)"/>
  </g>

  <!-- Subtle cortical contour folds -->
  <g>
    ${ribbons.join('\n    ')}
  </g>

  <!-- Studio-lit 3D anatomical point cloud -->
  <g>
    ${circlesSvg}
  </g>
</svg>`;
}

const brainSvg = buildSculpturalBrainSvg();

await sharp(Buffer.from(brainSvg))
  .webp({ quality: 92 })
  .toFile(path.join(imagesDir, 'basitix-brain-architecture.webp'));

await sharp(Buffer.from(brainSvg))
  .avif({ quality: 82 })
  .toFile(path.join(imagesDir, 'basitix-brain-architecture.avif'));

// 3. High-Detail Studio Product UI Previews (no embedded untranslatable text, refined glass & hairlines)
function makeProductPreview(blocksSvg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
    <defs>
      <linearGradient id="glassSurface" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#181F30"/>
        <stop offset="100%" stop-color="#0F131E"/>
      </linearGradient>
      <linearGradient id="panelSurface" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#151B2A"/>
        <stop offset="100%" stop-color="#10141F"/>
      </linearGradient>
    </defs>
    <rect width="960" height="600" fill="#0D111A"/>
    <!-- Studio window frame with 1px top highlight -->
    <rect x="28" y="28" width="904" height="544" rx="12" fill="url(#glassSurface)" stroke="#232B3E" stroke-width="1"/>
    <line x1="40" y1="28.5" x2="920" y2="28.5" stroke="#F7F8F8" stroke-opacity="0.16" stroke-width="1"/>
    <!-- Window header bar -->
    <line x1="28" y1="68" x2="932" y2="68" stroke="#1E2536" stroke-width="1"/>
    <circle cx="52" cy="48" r="4" fill="#3B455E"/>
    <circle cx="68" cy="48" r="4" fill="#3B455E"/>
    <circle cx="84" cy="48" r="4" fill="#3B455E"/>
    <rect x="112" y="41" width="160" height="14" rx="4" fill="#1B2233"/>
    <rect x="780" y="39" width="128" height="18" rx="5" fill="#171D2C" stroke="#283147" stroke-width="1"/>
    <!-- Navigation rail -->
    <line x1="196" y1="68" x2="196" y2="572" stroke="#1E2536" stroke-width="1"/>
    <rect x="44" y="88" width="136" height="28" rx="6" fill="#1C2336" stroke="#2D3750" stroke-width="1"/>
    <circle cx="58" cy="102" r="4" fill="#ff7a18"/>
    <rect x="70" y="98" width="84" height="8" rx="3" fill="#C4CDDF" fill-opacity="0.65"/>
    <rect x="44" y="132" width="112" height="10" rx="3" fill="#252E42"/>
    <rect x="44" y="156" width="124" height="10" rx="3" fill="#252E42"/>
    <rect x="44" y="180" width="96" height="10" rx="3" fill="#252E42"/>
    <rect x="44" y="204" width="118" height="10" rx="3" fill="#252E42"/>
    <rect x="44" y="228" width="88" height="10" rx="3" fill="#252E42"/>
    <!-- Core status footer in sidebar -->
    <line x1="44" y1="518" x2="180" y2="518" stroke="#1E2536" stroke-width="1"/>
    <circle cx="56" cy="542" r="5" fill="#737E96"/>
    <rect x="70" y="538" width="76" height="8" rx="3" fill="#252E42"/>
    <!-- Main workspace -->
    ${blocksSvg}
  </svg>`;
}

const previews = [
  [
    'basitix-crm-preview.webp',
    `
      <!-- 3 Metric tiles -->
      <rect x="220" y="88" width="218" height="88" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="238" y="106" width="72" height="8" rx="3" fill="#525D75"/>
      <rect x="238" y="126" width="116" height="18" rx="4" fill="#F7F8F8" fill-opacity="0.82"/>
      <rect x="238" y="154" width="160" height="6" rx="3" fill="#1E2536"/>
      <rect x="238" y="154" width="112" height="6" rx="3" fill="#A8B2C6"/>

      <rect x="454" y="88" width="218" height="88" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="472" y="106" width="84" height="8" rx="3" fill="#525D75"/>
      <rect x="472" y="126" width="98" height="18" rx="4" fill="#F7F8F8" fill-opacity="0.82"/>
      <rect x="472" y="154" width="160" height="6" rx="3" fill="#1E2536"/>
      <rect x="472" y="154" width="134" height="6" rx="3" fill="#A8B2C6"/>

      <rect x="688" y="88" width="220" height="88" rx="8" fill="url(#panelSurface)" stroke="#2D3750"/>
      <rect x="706" y="106" width="78" height="8" rx="3" fill="#525D75"/>
      <rect x="706" y="126" width="108" height="18" rx="4" fill="#F7F8F8" fill-opacity="0.9"/>
      <rect x="706" y="154" width="160" height="6" rx="3" fill="#1E2536"/>
      <rect x="706" y="154" width="128" height="6" rx="3" fill="#ff7a18"/>

      <!-- Customer Records Table -->
      <rect x="220" y="196" width="452" height="352" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="238" y="214" width="140" height="12" rx="3" fill="#737E96"/>
      <rect x="560" y="210" width="94" height="20" rx="5" fill="#1A2133" stroke="#2B344B"/>
      <line x1="220" y1="244" x2="672" y2="244" stroke="#1E2536"/>
      <!-- Table rows -->
      <g>
        <rect x="236" y="258" width="420" height="38" rx="6" fill="#182032" stroke="#2D3750"/>
        <circle cx="256" cy="277" r="7" fill="#ff7a18" fill-opacity="0.85"/>
        <rect x="274" y="272" width="128" height="10" rx="3" fill="#F7F8F8" fill-opacity="0.85"/>
        <rect x="430" y="272" width="84" height="10" rx="3" fill="#737E96"/>
        <rect x="576" y="269" width="64" height="16" rx="4" fill="#232B3E"/>

        <rect x="236" y="308" width="420" height="38" rx="6" fill="#121724"/>
        <circle cx="256" cy="327" r="7" fill="#3B455E"/>
        <rect x="274" y="322" width="144" height="10" rx="3" fill="#C4CDDF" fill-opacity="0.7"/>
        <rect x="430" y="322" width="96" height="10" rx="3" fill="#525D75"/>
        <rect x="576" y="319" width="64" height="16" rx="4" fill="#1B2233"/>

        <rect x="236" y="358" width="420" height="38" rx="6" fill="#121724"/>
        <circle cx="256" cy="377" r="7" fill="#3B455E"/>
        <rect x="274" y="372" width="116" height="10" rx="3" fill="#C4CDDF" fill-opacity="0.7"/>
        <rect x="430" y="372" width="76" height="10" rx="3" fill="#525D75"/>
        <rect x="576" y="369" width="64" height="16" rx="4" fill="#1B2233"/>

        <rect x="236" y="408" width="420" height="38" rx="6" fill="#121724"/>
        <circle cx="256" cy="427" r="7" fill="#3B455E"/>
        <rect x="274" y="422" width="136" height="10" rx="3" fill="#C4CDDF" fill-opacity="0.7"/>
        <rect x="430" y="422" width="90" height="10" rx="3" fill="#525D75"/>
        <rect x="576" y="419" width="64" height="16" rx="4" fill="#1B2233"/>

        <rect x="236" y="458" width="420" height="38" rx="6" fill="#121724"/>
        <circle cx="256" cy="477" r="7" fill="#3B455E"/>
        <rect x="274" y="472" width="122" height="10" rx="3" fill="#C4CDDF" fill-opacity="0.7"/>
        <rect x="430" y="472" width="82" height="10" rx="3" fill="#525D75"/>
        <rect x="576" y="469" width="64" height="16" rx="4" fill="#1B2233"/>
      </g>

      <!-- Live Conversation Inspector Rail -->
      <rect x="688" y="196" width="220" height="352" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="706" y="214" width="110" height="10" rx="3" fill="#737E96"/>
      <line x1="688" y1="244" x2="908" y2="244" stroke="#1E2536"/>
      <rect x="706" y="262" width="156" height="52" rx="8" fill="#182032" stroke="#283147"/>
      <rect x="720" y="276" width="120" height="8" rx="3" fill="#C4CDDF" fill-opacity="0.75"/>
      <rect x="720" y="292" width="92" height="8" rx="3" fill="#737E96"/>

      <rect x="734" y="330" width="156" height="56" rx="8" fill="#1E263A" stroke="#34405E"/>
      <rect x="748" y="344" width="124" height="8" rx="3" fill="#F7F8F8" fill-opacity="0.88"/>
      <rect x="748" y="360" width="104" height="8" rx="3" fill="#A8B2C6"/>

      <rect x="706" y="402" width="156" height="48" rx="8" fill="#182032" stroke="#283147"/>
      <rect x="720" y="416" width="112" height="8" rx="3" fill="#C4CDDF" fill-opacity="0.75"/>
      <rect x="720" y="432" width="76" height="8" rx="3" fill="#737E96"/>

      <rect x="706" y="498" width="184" height="32" rx="6" fill="#121724" stroke="#283147"/>
    `,
  ],
  [
    'basitix-git-preview.webp',
    `
      <!-- Top repository bar -->
      <rect x="220" y="88" width="688" height="52" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="240" y="106" width="116" height="16" rx="4" fill="#1C2336" stroke="#2D3750"/>
      <rect x="372" y="108" width="164" height="12" rx="3" fill="#525D75"/>
      <rect x="784" y="102" width="104" height="24" rx="6" fill="#F7F8F8" fill-opacity="0.9"/>

      <!-- Commit Graph Panel -->
      <rect x="220" y="156" width="290" height="392" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <line x1="262" y1="196" x2="262" y2="510" stroke="#737E96" stroke-width="2"/>
      <path d="M262 248 C298 248, 298 296, 298 344 C298 392, 262 392, 262 436" fill="none" stroke="#ff7a18" stroke-width="2"/>
      <circle cx="262" cy="204" r="6" fill="#F7F8F8"/>
      <circle cx="262" cy="248" r="6" fill="#A8B2C6"/>
      <circle cx="298" cy="316" r="6" fill="#ff7a18"/>
      <circle cx="298" cy="368" r="6" fill="#ff7a18"/>
      <circle cx="262" cy="436" r="6" fill="#F7F8F8"/>
      <circle cx="262" cy="492" r="6" fill="#737E96"/>

      <rect x="324" y="196" width="156" height="16" rx="4" fill="#1C2336"/>
      <rect x="324" y="240" width="142" height="16" rx="4" fill="#181E2E"/>
      <rect x="324" y="308" width="162" height="16" rx="4" fill="#1F273B" stroke="#ff7a18" stroke-opacity="0.5"/>
      <rect x="324" y="360" width="148" height="16" rx="4" fill="#1C2336"/>
      <rect x="324" y="428" width="138" height="16" rx="4" fill="#181E2E"/>
      <rect x="324" y="484" width="128" height="16" rx="4" fill="#181E2E"/>

      <!-- Code Diff Split View -->
      <rect x="526" y="156" width="382" height="392" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="546" y="176" width="180" height="10" rx="3" fill="#737E96"/>
      <line x1="526" y1="202" x2="908" y2="202" stroke="#1E2536"/>

      <rect x="544" y="220" width="346" height="24" rx="4" fill="#151C2C"/>
      <rect x="560" y="228" width="190" height="8" rx="3" fill="#525D75"/>

      <rect x="544" y="252" width="346" height="26" rx="4" fill="#10B981" fill-opacity="0.12" stroke="#10B981" stroke-opacity="0.3"/>
      <rect x="560" y="261" width="240" height="8" rx="3" fill="#A8B2C6"/>

      <rect x="544" y="284" width="346" height="26" rx="4" fill="#10B981" fill-opacity="0.12" stroke="#10B981" stroke-opacity="0.3"/>
      <rect x="560" y="293" width="210" height="8" rx="3" fill="#A8B2C6"/>

      <rect x="544" y="316" width="346" height="26" rx="4" fill="#EF4444" fill-opacity="0.12" stroke="#EF4444" stroke-opacity="0.3"/>
      <rect x="560" y="325" width="175" height="8" rx="3" fill="#737E96"/>

      <rect x="544" y="352" width="346" height="24" rx="4" fill="#151C2C"/>
      <rect x="560" y="360" width="230" height="8" rx="3" fill="#525D75"/>

      <rect x="544" y="384" width="346" height="24" rx="4" fill="#151C2C"/>
      <rect x="560" y="392" width="198" height="8" rx="3" fill="#525D75"/>

      <!-- Review comment card -->
      <rect x="560" y="426" width="314" height="96" rx="8" fill="#182032" stroke="#2D3750"/>
      <circle cx="580" cy="448" r="6" fill="#ff7a18"/>
      <rect x="596" y="444" width="110" height="8" rx="3" fill="#F7F8F8" fill-opacity="0.85"/>
      <rect x="580" y="468" width="260" height="8" rx="3" fill="#A8B2C6"/>
      <rect x="580" y="486" width="210" height="8" rx="3" fill="#737E96"/>
    `,
  ],
  [
    'basitix-pos-preview.webp',
    `
      <!-- Item Grid & Barcode Search -->
      <rect x="220" y="88" width="428" height="460" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="240" y="108" width="388" height="36" rx="6" fill="#121724" stroke="#2B344B"/>
      <circle cx="258" cy="126" r="5" fill="#737E96"/>
      <rect x="274" y="122" width="160" height="8" rx="3" fill="#525D75"/>

      <!-- 3x3 Hardware Inventory Cards -->
      <g>
        <rect x="240" y="162" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="254" y="176" width="92" height="48" rx="4" fill="#111624"/>
        <rect x="254" y="236" width="72" height="8" rx="3" fill="#C4CDDF"/>
        <rect x="254" y="252" width="48" height="8" rx="3" fill="#737E96"/>

        <rect x="374" y="162" width="120" height="112" rx="8" fill="#1A2236" stroke="#ff7a18" stroke-opacity="0.7"/>
        <rect x="388" y="176" width="92" height="48" rx="4" fill="#121826"/>
        <rect x="388" y="236" width="78" height="8" rx="3" fill="#F7F8F8"/>
        <rect x="388" y="252" width="52" height="8" rx="3" fill="#ff7a18"/>

        <rect x="508" y="162" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="522" y="176" width="92" height="48" rx="4" fill="#111624"/>
        <rect x="522" y="236" width="68" height="8" rx="3" fill="#C4CDDF"/>
        <rect x="522" y="252" width="44" height="8" rx="3" fill="#737E96"/>

        <rect x="240" y="288" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="254" y="302" width="92" height="48" rx="4" fill="#111624"/>
        <rect x="254" y="362" width="76" height="8" rx="3" fill="#C4CDDF"/>
        <rect x="254" y="378" width="50" height="8" rx="3" fill="#737E96"/>

        <rect x="374" y="288" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="388" y="302" width="92" height="48" rx="4" fill="#111624"/>
        <rect x="388" y="362" width="64" height="8" rx="3" fill="#C4CDDF"/>
        <rect x="388" y="378" width="48" height="8" rx="3" fill="#737E96"/>

        <rect x="508" y="288" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="522" y="302" width="92" height="48" rx="4" fill="#111624"/>
        <rect x="522" y="362" width="74" height="8" rx="3" fill="#C4CDDF"/>
        <rect x="522" y="378" width="46" height="8" rx="3" fill="#737E96"/>

        <rect x="240" y="414" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="374" y="414" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
        <rect x="508" y="414" width="120" height="112" rx="8" fill="#161D2E" stroke="#263047"/>
      </g>

      <!-- Active Receipt & Serial Ledger -->
      <rect x="664" y="88" width="244" height="460" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="684" y="110" width="120" height="12" rx="3" fill="#F7F8F8" fill-opacity="0.85"/>
      <line x1="664" y1="138" x2="908" y2="138" stroke="#1E2536"/>

      <rect x="684" y="154" width="204" height="48" rx="6" fill="#161D2E" stroke="#263047"/>
      <rect x="698" y="166" width="112" height="8" rx="3" fill="#F7F8F8" fill-opacity="0.85"/>
      <rect x="698" y="182" width="84" height="7" rx="3" fill="#737E96"/>
      <rect x="836" y="170" width="38" height="12" rx="3" fill="#A8B2C6"/>

      <rect x="684" y="214" width="204" height="48" rx="6" fill="#161D2E" stroke="#263047"/>
      <rect x="698" y="226" width="124" height="8" rx="3" fill="#C4CDDF"/>
      <rect x="698" y="242" width="76" height="7" rx="3" fill="#737E96"/>
      <rect x="836" y="230" width="38" height="12" rx="3" fill="#A8B2C6"/>

      <rect x="684" y="274" width="204" height="48" rx="6" fill="#161D2E" stroke="#263047"/>
      <rect x="698" y="286" width="98" height="8" rx="3" fill="#C4CDDF"/>
      <rect x="698" y="302" width="88" height="7" rx="3" fill="#737E96"/>
      <rect x="836" y="290" width="38" height="12" rx="3" fill="#A8B2C6"/>

      <line x1="684" y1="422" x2="888" y2="422" stroke="#1E2536"/>
      <rect x="684" y="440" width="84" height="10" rx="3" fill="#737E96"/>
      <rect x="816" y="438" width="72" height="14" rx="3" fill="#F7F8F8"/>
      <rect x="684" y="478" width="204" height="44" rx="8" fill="#F7F8F8"/>
    `,
  ],
  [
    'basitix-press-preview.webp',
    `
      <!-- Editorial Authoring Canvas -->
      <rect x="220" y="88" width="448" height="460" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="260" y="124" width="96" height="18" rx="4" fill="#1C2336" stroke="#2D3750"/>
      <rect x="260" y="160" width="312" height="24" rx="5" fill="#F7F8F8" fill-opacity="0.88"/>
      <rect x="260" y="196" width="224" height="20" rx="4" fill="#C4CDDF" fill-opacity="0.7"/>

      <rect x="260" y="238" width="368" height="10" rx="3" fill="#525D75"/>
      <rect x="260" y="258" width="348" height="10" rx="3" fill="#525D75"/>
      <rect x="260" y="278" width="360" height="10" rx="3" fill="#525D75"/>

      <!-- Media figure block inside article -->
      <rect x="260" y="310" width="368" height="128" rx="8" fill="#141A29" stroke="#2B344B"/>
      <circle cx="316" cy="374" r="24" fill="#1E263A" stroke="#ff7a18" stroke-opacity="0.6"/>
      <rect x="360" y="356" width="180" height="12" rx="3" fill="#C4CDDF"/>
      <rect x="360" y="378" width="140" height="10" rx="3" fill="#737E96"/>

      <rect x="260" y="458" width="356" height="10" rx="3" fill="#525D75"/>
      <rect x="260" y="478" width="332" height="10" rx="3" fill="#525D75"/>
      <rect x="260" y="498" width="268" height="10" rx="3" fill="#525D75"/>

      <!-- Bilingual Locale & Structured SEO Inspector -->
      <rect x="684" y="88" width="224" height="460" rx="8" fill="url(#panelSurface)" stroke="#222A3D"/>
      <rect x="704" y="110" width="88" height="24" rx="6" fill="#1C2336" stroke="#ff7a18" stroke-opacity="0.6"/>
      <rect x="800" y="110" width="88" height="24" rx="6" fill="#141A29" stroke="#263047"/>
      <line x1="684" y1="152" x2="908" y2="152" stroke="#1E2536"/>

      <rect x="704" y="172" width="184" height="68" rx="6" fill="#151C2C" stroke="#242D42"/>
      <rect x="718" y="188" width="84" height="8" rx="3" fill="#737E96"/>
      <rect x="718" y="206" width="148" height="10" rx="3" fill="#C4CDDF"/>

      <rect x="704" y="254" width="184" height="84" rx="6" fill="#151C2C" stroke="#242D42"/>
      <rect x="718" y="270" width="96" height="8" rx="3" fill="#737E96"/>
      <rect x="718" y="288" width="154" height="8" rx="3" fill="#A8B2C6"/>
      <rect x="718" y="304" width="132" height="8" rx="3" fill="#A8B2C6"/>

      <rect x="704" y="352" width="184" height="84" rx="6" fill="#151C2C" stroke="#242D42"/>
      <rect x="718" y="368" width="76" height="8" rx="3" fill="#737E96"/>
      <rect x="718" y="388" width="140" height="8" rx="3" fill="#10B981" fill-opacity="0.75"/>
      <rect x="718" y="406" width="116" height="8" rx="3" fill="#525D75"/>

      <rect x="704" y="484" width="184" height="40" rx="8" fill="#F7F8F8"/>
    `,
  ],
];

for (const [filename, blocks] of previews) {
  await sharp(Buffer.from(makeProductPreview(blocks)))
    .webp({ quality: 90 })
    .toFile(path.join(imagesDir, filename));
}

// 4. Open Graph 1200x630 images in both EN and AR
function makeOgSvg({ title, subtitle, badge, rtl = false }) {
  const anchor = rtl ? 'end' : 'start';
  const textX = rtl ? 1110 : 90;
  const markX = rtl ? 90 : 870;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
    <defs>
      <radialGradient id="ogGlow" cx="${rtl ? '22%' : '78%'}" cy="50%" r="55%">
        <stop offset="0%" stop-color="#1E263A" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#0A0D14" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#0A0D14"/>
    <rect width="1200" height="630" fill="url(#ogGlow)"/>
    <rect x="36" y="36" width="1128" height="558" rx="12" fill="none" stroke="#232C42" stroke-width="1"/>

    <g transform="translate(${markX}, 175)">
      <polygon points="120,16 214,70 214,178 120,232 26,178 26,70" fill="none" stroke="#F7F8F8" stroke-opacity="0.35" stroke-width="2"/>
      <line x1="120" y1="16" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <line x1="214" y1="70" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <line x1="214" y1="178" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <line x1="120" y1="232" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <line x1="26" y1="178" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <line x1="26" y1="70" x2="120" y2="124" stroke="#F7F8F8" stroke-opacity="0.2" stroke-width="1.5"/>
      <circle cx="120" cy="16" r="6" fill="#F7F8F8"/>
      <circle cx="214" cy="70" r="6" fill="#F7F8F8"/>
      <circle cx="214" cy="178" r="6" fill="#F7F8F8"/>
      <circle cx="120" cy="232" r="6" fill="#F7F8F8"/>
      <circle cx="26" cy="178" r="6" fill="#F7F8F8"/>
      <circle cx="26" cy="70" r="6" fill="#F7F8F8"/>
      <circle cx="120" cy="124" r="11" fill="#ff7a18"/>
    </g>

    <text x="${textX}" y="195" text-anchor="${anchor}" fill="#A8B2C6" font-family="sans-serif" font-size="22" font-weight="500">${badge}</text>
    <text x="${textX}" y="295" text-anchor="${anchor}" fill="#F7F8F8" font-family="sans-serif" font-size="68" font-weight="600">${title}</text>
    <text x="${textX}" y="370" text-anchor="${anchor}" fill="#A8B2C6" font-family="sans-serif" font-size="30" font-weight="400">${subtitle}</text>
    <text x="${textX}" y="535" text-anchor="${anchor}" fill="#737E96" font-family="sans-serif" font-size="22">basitix.com</text>
  </svg>`;
}

await sharp(Buffer.from(makeOgSvg({
  badge: 'CRM · Git · POS · Press',
  title: 'Basitix',
  subtitle: 'The brain is complex. Its output is not.',
  rtl: false,
}))).png().toFile(path.join(imagesDir, 'og-en.png'));

await sharp(Buffer.from(makeOgSvg({
  badge: 'CRM · Git · POS · Press',
  title: 'بسيطكس · Basitix',
  subtitle: 'الدماغ معقّد. ومخرجاته بسيطة.',
  rtl: true,
}))).png().toFile(path.join(imagesDir, 'og-ar.png'));

console.log('Generated sculptural studio brain AVIF/WebP, high-detail product previews, favicons, and OG PNGs.');
