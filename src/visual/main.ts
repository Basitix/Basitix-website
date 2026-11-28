// Lightweight site script: header state, mobile menu, one-time reveals, hero brain facts rotator,
// standalone random 2D brain activation, nav underline, Nodes filter, contact form.

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Header hairline after scroll
const header = document.querySelector<HTMLElement>('[data-site-header]');
function syncHeader(): void {
  header?.setAttribute('data-scrolled', window.scrollY > 8 ? 'true' : 'false');
}
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

// 2. Mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-btn]');
const menuPanel = document.getElementById('mobile-nav-panel');
if (menuBtn && menuPanel) {
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    menuPanel.hidden = expanded;
  });
}

// 3. Reveal once: fade and rise 16px
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
if (reduced) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else if (revealEls.length > 0) {
  root.classList.add('js-motion');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
      el.classList.add('is-visible');
    } else {
      io.observe(el);
    }
  });
}

// Helper to highlight specific regions on a 2D CoreBrainBlueprint SVG
function setBrainActiveRegions(container: Element, activeIds: string[]): void {
  const activeSet = new Set(activeIds);
  container.querySelectorAll<SVGElement>('[data-region]').forEach((el) => {
    const id = el.getAttribute('data-region') || '';
    el.classList.toggle('is-active', activeSet.has(id));
  });
  container.querySelectorAll<SVGElement>('[data-bridge]').forEach((el) => {
    const from = el.getAttribute('data-bridge-from') || '';
    const to = el.getAttribute('data-bridge-to') || '';
    el.classList.toggle('is-active', activeSet.has(from) && activeSet.has(to));
  });
}

// 4. Hero Brain Facts Card (rotates every 6s, pauses on hover/focus, respects reduced motion)
const factsCard = document.querySelector<HTMLElement>('[data-brain-facts]');
if (factsCard) {
  const factEls = Array.from(factsCard.querySelectorAll<HTMLElement>('[data-fact-item]'));
  const counterEl = factsCard.querySelector<HTMLElement>('[data-facts-counter]');
  const coreEl = factsCard.querySelector<HTMLElement>('[data-facts-core]');
  const nextBtn = factsCard.querySelector<HTMLButtonElement>('[data-facts-next]');
  const brainWrap = factsCard.querySelector<HTMLElement>('[data-facts-brain]');

  let current = 0;
  let paused = false;
  let timerId: number | null = null;
  const total = factEls.length;

  function renderFact(idx: number): void {
    current = ((idx % total) + total) % total;
    const activeEl = factEls[current];
    if (!activeEl) return;

    factEls.forEach((el, i) => {
      const isMatch = i === current;
      el.classList.toggle('is-active', isMatch);
      el.setAttribute('aria-hidden', String(!isMatch));
    });

    if (counterEl) {
      counterEl.textContent = `${String(current + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
    }

    const coreId = activeEl.dataset.factCore || 'logic';
    const coreLabel = activeEl.dataset.factCoreLabel || '';
    if (coreEl) coreEl.textContent = coreLabel;
    if (brainWrap) setBrainActiveRegions(brainWrap, [coreId]);
  }

  function startRotation(): void {
    if (reduced || timerId !== null) return;
    timerId = window.setInterval(() => {
      if (!paused && !document.hidden) {
        renderFact(current + 1);
      }
    }, 6000);
  }

  function resetRotation(): void {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    startRotation();
  }

  nextBtn?.addEventListener('click', () => {
    renderFact(current + 1);
    resetRotation();
  });

  factsCard.addEventListener('mouseenter', () => {
    paused = true;
  });
  factsCard.addEventListener('mouseleave', () => {
    paused = false;
  });
  factsCard.addEventListener('focusin', () => {
    paused = true;
  });
  factsCard.addEventListener('focusout', () => {
    paused = false;
  });

  renderFact(0);
  startRotation();
}

// 5. Interactive 2D Brain Explorer (auto 6s, hover point-in-polygon + 55u hub fallback,
// 40u node radius growth up to +3px via rAF, 1.5s resume after leave, 9s hold on tap/chip click, reduced-motion safe)
const explorer = document.querySelector<HTMLElement>('[data-brain-explorer]');
if (explorer) {
  const brainWrap = explorer.querySelector<HTMLElement>('[data-explorer-brain]');
  const svg = brainWrap?.querySelector<SVGSVGElement>('svg');
  const chips = Array.from(explorer.querySelectorAll<HTMLButtonElement>('[data-explorer-chip]'));
  const slides = Array.from(explorer.querySelectorAll<HTMLElement>('[data-explorer-slide]'));

  interface RegionHitData {
    id: string;
    polygon: [number, number][];
    hubX: number;
    hubY: number;
  }

  // Test Hippocampus (memory) BEFORE Temporal lobe (comms)
  const HIT_ORDER = ['memory', 'logic', 'input', 'canvas', 'comms', 'flow', 'pulse'];

  const regionMap = new Map<string, RegionHitData>();
  if (svg) {
    svg.querySelectorAll<SVGGElement>('[data-region]').forEach((g) => {
      const id = g.getAttribute('data-region') || '';
      const polyStr = g.getAttribute('data-polygon') || '';
      const polygon = polyStr
        .trim()
        .split(/\s+/)
        .map((pair) => pair.split(',').map(Number) as [number, number])
        .filter((pt) => pt.length === 2 && !Number.isNaN(pt[0]) && !Number.isNaN(pt[1]));
      const hubX = Number(g.getAttribute('data-hub-x') || '0');
      const hubY = Number(g.getAttribute('data-hub-y') || '0');
      if (id) regionMap.set(id, { id, polygon, hubX, hubY });
    });
  }

  const orderedRegions: RegionHitData[] = HIT_ORDER.map((id) => regionMap.get(id)).filter(
    (r): r is RegionHitData => !!r
  );
  const allRegionIds = orderedRegions.map((r) => r.id);

  const nodeCircles = svg
    ? Array.from(svg.querySelectorAll<SVGCircleElement>('.cb-node')).map((el) => ({
        el,
        cx: Number(el.getAttribute('cx') || '0'),
        cy: Number(el.getAttribute('cy') || '0'),
        baseR: Number(el.getAttribute('data-base-r') || el.getAttribute('r') || '2.1'),
      }))
    : [];

  let activeRegion = allRegionIds[0] || 'logic';
  let hovering = false;
  let holdUntil = 0;
  let autoTimer: number | null = null;
  let resumeTimer: number | null = null;
  let rafId: number | null = null;
  let pendingClient: { x: number; y: number } | null = null;

  function selectRegion(id: string): void {
    if (!id || id === activeRegion) return;
    activeRegion = id;

    if (brainWrap) setBrainActiveRegions(brainWrap, [id]);

    chips.forEach((chip) => {
      const isMatch = chip.dataset.explorerChip === id;
      chip.classList.toggle('is-selected', isMatch);
      chip.setAttribute('aria-pressed', String(isMatch));
    });

    slides.forEach((slide) => {
      const isMatch = slide.dataset.explorerSlide === id;
      slide.classList.toggle('is-active', isMatch);
      slide.setAttribute('aria-hidden', String(!isMatch));
    });
  }

  function pointInPolygon(x: number, y: number, poly: [number, number][]): boolean {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function clientToSvg(clientX: number, clientY: number): { x: number; y: number } | null {
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const mapped = pt.matrixTransform(ctm.inverse());
    return { x: mapped.x, y: mapped.y };
  }

  function hitTestRegion(x: number, y: number): string | null {
    for (const r of orderedRegions) {
      if (r.polygon.length >= 3 && pointInPolygon(x, y, r.polygon)) {
        return r.id;
      }
    }
    // Nearest hub fallback within 55 SVG units
    let bestId: string | null = null;
    let bestDist = 55;
    for (const r of orderedRegions) {
      const dist = Math.hypot(x - r.hubX, y - r.hubY);
      if (dist <= bestDist) {
        bestDist = dist;
        bestId = r.id;
      }
    }
    return bestId;
  }

  function updateNodeRadii(x: number, y: number): void {
    for (const n of nodeCircles) {
      const dist = Math.hypot(x - n.cx, y - n.cy);
      if (dist < 40) {
        const boost = 3 * (1 - dist / 40);
        n.el.setAttribute('r', (n.baseR + boost).toFixed(2));
      } else {
        n.el.setAttribute('r', String(n.baseR));
      }
    }
  }

  function resetNodeRadii(): void {
    for (const n of nodeCircles) {
      n.el.setAttribute('r', String(n.baseR));
    }
  }

  function stopAuto(): void {
    if (autoTimer !== null) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto(): void {
    if (reduced || autoTimer !== null) return;
    autoTimer = window.setInterval(() => {
      if (document.hidden || hovering || Date.now() < holdUntil) return;
      const pool = allRegionIds.filter((id) => id !== activeRegion);
      const next = pool[Math.floor(Math.random() * pool.length)];
      if (next) selectRegion(next);
    }, 6000);
  }

  function holdFor9s(id: string): void {
    selectRegion(id);
    holdUntil = Date.now() + 9000;
    if (resumeTimer !== null) {
      window.clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  if (svg) {
    svg.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      hovering = true;
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      pendingClient = { x: event.clientX, y: event.clientY };
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          if (!pendingClient) return;
          const pt = clientToSvg(pendingClient.x, pendingClient.y);
          pendingClient = null;
          if (!pt) return;
          updateNodeRadii(pt.x, pt.y);
          const hit = hitTestRegion(pt.x, pt.y);
          if (hit) selectRegion(hit);
        });
      }
    });

    svg.addEventListener('pointerleave', () => {
      hovering = false;
      pendingClient = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetNodeRadii();
      if (!reduced) {
        if (resumeTimer !== null) window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          resumeTimer = null;
          if (!hovering && Date.now() >= holdUntil) {
            startAuto();
          }
        }, 1500);
      }
    });

    svg.addEventListener('click', (event) => {
      const pt = clientToSvg(event.clientX, event.clientY);
      if (!pt) return;
      const hit = hitTestRegion(pt.x, pt.y);
      if (hit) holdFor9s(hit);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.explorerChip;
      if (id) holdFor9s(id);
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAuto();
    } else if (!reduced) {
      startAuto();
    }
  });

  if (!reduced) {
    startAuto();
  }
}

// 6. Active nav underline for in-page sections
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'));
if (navLinks.length > 0) {
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navSection || ''))
    .filter((el): el is HTMLElement => !!el);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle('is-active', link.dataset.navSection === entry.target.id)
          );
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => spy.observe(s));
}

// 7. Nodes filter (if visited directly)
document.querySelectorAll<HTMLElement>('[data-nodes-filter-root]').forEach((filterRoot) => {
  const buttons = filterRoot.querySelectorAll<HTMLButtonElement>('[data-core-filter]');
  const items = filterRoot.querySelectorAll<HTMLElement>('[data-node-core]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.coreFilter || 'all';
      buttons.forEach((b) => {
        const isMatch = b === btn;
        b.classList.toggle('is-selected', isMatch);
        b.setAttribute('aria-pressed', String(isMatch));
      });
      items.forEach((item) => {
        const primary = item.dataset.nodeCore;
        const secondary = item.dataset.nodeSecondary;
        item.hidden = selected !== 'all' && primary !== selected && secondary !== selected;
      });
    });
  });
});

// 8. Contact form
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  const statusEl = form.querySelector<HTMLElement>('[data-form-status]');
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit-btn]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!submitBtn || !statusEl) return;

    submitBtn.disabled = true;
    submitBtn.textContent = form.dataset.msgSending || 'Sending...';
    statusEl.textContent = '';

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        form.reset();
        statusEl.textContent = form.dataset.msgSuccess || 'Sent.';
        statusEl.dataset.state = 'ok';
      } else {
        // Static hosting fallback (GitHub Pages): open pre-filled email draft
        const subject = encodeURIComponent(`Basitix Inquiry — ${String(payload.name || '')}`);
        const body = encodeURIComponent(
          `Name: ${String(payload.name || '')}\nEmail: ${String(payload.email || '')}\nCompany: ${String(payload.company || '')}\n\n${String(payload.message || '')}`
        );
        window.location.href = `mailto:sief232mohamed@gmail.com?subject=${subject}&body=${body}`;
        statusEl.textContent = form.dataset.msgSuccess || 'Opening your email app...';
        statusEl.dataset.state = 'ok';
      }
    } catch {
      const payload = Object.fromEntries(new FormData(form).entries());
      const subject = encodeURIComponent(`Basitix Inquiry — ${String(payload.name || '')}`);
      const body = encodeURIComponent(
        `Name: ${String(payload.name || '')}\nEmail: ${String(payload.email || '')}\nCompany: ${String(payload.company || '')}\n\n${String(payload.message || '')}`
      );
      window.location.href = `mailto:sief232mohamed@gmail.com?subject=${subject}&body=${body}`;
      statusEl.textContent = form.dataset.msgSuccess || 'Opening your email app...';
      statusEl.dataset.state = 'ok';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = form.dataset.msgSubmit || 'Send';
    }
  });
}
