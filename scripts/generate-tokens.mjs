import fs from 'node:fs';
import path from 'node:path';

const outPath = path.resolve('src/tokens/tokens.css');

const css = `/* Auto-generated from DESIGN_TOKENS.md (v3, light, minimal) — do not edit manually */
:root {
  /* 1. Colour */
  --bg: #FFFFFF;
  --bg-soft: #F6F6F4;
  --bg-fact-card: #F5F5F3;
  --surface: #FFFFFF;
  --surface-raised: #FBFBFA;
  --border: #E7E7E4;
  --border-strong: #D4D4D0;
  --ink: #0A0A0A;
  --text-2: #4A4A4A;
  --text-muted: #6B6B6B;
  --accent: #2F4BFF;
  --accent-hover: #2238D6;
  --accent-soft: #EEF1FF;
  --success: #0B7A5C;
  --success-soft: #E8F5F0;
  --inverse-bg: #0A0A0A;
  --inverse-text: #FFFFFF;
  --inverse-muted: #A8A8A8;

  /* Semantic aliases for subpages */
  --bg-app: var(--bg);
  --bg-surface: var(--surface);
  --bg-subtle: var(--bg-soft);
  --border-subtle: var(--border);
  --text-primary: var(--ink);
  --text-secondary: var(--text-2);
  --cta-bg: var(--ink);
  --cta-bg-hover: var(--accent);
  --cta-ink: var(--inverse-text);
  --focus-ring: var(--accent);
  --accent-link: var(--accent);
  --ok: var(--success);
  --ok-soft: var(--success-soft);

  /* Compatibility aliases for legacy component references (mapped to v3 light tokens; no glass, glow or gradients) */
  --accent-highlight: var(--accent);
  --accent-on: var(--inverse-text);
  --accent-text: var(--accent);
  --bg-glass: var(--bg);
  --bg-orange-soft: var(--accent-soft);
  --brand-svg-accent: var(--ink);
  --brand-svg-ink: var(--ink);
  --cb-active-facet: var(--accent-soft);
  --cb-active-glow: transparent;
  --cb-active-primary: var(--accent);
  --cb-bridge: var(--border-strong);
  --cb-node: var(--text-muted);
  --cb-stroke: var(--border-strong);
  --cursor-ahmed: var(--ink);
  --cursor-omar: var(--ink);
  --cursor-sara: var(--ink);
  --cursor-youssef: var(--ink);
  --danger-strong: #B42318;
  --ok-strong: var(--success);
  --radius-md: var(--radius-btn);
  --glass-blur: 0px;
  --glass-top-edge: transparent;
  --duration-reveal: var(--duration-slow);
  --duration-synapse: var(--duration-slow);
  --reveal-rise: 16px;
  --text-display-ar: var(--fs-display-ar);
  --tracking-ar-display: 0;
  --tracking-en-display: -0.02em;

  /* 2. Typography */
  --font-sans: 'Lexend', system-ui, -apple-system, sans-serif;
  --font-arabic: 'Readex Pro', 'Lexend', system-ui, sans-serif;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;

  --fs-display: clamp(2.5rem, 4.4vw, 4rem);
  --fs-h1: clamp(2.125rem, 3.4vw, 3rem);
  --fs-h2: clamp(1.75rem, 2.5vw, 2.25rem);
  --fs-h3: clamp(1.25rem, 1.8vw, 1.5rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.875rem;

  /* Arabic (~8% larger display & headings for equal visual weight) */
  --fs-display-ar: clamp(2.7rem, 4.75vw, 4.32rem);
  --fs-h1-ar: clamp(2.3rem, 3.65vw, 3.24rem);
  --fs-h2-ar: clamp(1.89rem, 2.7vw, 2.43rem);
  --fs-h3-ar: clamp(1.35rem, 1.95vw, 1.62rem);

  --lh-display: 1.05;
  --lh-h1: 1.1;
  --lh-h2: 1.15;
  --lh-h3: 1.25;
  --lh-body: 1.5;
  --lh-small: 1.5;

  --lh-display-ar: 1.25;
  --lh-h1-ar: 1.3;
  --lh-h2-ar: 1.35;
  --lh-h3-ar: 1.4;
  --lh-body-ar: 1.7;
  --lh-small-ar: 1.65;

  --measure-latin: 62ch;
  --measure-ar: 55ch;

  /* Legacy type scale aliases for subpages */
  --text-display: var(--fs-display);
  --text-4xl: var(--fs-h1);
  --text-3xl: var(--fs-h2);
  --text-2xl: var(--fs-h2);
  --text-xl: var(--fs-h3);
  --text-lg: var(--fs-body);
  --text-base: var(--fs-body);
  --text-sm: var(--fs-small);
  --text-xs: var(--fs-small);
  --text-2xs: 0.75rem;
  --leading-tight: var(--lh-h1);
  --leading-normal: var(--lh-body);
  --leading-ar-heading: var(--lh-h1-ar);
  --leading-ar-body: var(--lh-body-ar);
  --reading-measure: var(--measure-latin);

  /* 3. Layout, spacing, shape (8px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 48px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 96px;
  --space-24: 120px;

  --container-max: 1200px;
  --container-wide: 1200px;
  --container-narrow: 780px;
  --grid-gap: 24px;
  --grid-gap-mobile: 16px;
  --header-height: 72px;
  --btn-height: 44px;

  --section-pad-desktop: 120px;
  --section-pad-tablet: 96px;
  --section-pad-mobile: 64px;

  --radius-card: 16px;
  --radius-btn: 12px;
  --radius-input: 12px;
  --radius-badge: 999px;
  --radius-pill: 999px;
  --radius-frame: 12px;

  --shadow-card-hover: 0 8px 24px rgba(10, 10, 10, 0.06);

  /* 4. Motion (single easing, no scroll-jacking, no looping) */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-standard: var(--ease);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 500ms;
}

@media (max-width: 767px) {
  :root {
    --fs-body: 1rem;
    --grid-gap: var(--grid-gap-mobile);
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 0ms;
  }
}
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, css, 'utf8');
console.log('Generated src/tokens/tokens.css from DESIGN_TOKENS.md (v3, light, minimal)');
