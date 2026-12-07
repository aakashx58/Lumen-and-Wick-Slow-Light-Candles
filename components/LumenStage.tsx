'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MoveRight, Plus, ShoppingBag } from 'lucide-react';
import SectionSheet, { type NavSection } from './SectionSheet';
import BagDrawer from './BagDrawer';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261129_074232_e46c42af-f698-4426-8a68-ef2865859682.mp4';
const POSTER_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_074107_a654ec59-243b-4b13-8c7c-b5b5494e3a9b.png&w=1600&q=85';
const SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_065447_3be331e2-131d-4a8a-9536-15be32842c1a.png&w=2400&q=85';
const PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_065442_c1705a89-4082-4678-9314-ff89de986495.png&w=1600&q=85';

interface LenisInstance {
  scroll: number;
  raf: (time: number) => void;
  start: () => void;
  stop: () => void;
  scrollTo: (target: number, options?: { duration?: number }) => void;
  destroy: () => void;
}

interface LenisConstructor {
  new (options?: {
    lerp?: number;
    smoothWheel?: boolean;
    syncTouch?: boolean;
    syncTouchLerp?: number;
  }): LenisInstance;
}

declare global {
  interface Window {
    Lenis?: LenisConstructor;
  }
}

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ElemBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

function solveCubicBezier(p1x: number, p1y: number, p2x: number, p2y: number, x: number): number {
  const t = clamp(x);
  if (t === 0 || t === 1) return t;
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;

  const sampleX = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sampleDX = (u: number) => (3 * ax * u + 2 * bx) * u + cx;
  const sampleY = (u: number) => ((ay * u + by) * u + cy) * u;

  let u = t;
  for (let i = 0; i < 8; i++) {
    const err = sampleX(u) - t;
    if (Math.abs(err) < 1e-6) return sampleY(u);
    const dx = sampleDX(u);
    if (Math.abs(dx) < 1e-6) break;
    u -= err / dx;
  }

  let lo = 0;
  let hi = 1;
  u = t;
  while (lo < hi) {
    const xEst = sampleX(u);
    if (Math.abs(xEst - t) < 1e-6) return sampleY(u);
    if (t > xEst) lo = u;
    else hi = u;
    u = 0.5 * (lo + hi);
    if (hi - lo < 1e-6) break;
  }
  return sampleY(u);
}

function LaurelBranch({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`award-laurel ${mirrored ? 'award-laurel-r' : ''}`}
      viewBox="0 0 46 62"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M36 56C22 50 14 38 14 23C14 15 17 8 22 4"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Leaf pair 1 */}
      <path
        d="M27 50C24 44 26 39 30 37C31 42 30 47 27 50Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M26 51C20 51 16 48 15 43C20 43 24 46 26 51Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Leaf pair 2 */}
      <path
        d="M19 42C18 36 21 31 26 30C26 35 23 40 19 42Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M18 42C12 41 8 37 8 32C13 33 17 37 18 42Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Leaf pair 3 */}
      <path
        d="M15 32C16 26 19 21 24 21C23 26 19 30 15 32Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M14 32C8 30 5 25 6 20C11 22 14 26 14 32Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Leaf pair 4 */}
      <path
        d="M15 21C17 15 21 12 26 13C24 18 20 20 15 21Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M14 21C9 18 7 13 9 8C13 11 15 16 14 21Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Leaf pair 5 */}
      <path
        d="M18 11C21 7 25 5 29 7C26 11 22 12 18 11Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M18 10C14 7 13 3 16 1C19 3 20 7 18 10Z"
        stroke="#f3e7d5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LumenStage() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const vidWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const noteRef = useRef<HTMLDivElement>(null);
  const awardRef = useRef<HTMLDivElement>(null);
  const photoCardRef = useRef<HTMLDivElement>(null);
  const shot0Ref = useRef<HTMLDivElement>(null);
  const shot1Ref = useRef<HTMLDivElement>(null);
  const shot2Ref = useRef<HTMLDivElement>(null);

  const titleSlotLoaderRef = useRef<HTMLDivElement>(null);
  const titleSlotHeroRef = useRef<HTMLDivElement>(null);
  const titleBlockRef = useRef<HTMLDivElement>(null);
  const heroDiscoverRef = useRef<HTMLDivElement>(null);
  const exploreMoreRef = useRef<HTMLDivElement>(null);

  const panelRef = useRef<HTMLElement>(null);
  const pTitle1Ref = useRef<HTMLDivElement>(null);
  const pTitle2Ref = useRef<HTMLDivElement>(null);
  const pTitleVisRef = useRef<HTMLDivElement>(null);

  const pCopy1Ref = useRef<HTMLDivElement>(null);
  const pCopy2Ref = useRef<HTMLDivElement>(null);
  const pCopyVisCRef = useRef<HTMLDivElement>(null);
  const pCopyVisLRef = useRef<HTMLDivElement>(null);

  const pDisc1Ref = useRef<HTMLDivElement>(null);
  const pDisc2Ref = useRef<HTMLDivElement>(null);
  const pDiscVisRef = useRef<HTMLDivElement>(null);

  const pTileL1Ref = useRef<HTMLDivElement>(null);
  const pTileL2Ref = useRef<HTMLDivElement>(null);
  const pTileLVisRef = useRef<HTMLDivElement>(null);

  const pTileR1Ref = useRef<HTMLDivElement>(null);
  const pTileR2Ref = useRef<HTMLDivElement>(null);
  const pTileRVisRef = useRef<HTMLDivElement>(null);

  const pText2Ref = useRef<HTMLDivElement>(null);
  const pTextCardRef = useRef<HTMLDivElement>(null);

  const lenisRef = useRef<LenisInstance | null>(null);
  const introDoneRef = useRef(false);
  const activeSectionRef = useRef<NavSection | null>(null);
  const hasReachedPanelRef = useRef(false);

  const [activeSection, setActiveSection] = useState<NavSection | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);

  const bagCount = Object.values(bag).reduce((sum, n) => sum + n, 0);

  const updateBag = (id: string, delta: number) => {
    setBag((prev) => {
      const nextQty = Math.max(0, (prev[id] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const removeBagItem = (id: string) => {
    setBag((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const clearBag = () => setBag({});

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (bagOpen) setBagOpen(false);
        else if (menuOpen) setMenuOpen(false);
        else if (activeSection) setActiveSection(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagOpen, menuOpen, activeSection]);

  const scrollToFraction = (fraction: number, forceUnlock = false) => {
    const H = window.innerHeight;
    const target = clamp(fraction, 0, 0.91) * H;
    if (forceUnlock && !introDoneRef.current) {
      introDoneRef.current = true;
      stageRef.current?.classList.remove('pre');
      lenisRef.current?.start();
    }
    if (lenisRef.current) {
      if (!introDoneRef.current) return;
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      window.scrollTo({ top: target, behavior: 'auto' });
    }
  };

  const openSection = (section: NavSection) => {
    hasReachedPanelRef.current = false;
    setMenuOpen(false);
    setActiveSection(section);
    scrollToFraction(0.91, true);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = stageRef.current;
    const spacer = spacerRef.current;
    const video = videoRef.current;
    if (!stage || !spacer || !video) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let isPortrait = W <= H;

    let titleDx = 0;
    let titleDy = 0;

    let noteBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };
    let awardBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };
    let photoBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };
    let titleBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };
    let discBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };
    let exploreBox: ElemBox = { top: 0, left: 0, width: 0, height: 0 };

    let pt1: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pt2: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pc1: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pc2: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pd1: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pd2: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pl1: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pl2: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pr1: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let pr2: RectBox = { left: 0, top: 0, width: 0, height: 0 };
    let ptc: RectBox = { left: 0, top: 0, width: 0, height: 0 };

    const getRelRect = (el: HTMLElement | null, base: DOMRect): RectBox => {
      if (!el) return { left: 0, top: 0, width: 0, height: 0 };
      const r = el.getBoundingClientRect();
      return {
        left: r.left - base.left,
        top: r.top - base.top,
        width: r.width,
        height: r.height,
      };
    };

    const getElemBox = (el: HTMLElement | null): ElemBox => {
      if (!el) return { top: 0, left: 0, width: 0, height: 0 };
      return {
        top: el.offsetTop,
        left: el.offsetLeft,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
    };

    const measure = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      isPortrait = W <= H;
      spacer.style.height = `${H + 0.91 * H}px`;

      if (titleSlotLoaderRef.current && titleSlotHeroRef.current) {
        const lr = titleSlotLoaderRef.current.getBoundingClientRect();
        const hr = titleSlotHeroRef.current.getBoundingClientRect();
        titleDx = lr.left - hr.left;
        titleDy = lr.top - hr.top;
      }

      noteBox = getElemBox(noteRef.current);
      awardBox = getElemBox(awardRef.current);
      photoBox = getElemBox(photoCardRef.current);
      titleBox = getElemBox(titleBlockRef.current);
      discBox = getElemBox(heroDiscoverRef.current);
      exploreBox = getElemBox(exploreMoreRef.current);

      if (panelRef.current) {
        const pRect = panelRef.current.getBoundingClientRect();
        pt1 = getRelRect(pTitle1Ref.current, pRect);
        pt2 = getRelRect(pTitle2Ref.current, pRect);
        pc1 = getRelRect(pCopy1Ref.current, pRect);
        pc2 = getRelRect(pCopy2Ref.current, pRect);
        pd1 = getRelRect(pDisc1Ref.current, pRect);
        pd2 = getRelRect(pDisc2Ref.current, pRect);
        pl1 = getRelRect(pTileL1Ref.current, pRect);
        pl2 = getRelRect(pTileL2Ref.current, pRect);
        pr1 = getRelRect(pTileR1Ref.current, pRect);
        pr2 = getRelRect(pTileR2Ref.current, pRect);
        ptc = getRelRect(pText2Ref.current, pRect);
      }

      if (pTextCardRef.current) {
        pTextCardRef.current.style.left = `${ptc.left}px`;
        pTextCardRef.current.style.top = `${ptc.top}px`;
        pTextCardRef.current.style.width = `${ptc.width}px`;
        pTextCardRef.current.style.height = `${ptc.height}px`;
      }
    };

    measure();

    let started = reducedMotion;
    let startTime = performance.now();
    let prevTime = startTime;
    let videoStarted = false;

    let rotL = -12;
    let rotR = 12;
    let textK = 0;
    let activeShot = -1;

    const tryInitLenis = () => {
      if (reducedMotion || lenisRef.current || !window.Lenis) return;
      const instance = new window.Lenis({
        lerp: 0.06,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.06,
      });
      if (!introDoneRef.current) {
        instance.stop();
      }
      lenisRef.current = instance;
    };

    if (reducedMotion) {
      introDoneRef.current = true;
      stage.classList.remove('pre');
      const jumpLastFrame = () => {
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 5.04;
        video.currentTime = Math.max(0, dur - 0.05);
        video.pause();
      };
      if (video.readyState >= 1) {
        jumpLastFrame();
      } else {
        video.addEventListener('loadedmetadata', jumpLastFrame, { once: true });
      }
    } else {
      window.scrollTo(0, 0);
      tryInitLenis();

      const beginIntro = () => {
        if (!started) {
          started = true;
          startTime = performance.now();
          stage.classList.remove('pre');
        }
        if (!videoStarted && video.readyState >= 2) {
          videoStarted = true;
          video.play().catch(() => {});
        }
      };

      const onCanPlay = () => {
        beginIntro();
        if (!videoStarted) {
          videoStarted = true;
          video.play().catch(() => {});
        }
      };

      if (video.readyState >= 3) {
        onCanPlay();
      } else {
        video.addEventListener('canplay', onCanPlay, { once: true });
      }

      const failsafeId = window.setTimeout(() => {
        beginIntro();
      }, 2500);

      // Keep cleanup reference on window timer
      (stage as HTMLDivElement & { _failsafeId?: number })._failsafeId = failsafeId;
    }

    const applyHeroElement = (
      el: HTMLElement | null,
      box: ElemBox,
      ix: number,
      iy: number,
      introOpacity: number,
      s: number
    ) => {
      if (!el) return;
      el.style.translate = `${ix}px ${iy - s}px`;
      if (box.height === 0 && box.width === 0) {
        el.style.opacity = `${introOpacity}`;
        el.style.filter = 'none';
        return;
      }
      const center = box.top + box.height * 0.5;
      const o0 = clamp((center - 0.1 * H) / (0.32 * H), 0, 1);
      const rawO = clamp((center - s - 0.1 * H) / (0.32 * H), 0, 1);
      const o = o0 > 0 ? Math.min(1, rawO / o0) : 1;
      el.style.opacity = `${introOpacity * o}`;
      el.style.filter = o < 1 ? `blur(${(1 - o) * 9}px)` : 'none';
    };

    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      if (!reducedMotion && !lenisRef.current) {
        tryInitLenis();
      }

      if (lenisRef.current) {
        lenisRef.current.raf(now);
      }

      const maxScroll = 0.91 * H;
      const s = reducedMotion
        ? clamp(window.scrollY, 0, maxScroll)
        : !introDoneRef.current
          ? 0
          : lenisRef.current
            ? clamp(lenisRef.current.scroll, 0, maxScroll)
            : clamp(window.scrollY, 0, maxScroll);

      if (activeSectionRef.current) {
        if (s >= 0.65 * H) {
          hasReachedPanelRef.current = true;
        } else if (hasReachedPanelRef.current && s < 0.25 * H) {
          hasReachedPanelRef.current = false;
          activeSectionRef.current = null;
          setActiveSection(null);
        }
      }

      // Intro state values
      let grow = 1;
      let glowOpacity = 0;
      let captionOpacity = 0;
      let titleIx = 0;
      let titleIy = 0;
      let colorMix = 1;
      let cardProgress = 1;
      let noteProgress = 1;
      let t = 0;

      if (!reducedMotion) {
        t = started ? (now - startTime) / 1000 : 0;

        if (!introDoneRef.current && t >= 1.65) {
          introDoneRef.current = true;
          lenisRef.current?.start();
        }

        const growLinear = clamp((t - 0.592) / (1.488 - 0.592), 0, 1);
        grow = solveCubicBezier(0.88, 0.08, 0.48, 0.84, growLinear);
        glowOpacity = clamp(1 - grow * 1.6, 0, 1);
        captionOpacity = t < 0.592 ? 1 : 1 - clamp((t - 0.592) / (0.942 - 0.592), 0, 1);

        const titleP = easeInOutCubic((t - 0.96) / (1.488 - 0.96));
        titleIx = titleDx * (1 - titleP);
        titleIy = titleDy * (1 - titleP);

        colorMix = clamp(grow * 1.4, 0, 1);
        cardProgress = t < 1.168 ? 0 : easeOutCubic((t - 1.168) / (1.488 - 1.168));
        noteProgress = t < 1.232 ? 0 : easeOutCubic((t - 1.232) / (1.6 - 1.232));
      }

      // 1. Glow & 2. Caption
      if (glowRef.current) {
        glowRef.current.style.opacity = `${glowOpacity}`;
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = `${captionOpacity}`;
      }

      // 3. Video clip-path
      if (vidWrapRef.current) {
        const tileTop = (isPortrait ? 0.44 : 0.42) * H;
        const tileBottom = (isPortrait ? 0.24 : 0.22) * H;
        const tileSide = (isPortrait ? 0.25 : 0.4085) * W;

        const ct = tileTop * (1 - grow);
        const cb = tileBottom * (1 - grow);
        const cl = tileSide * (1 - grow);
        const cr = tileSide * (1 - grow);
        const cr0 = 4 * (1 - grow);

        vidWrapRef.current.style.setProperty('--ct', `${ct}px`);
        vidWrapRef.current.style.setProperty('--cb', `${cb}px`);
        vidWrapRef.current.style.setProperty('--cl', `${cl}px`);
        vidWrapRef.current.style.setProperty('--cr', `${cr}px`);
        vidWrapRef.current.style.setProperty('--cr0', `${cr0}px`);
        vidWrapRef.current.style.setProperty('--shade', `${grow}`);
      }

      // 4. Ink -> White colour transition
      const rCol = Math.round(lerp(26, 255, colorMix));
      const gCol = Math.round(lerp(20, 255, colorMix));
      const bCol = Math.round(lerp(12, 255, colorMix));
      const inkToWhite = `rgb(${rCol}, ${gCol}, ${bCol})`;

      if (navRef.current) {
        navRef.current.style.setProperty('--navc', inkToWhite);
      }
      if (titleBlockRef.current) {
        titleBlockRef.current.style.color = inkToWhite;
      }
      if (exploreMoreRef.current) {
        exploreMoreRef.current.style.color = inkToWhite;
      }

      // 5. Hero foreground translate + scroll fade/blur
      const noteOpacity = started ? noteProgress : 0;
      const noteIy = (1 - noteProgress) * 12;
      applyHeroElement(noteRef.current, noteBox, 0, noteIy, noteOpacity, s);
      applyHeroElement(heroDiscoverRef.current, discBox, 0, noteIy, noteOpacity, s);

      const cardVisible = started && (reducedMotion || t >= 1.168) ? 1 : 0;
      const awardIx = (1 - cardProgress) * -(awardBox.left + awardBox.width + 20);
      const photoIx = isPortrait
        ? (1 - cardProgress) * (W - photoBox.left + 20)
        : (1 - cardProgress) * -(photoBox.left + photoBox.width + 20);

      applyHeroElement(awardRef.current, awardBox, awardIx, 0, cardVisible, s);
      applyHeroElement(photoCardRef.current, photoBox, photoIx, 0, cardVisible, s);
      applyHeroElement(titleBlockRef.current, titleBox, titleIx, titleIy, 1, s);
      applyHeroElement(exploreMoreRef.current, exploreBox, 0, 0, 1, s);

      // 6. Photo card montage
      const shots = [shot0Ref.current, shot1Ref.current, shot2Ref.current];
      if (reducedMotion) {
        if (activeShot !== 0) {
          activeShot = 0;
          shots.forEach((sh, idx) => sh?.classList.toggle('active', idx === 0));
        }
        if (shot0Ref.current) {
          shot0Ref.current.style.setProperty('--k', '1');
        }
      } else {
        const montageTime = Math.max(0, t - 1.168);
        const shotDuration = 2.08;
        const shotIdx = Math.floor(montageTime / shotDuration) % 3;
        const shotProg = (montageTime % shotDuration) / shotDuration;
        const pushScale = 1 + 0.06 * shotProg;

        if (shotIdx !== activeShot) {
          activeShot = shotIdx;
          shots.forEach((sh, idx) => sh?.classList.toggle('active', idx === shotIdx));
        }
        const currentShot = shots[shotIdx];
        if (currentShot) {
          currentShot.style.setProperty('--k', `${pushScale.toFixed(5)}`);
        }
      }

      // 7. Panel scroll & grid progress
      const panelTop = Math.max(H - s, 0.09 * H);
      if (panelRef.current) {
        panelRef.current.style.transform = `translateY(${panelTop}px)`;
      }

      const g = clamp((s - 0.375 * H) / (0.535 * H), 0, 1);

      // Panel title
      if (pTitleVisRef.current) {
        const s1Scale = pt2.height > 0 ? pt1.height / pt2.height : isPortrait ? 50 / 56 : 88 / 104;
        const tx = lerp(pt1.left, pt2.left, g);
        const ty = lerp(pt1.top, pt2.top, g);
        const sc = lerp(s1Scale, 1, g);
        pTitleVisRef.current.style.transform = `translate(${tx}px, ${ty}px) scale(${sc})`;
      }

      // Panel copy cross-fade
      const cx = lerp(pc1.left, pc2.left, g);
      const cy = lerp(pc1.top, pc2.top, g);
      const crossFade = clamp((g - 0.38) / (0.46 - 0.38), 0, 1);
      if (pCopyVisCRef.current) {
        pCopyVisCRef.current.style.transform = `translate(${cx}px, ${cy}px)`;
        pCopyVisCRef.current.style.opacity = `${1 - crossFade}`;
      }
      if (pCopyVisLRef.current) {
        pCopyVisLRef.current.style.transform = `translate(${cx}px, ${cy}px)`;
        pCopyVisLRef.current.style.opacity = `${crossFade}`;
      }

      // Panel discover
      if (pDiscVisRef.current) {
        const dx = lerp(pd1.left, pd2.left, g);
        const dy = lerp(pd1.top, pd2.top, g);
        pDiscVisRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
      }

      // Trailing physics factor
      const f = reducedMotion ? 1 : 1 - Math.pow(1 - 0.14, dt * 60);

      // Tile L & Tile R
      const targetRotL = -12 * (1 - g);
      const targetRotR = 12 * (1 - g);
      rotL += (targetRotL - rotL) * f;
      rotR += (targetRotR - rotR) * f;

      if (pTileLVisRef.current) {
        pTileLVisRef.current.style.left = `${lerp(pl1.left, pl2.left, g)}px`;
        pTileLVisRef.current.style.top = `${lerp(pl1.top, pl2.top, g)}px`;
        pTileLVisRef.current.style.width = `${lerp(pl1.width, pl2.width, g)}px`;
        pTileLVisRef.current.style.height = `${lerp(pl1.height, pl2.height, g)}px`;
        pTileLVisRef.current.style.transform = `rotate(${rotL}deg)`;
      }

      if (pTileRVisRef.current) {
        pTileRVisRef.current.style.left = `${lerp(pr1.left, pr2.left, g)}px`;
        pTileRVisRef.current.style.top = `${lerp(pr1.top, pr2.top, g)}px`;
        pTileRVisRef.current.style.width = `${lerp(pr1.width, pr2.width, g)}px`;
        pTileRVisRef.current.style.height = `${lerp(pr1.height, pr2.height, g)}px`;
        pTileRVisRef.current.style.transform = `rotate(${rotR}deg)`;
      }

      // Text card trailing slide-in
      const kTarget = clamp((g - 0.3) / 0.6, 0, 1);
      textK += (kTarget - textK) * f;
      if (pTextCardRef.current) {
        const tx = (1 - easeOutCubic(textK)) * (W - ptc.left + 30);
        pTextCardRef.current.style.transform = `translateX(${tx}px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onResize = () => {
      measure();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      const failsafeId = (stage as HTMLDivElement & { _failsafeId?: number })._failsafeId;
      if (failsafeId) window.clearTimeout(failsafeId);
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <div id="spacer" ref={spacerRef} aria-hidden="true" />
      <div id="stage" ref={stageRef} className="pre">
        {/* 1. Loader glow */}
        <div className="loader-glow" ref={glowRef} aria-hidden="true" />

        {/* 2. Loader caption */}
        <p className="loader-caption" ref={captionRef}>
          Where slow light begins.
        </p>

        {/* 3. Video layer */}
        <div className="vid" ref={vidWrapRef}>
          <div
            className="vid-poster"
            style={{ backgroundImage: `url("${POSTER_URL}")` }}
            aria-hidden="true"
          />
          <video
            ref={videoRef}
            className="vid-video"
            src={VIDEO_URL}
            muted
            playsInline
            preload="auto"
            aria-label="Lumen & Wick amber candle forming from glowing wax particles"
          />
        </div>

        {/* 4. Nav */}
        <header>
          <nav className="site-nav" ref={navRef} aria-label="Primary navigation">
            <Link
              href="/"
              className="nav-logo"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                setActiveSection(null);
                scrollToFraction(0, true);
              }}
            >
              LUMEN &amp; WICK
            </Link>
            <div className="nav-links">
              <Link
                href="#our-story"
                className={activeSection === 'story' ? 'is-active' : undefined}
                aria-current={activeSection === 'story' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  openSection('story');
                }}
              >
                OUR STORY
              </Link>
              <Link
                href="#products"
                className={activeSection === 'products' ? 'is-active' : undefined}
                aria-current={activeSection === 'products' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  openSection('products');
                }}
              >
                PRODUCTS
              </Link>
              <Link
                href="#sustainability"
                className={activeSection === 'sustainability' ? 'is-active' : undefined}
                aria-current={activeSection === 'sustainability' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  openSection('sustainability');
                }}
              >
                SUSTAINABILITY
              </Link>
            </div>
            <button
              type="button"
              className="nav-bag"
              aria-label={`Open ritual bag (${bagCount} items)`}
              onClick={() => {
                setMenuOpen(false);
                setBagOpen(true);
              }}
            >
              <ShoppingBag size={15} strokeWidth={1.5} />
              <span className="nav-bag-count tabular-nums">{bagCount}</span>
            </button>
            <button
              type="button"
              className={`nav-menu ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="nav-menu-bars" aria-hidden="true" />
            </button>
            <div className="nav-line" aria-hidden="true" />
          </nav>

          {menuOpen && (
            <div className="nav-drawer" role="dialog" aria-label="Site navigation">
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveSection(null);
                  scrollToFraction(0, true);
                }}
              >
                <span>Home Stage</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveSection(null);
                  scrollToFraction(0.91, true);
                }}
              >
                <span>Our Ritual Grid</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => openSection('story')}
              >
                <span>Our Story</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => openSection('products')}
              >
                <span>Products</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => openSection('sustainability')}
              >
                <span>Sustainability</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="nav-drawer-link"
                onClick={() => {
                  setMenuOpen(false);
                  setBagOpen(true);
                }}
              >
                <span>Ritual Bag ({bagCount})</span>
                <ShoppingBag size={15} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </header>

        {/* 5. Hero side UI */}
        <div className="hero-note" ref={noteRef}>
          <div className="hero-note-head">
            <span>Discover the world of Lumen &amp; Wick</span>
            <span className="hero-pill">EST 1872</span>
          </div>
          <p className="hero-note-sub">
            Premium candles for slower days,
            <br />
            brighter moments.
          </p>
        </div>

        <div
          className="award-card"
          ref={awardRef}
          role="button"
          tabIndex={0}
          aria-label="Read our story since 1872"
          onClick={() => openSection('story')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openSection('story');
            }
          }}
        >
          <div className="award-row">
            <LaurelBranch />
            <div className="award-center">
              <span className="award-since">SINCE</span>
              <span className="award-year">1872</span>
            </div>
            <LaurelBranch mirrored />
          </div>
          <div className="award-title">The art of slow light</div>
          <p className="award-copy">
            Hand-poured. Naturally inspired.
            <br />
            For a more beautiful tomorrow.
          </p>
          <div className="award-arrow" aria-hidden="true">
            <MoveRight
              strokeWidth={1.1}
              style={{
                width: 'calc(42 * var(--u))',
                height: 'calc(42 * var(--u))',
                marginBlock: 'calc(-14 * var(--u))',
                flexShrink: 0,
              }}
            />
          </div>
        </div>

        <div className="photo-card" ref={photoCardRef} aria-label="Candle ritual photography">
          <div className="photo-shot cell-box active" ref={shot0Ref}>
            <div
              className="ph ph-tl"
              style={{ backgroundImage: `url("${SHEET_URL}")` }}
              role="img"
              aria-label="Woman in cream knit smelling a lit amber candle"
            />
          </div>
          <div className="photo-shot cell-box" ref={shot1Ref}>
            <div
              className="ph ph-bl"
              style={{ backgroundImage: `url("${SHEET_URL}")` }}
              role="img"
              aria-label="Hand lighting an amber candle with a long match"
            />
          </div>
          <div className="photo-shot" ref={shot2Ref}>
            <div
              className="plate-closeup"
              style={{ backgroundImage: `url("${PLATE_URL}")` }}
              role="img"
              aria-label="Finished lit Lumen & Wick amber glass jar"
            />
          </div>
        </div>

        {/* 6. Title block (shared element + invisible measuring slots) */}
        <div className="title-slot title-slot-loader" ref={titleSlotLoaderRef} aria-hidden="true">
          <div className="title-h1">LUMEN</div>
          <p className="title-p">
            More than a candle. Lumen &amp; Wick creates moments of calm with pure ingredients,
            timeless design and the gentle glow of nature&apos;s own light.
          </p>
        </div>

        <div className="title-slot title-slot-hero" ref={titleSlotHeroRef} aria-hidden="true">
          <div className="title-h1">LUMEN</div>
          <p className="title-p">
            More than a candle. Lumen &amp; Wick creates moments of calm with pure ingredients,
            timeless design and the gentle glow of nature&apos;s own light.
          </p>
        </div>

        <div className="title-block" ref={titleBlockRef}>
          <h1 className="title-h1">LUMEN</h1>
          <p className="title-p">
            More than a candle. Lumen &amp; Wick creates moments of calm with pure ingredients,
            timeless design and the gentle glow of nature&apos;s own light.
          </p>
        </div>

        {/* 7. Hero DISCOVER */}
        <div className="hero-discover" ref={heroDiscoverRef}>
          <button
            type="button"
            className="discover-btn"
            onClick={() => scrollToFraction(0.375)}
          >
            <span>DISCOVER</span>
            <MoveRight
              strokeWidth={1.25}
              style={{
                width: 'calc(40 * var(--u))',
                height: 'calc(40 * var(--u))',
                marginBlock: 'calc(-13 * var(--u))',
                flexShrink: 0,
              }}
            />
          </button>
        </div>

        {/* 8. EXPLORE MORE */}
        <div className="explore-more" ref={exploreMoreRef}>
          <button
            type="button"
            className="explore-btn"
            onClick={() => scrollToFraction(0.375)}
          >
            <span className="explore-label">EXPLORE MORE</span>
            <span className="explore-line" aria-hidden="true" />
          </button>
        </div>

        {/* 9. Panel */}
        <section className="panel" ref={panelRef} aria-label="Our Ritual">
          {/* Invisible measuring slots */}
          <div className="p-slot p-title-1" ref={pTitle1Ref} aria-hidden="true">
            <span className="p-title-thin">OUR </span>
            <span className="p-title-bold">RITUAL</span>
          </div>
          <div className="p-slot p-title-2" ref={pTitle2Ref} aria-hidden="true">
            <span className="p-title-thin">OUR </span>
            <span className="p-title-bold">RITUAL</span>
          </div>

          <div className="p-slot p-copy-1" ref={pCopy1Ref} aria-hidden="true">
            Small moments. A deeper pace. Lumen &amp; Wick turns everyday rituals into something
            more, with candles crafted for the art of slow living.
          </div>
          <div className="p-slot p-copy-2" ref={pCopy2Ref} aria-hidden="true">
            Small moments. A deeper pace. Lumen &amp; Wick turns everyday rituals into something
            more, with candles crafted for the art of slow living.
          </div>

          <div className="p-slot p-disc-1" ref={pDisc1Ref} aria-hidden="true">
            <span className="discover-btn">
              <span>DISCOVER</span>
              <MoveRight
                strokeWidth={1.25}
                style={{
                  width: 'calc(40 * var(--u))',
                  height: 'calc(40 * var(--u))',
                  marginBlock: 'calc(-13 * var(--u))',
                  flexShrink: 0,
                }}
              />
            </span>
          </div>
          <div className="p-slot p-disc-2" ref={pDisc2Ref} aria-hidden="true">
            <span className="discover-btn">
              <span>DISCOVER</span>
              <MoveRight
                strokeWidth={1.25}
                style={{
                  width: 'calc(40 * var(--u))',
                  height: 'calc(40 * var(--u))',
                  marginBlock: 'calc(-13 * var(--u))',
                  flexShrink: 0,
                }}
              />
            </span>
          </div>

          <div className="p-slot p-tileL-1" ref={pTileL1Ref} aria-hidden="true" />
          <div className="p-slot p-tileL-2" ref={pTileL2Ref} aria-hidden="true" />

          <div className="p-slot p-tileR-1" ref={pTileR1Ref} aria-hidden="true" />
          <div className="p-slot p-tileR-2" ref={pTileR2Ref} aria-hidden="true" />

          <div className="p-slot p-text-2" ref={pText2Ref} aria-hidden="true" />

          {/* Visible panel elements */}
          <h2 className="p-title-vis" ref={pTitleVisRef}>
            <span className="p-title-thin">OUR </span>
            <span className="p-title-bold">RITUAL</span>
          </h2>

          <p className="p-copy-vis p-copy-vis-c" ref={pCopyVisCRef}>
            Small moments. A deeper pace. Lumen &amp; Wick turns everyday rituals into something
            more, with candles crafted for the art of slow living.
          </p>
          <p className="p-copy-vis p-copy-vis-l" ref={pCopyVisLRef} aria-hidden="true">
            Small moments. A deeper pace. Lumen &amp; Wick turns everyday rituals into something
            more, with candles crafted for the art of slow living.
          </p>

          <div className="p-disc-vis" ref={pDiscVisRef}>
            <button
              type="button"
              className="discover-btn"
              onClick={() => scrollToFraction(0.91)}
            >
              <span>DISCOVER</span>
              <MoveRight
                strokeWidth={1.25}
                style={{
                  width: 'calc(40 * var(--u))',
                  height: 'calc(40 * var(--u))',
                  marginBlock: 'calc(-13 * var(--u))',
                  flexShrink: 0,
                }}
              />
            </button>
          </div>

          <div
            className="p-tile-vis cell-box"
            ref={pTileLVisRef}
            role="button"
            tabIndex={0}
            aria-label="Explore Lumen & Wick products"
            onClick={() => openSection('products')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSection('products');
              }
            }}
          >
            <div
              className="ph ph-tr"
              style={{ backgroundImage: `url("${SHEET_URL}")` }}
            />
            <span className="tile-icon" aria-hidden="true">
              <ArrowUpRight strokeWidth={1.4} style={{ width: '52%', height: '52%' }} />
            </span>
          </div>

          <div
            className="p-tile-vis cell-box"
            ref={pTileRVisRef}
            role="button"
            tabIndex={0}
            aria-label="Explore Lumen & Wick sustainability"
            onClick={() => openSection('sustainability')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSection('sustainability');
              }
            }}
          >
            <div
              className="ph ph-br"
              style={{ backgroundImage: `url("${SHEET_URL}")` }}
            />
            <span className="tile-icon" aria-hidden="true">
              <ArrowRight strokeWidth={1.4} style={{ width: '52%', height: '52%' }} />
            </span>
          </div>

          <div className="p-text-card" ref={pTextCardRef}>
            <button
              type="button"
              className="p-text-plus"
              aria-label="Explore sustainability"
              onClick={() => openSection('sustainability')}
            >
              <Plus strokeWidth={1.4} style={{ width: '54%', height: '54%' }} />
            </button>
            <h3 className="p-text-heading">
              What is the art
              <br />
              of slow evenings?
            </h3>
            <p className="p-text-body">
              It&apos;s the pause between the noise, the warmth of a candle and the comfort of
              simply being.
            </p>
            <button
              type="button"
              className="p-text-more"
              onClick={() => openSection('story')}
            >
              <span>Learn more</span>
              <ArrowRight strokeWidth={1.4} style={{ width: 'calc(14 * var(--u))', height: 'auto' }} />
            </button>
          </div>

          {activeSection && (
            <SectionSheet
              activeSection={activeSection}
              onSelectSection={(sec) => openSection(sec)}
              onClose={() => setActiveSection(null)}
              bag={bag}
              onUpdateBag={updateBag}
              onOpenBag={() => setBagOpen(true)}
              sheetUrl={SHEET_URL}
              plateUrl={PLATE_URL}
            />
          )}
        </section>

        <BagDrawer
          open={bagOpen}
          bag={bag}
          onUpdateBag={updateBag}
          onRemoveItem={removeBagItem}
          onClearBag={clearBag}
          onClose={() => setBagOpen(false)}
          onBrowseProducts={() => openSection('products')}
          sheetUrl={SHEET_URL}
          plateUrl={PLATE_URL}
        />
      </div>
    </>
  );
}
