import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./PageBackground.css";

// All distances below are in tiles.

/** The longest a hand-over between two sections gets. */
const MAX_BLEND = 3;
/** How much later the last tile of a row starts than the first one. Small next to the
    blend itself, so a row changes together instead of tile by tile at random. */
const SPREAD = 0.55;
/** Clear space kept between a tile that is changing and the nearest content. */
const MARGIN = 0.15;
/** Longest distance over which a new section fades in at the bottom of the window. */
const REVEAL = 1.5;
/** Solid rows painted past both ends of the blend, so a fast scroll never shows the
    straight edge of the section underneath. Also the most the tiles may trail. */
const COVER = 3;

/** Time for the tiles to catch up with the scroll, so a wheel notch isn't a jump. */
const EASE_MS = 70;
/** A little longer than the theme's color transition in index.css. */
const THEME_MS = 520;
/** Below this width there is less empty space, so tiles are half the size. */
const SMALL_WIDTH = 1024;

/** `reveal`: how far (px) an edge comes up before the next section shows fully. */
type Edge = { at: number; start: number; reveal: number };

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (v: number) => v * v * (3 - 2 * v);

/** Steady pseudo-random value per tile, so the edge looks the same every time. */
const hash = (col: number, row: number) => {
  const v = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * Page background, from back to front: charcoal behind every other section, the
 * tiles where two sections meet, and one fixed grid of crosses.
 *
 * On the home page the sections take turns between the page color and charcoal, so
 * it's clear where each one starts. Other pages are charcoal from top to bottom.
 *
 * Where two sections meet, the squares of the grid blend from one tone to the next
 * as the edge scrolls by. The blend only uses the empty space below the last thing
 * in a section. That space is measured, never assumed, so tiles can't end up behind
 * text when the spacing changes. While a whole section is on screen, nothing of the
 * next one shows yet.
 *
 * With "reduce motion" on there are no tiles, just the sections' straight edges.
 */
export default function PageBackground() {
  const bandsRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const holder = bandsRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!holder || !canvas || !ctx) return;

    const home = pathname === "/";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Canvas sizes are in device pixels: tiles then share exact borders, with no
    // hairlines between them at zoom levels like 110%.
    let dpr = 1;
    let width = 0;
    let height = 0;
    let tile = 64;
    let step = 64; // distance between crosses
    let edges: Edge[] = [];
    let tones: [page: string, charcoal: string] = ["", ""];
    let shownY = window.scrollY; // follows the scroll, a moment behind
    let lastTime = 0;
    let themeUntil = 0;
    let dirty = true;
    let blank = false;

    // Takes the colors on screen right now, so the tiles also follow a theme change.
    // Returns whether they changed.
    const readTones = () => {
      const band = holder.firstElementChild;
      if (!band) return false;
      const page = getComputedStyle(document.body).backgroundColor;
      const charcoal = getComputedStyle(band).backgroundColor;
      if (page === tones[0] && charcoal === tones[1]) return false;
      tones = [page, charcoal];
      return (dirty = true);
    };

    // Runs only when the layout or theme can change, never per frame: reading
    // layout inside the scroll loop is what used to make phones stutter.
    const measure = () => {
      const root = document.documentElement;
      const secs = [...document.querySelectorAll<HTMLElement>("[data-sec]")];
      const boxOf = (el: Element) => {
        const box = el.getBoundingClientRect();
        return { top: box.top + window.scrollY, bottom: box.bottom + window.scrollY };
      };
      const boxes = home && secs.length > 1 ? secs.map(boxOf) : [];

      // Every second section, by position in the list, so reordering doesn't break it.
      const charcoal = boxes
        .filter((_, i) => i % 2 === 1)
        .map(({ top, bottom }) => [`${top}px`, `${bottom - top}px`]);
      if (!boxes.length) charcoal.push(["0", "100%"]);
      while (holder.children.length > charcoal.length) holder.lastElementChild?.remove();
      while (holder.children.length < charcoal.length) {
        holder.appendChild(document.createElement("div")).className = "page-band";
      }
      charcoal.forEach(([top, height], i) => {
        const band = holder.children[i] as HTMLElement;
        band.style.top = top;
        band.style.height = height;
      });

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(root.clientWidth * dpr);
      // Grows only: a phone's address bar showing or hiding must not reallocate
      // the canvas in the middle of a scroll.
      const inner = Math.round(window.innerHeight * dpr);
      const h = w === width ? Math.max(height, inner) : inner;
      if (w !== width || h !== height) {
        width = canvas.width = w;
        height = canvas.height = h;
        canvas.style.width = `${w / dpr}px`;
        canvas.style.height = `${h / dpr}px`;
      }
      step = parseFloat(getComputedStyle(root).fontSize) * 4;
      tile = root.clientWidth < SMALL_WIDTH ? step / 2 : step;

      edges = boxes.slice(1).map(({ top }, i) => {
        const content = secs[i].firstElementChild;
        const space = content ? top - boxOf(content).bottom : 0;
        // Half a tile, because a tile's position is its middle.
        const start = Math.min(Math.max(space / tile - 0.5 - MARGIN, 0), MAX_BLEND);
        // Done before the next section's first line comes into view.
        const next = secs[i + 1].firstElementChild;
        const reveal = Math.min(next ? boxOf(next).top - top : 0, REVEAL * tile);
        return { at: top, start, reveal: Math.max(reveal, 1) };
      });
      readTones();
    };

    const draw = () => {
      dirty = false;
      if (!blank) ctx.clearRect(0, 0, width, height);
      blank = true;
      if (reduce.matches || !edges.length) return;

      // A cross sits in the middle of each 4rem square, so that's where tiles meet.
      const cssWidth = width / dpr;
      const x0 = ((((cssWidth - step) / 2) % step) + step) % step - step / 2 - step;
      const y0 = -step / 2;
      const cols = Math.ceil((cssWidth - x0) / tile);
      const rows = Math.ceil((height / dpr - y0) / tile);
      const viewport = window.innerHeight;
      const px = (v: number) => Math.round(v * dpr);

      for (let row = 0; row < rows; row++) {
        const middle = y0 + (row + 0.5) * tile;
        // How far this row still is from each section edge; the closest one counts.
        let next = -1;
        let gap = Infinity;
        edges.forEach(({ at }, i) => {
          const distance = (at - shownY - middle) / tile;
          if (Math.abs(distance) < Math.abs(gap)) [next, gap] = [i, distance];
        });
        const { at, start, reveal } = edges[next];
        // Nothing of the next section shows while this one still fills the screen.
        const shown = smooth(clamp((viewport - (at - shownY)) / reveal));
        if (gap > start + COVER || gap < -COVER) continue;

        blank = false;
        const top = px(y0 + row * tile);
        const tall = px(y0 + (row + 1) * tile) - top;
        const solid = gap <= 0 && shown === 1;
        ctx.globalAlpha = 1;
        ctx.fillStyle = tones[(next + (solid ? 1 : 0)) % 2];
        ctx.fillRect(0, top, width, tall);
        if (solid || gap >= start || shown === 0) continue;

        ctx.fillStyle = tones[(next + 1) % 2];
        const spread = Math.min(SPREAD, start / 3);
        const length = start - spread;
        for (let col = 0; col < cols; col++) {
          const alpha = shown * smooth(clamp((start - gap - hash(col, row) * spread) / length));
          if (alpha === 0) continue;
          const left = px(x0 + col * tile);
          ctx.globalAlpha = alpha;
          ctx.fillRect(left, top, px(x0 + (col + 1) * tile) - left, tall);
        }
      }
    };

    const tick = (now: number) => {
      const y = window.scrollY;
      // Time alone isn't enough: on a busy page the transition can end late.
      if (themeUntil && !readTones() && now > themeUntil) themeUntil = 0;
      if (y !== shownY) {
        const slack = COVER * tile;
        const left = (y - shownY) * Math.exp(-Math.min(now - lastTime, 100) / EASE_MS);
        // Never further behind than the solid rows can hide; a jump lands directly.
        shownY = Math.abs(y - shownY) > height / dpr || Math.abs(left) < 0.3 ? y : y - Math.min(Math.max(left, -slack), slack);
        dirty = true;
      }
      lastTime = now;
      if (dirty) draw();
    };

    const refresh = () => {
      measure();
      draw();
    };
    refresh();

    const resize = new ResizeObserver(refresh);
    resize.observe(document.body);
    const theme = new MutationObserver(() => (themeUntil = performance.now() + THEME_MS));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", refresh);
    reduce.addEventListener("change", refresh);

    // Polled once per frame (one scrollY read, nothing drawn unless it changed):
    // some phones send scroll events sparsely while the page coasts.
    let raf = requestAnimationFrame(function loop(now) {
      tick(now);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener("resize", refresh);
      reduce.removeEventListener("change", refresh);
    };
  }, [pathname]);

  return (
    <>
      <div ref={bandsRef} aria-hidden="true" />
      <canvas ref={canvasRef} className="page-tiles" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />
    </>
  );
}
