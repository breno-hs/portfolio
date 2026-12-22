"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import type { Text } from "@/lib/i18n";
import { chance, compositions, hash, tileColors, type TileColors } from "@/lib/mural";

export type MuralHandle = { recompose: () => void };

type Tile = {
  col: number;
  row: number;
  colors: TileColors;
  /** Variação de tom, como em cerâmica feita à mão. */
  shade: number;
  angle: number;
  from: number;
  to: number;
  start: number;
  length: number;
};

const QUARTER = Math.PI / 2;
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Gira sempre no sentido horário até a orientação pedida. */
function nextAngle(current: number, turn: number) {
  const base = Math.round(current / QUARTER);
  return (base + (((turn - base) % 4) + 4) % 4) * QUARTER;
}

export default function Mural({
  seed = 1,
  start = 0,
  className,
  onCompose,
  ref,
}: {
  seed?: number;
  /** Índice da composição inicial. */
  start?: number;
  className?: string;
  onCompose?: (name: Text) => void;
  ref?: Ref<MuralHandle>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recomposeRef = useRef<(col?: number, row?: number) => void>(() => {});
  const onComposeRef = useRef(onCompose);

  useEffect(() => {
    onComposeRef.current = onCompose;
  }, [onCompose]);

  useImperativeHandle(ref, () => ({ recompose: () => recomposeRef.current() }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let tiles: Tile[] = [];
    let cols = 0;
    let rows = 0;
    let size = 0;
    // Sempre 2×: as curvas ficam nítidas também em telas comuns.
    const scale = 2;
    let frame = 0;
    let current = start;
    let hovered = -1;
    let introduced = still.matches;

    const draw = (tile: Tile) => {
      const x = Math.round(tile.col * size * scale);
      const y = Math.round(tile.row * size * scale);
      const w = Math.round((tile.col + 1) * size * scale) - x;
      const h = Math.round((tile.row + 1) * size * scale) - y;
      const { ground, disc, core } = tile.colors;

      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.fillStyle = ground;
      ctx.fillRect(x, y, w, h);
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(tile.angle);
      const wedge = (radius: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(-w / 2, -h / 2);
        ctx.arc(-w / 2, -h / 2, radius, 0, QUARTER);
        ctx.fill();
      };
      wedge(w, disc);
      if (core) wedge(w / 2, core);
      ctx.restore();

      ctx.fillStyle = tile.shade > 0 ? `rgba(169,196,245,${tile.shade})` : `rgba(4,6,16,${-tile.shade * 2})`;
      ctx.fillRect(x, y, w, h);

      // Rejunte
      ctx.fillStyle = "rgba(4,6,16,0.45)";
      const line = scale;
      ctx.fillRect(x, y, w, line);
      ctx.fillRect(x, y, line, h);
    };

    const tick = (now: number) => {
      let moving = false;
      for (const tile of tiles) {
        if (tile.angle === tile.to) continue;
        const t = (now - tile.start) / tile.length;
        if (t < 1) moving = true;
        if (t <= 0) continue;
        tile.angle = t >= 1 ? tile.to : tile.from + (tile.to - tile.from) * ease(t);
        draw(tile);
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const turnTo = (tile: Tile, angle: number, delay: number, length: number) => {
      if (still.matches) {
        tile.angle = tile.to = angle;
        draw(tile);
        return;
      }
      tile.from = tile.angle;
      tile.to = angle;
      tile.start = performance.now() + delay;
      tile.length = length;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    /** Reorganiza as peças em onda, a partir de uma delas. */
    const compose = (col = cols - 1, row = 0) => {
      const { turn, name } = compositions[current];
      for (const tile of tiles) {
        const distance = Math.hypot(tile.col - col, tile.row - row);
        turnTo(
          tile,
          nextAngle(tile.to, turn(tile.col, tile.row, seed)),
          distance * 55,
          900,
        );
      }
      onComposeRef.current?.(name);
    };

    recomposeRef.current = (col, row) => {
      current = (current + 1) % compositions.length;
      compose(col, row);
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const unit = parseFloat(getComputedStyle(canvas).getPropertyValue("--tile"));
      cols = Math.max(1, Math.round(rect.width / (unit || 120)));
      size = rect.width / cols;
      rows = Math.ceil(rect.height / size - 0.05);
            canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);

      const { turn } = introduced ? compositions[current] : chance;
      tiles = Array.from({ length: cols * rows }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const angle = turn(col, row, seed) * QUARTER;
        return {
          col,
          row,
          colors: tileColors(col, row, seed),
          shade: (hash(col, row, seed + 11) - 0.5) * 0.13,
          angle,
          from: angle,
          to: angle,
          start: 0,
          length: 1,
        };
      });
      tiles.forEach(draw);
    };

    const tileAt = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const col = Math.floor((event.clientX - rect.left) / size);
      const row = Math.floor((event.clientY - rect.top) / size);
      return tiles[row * cols + col] && col < cols ? row * cols + col : -1;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const index = tileAt(event);
      if (index === hovered) return;
      hovered = index;
      if (index >= 0) turnTo(tiles[index], tiles[index].to + QUARTER, 0, 650);
    };
    const onLeave = () => {
      hovered = -1;
    };
    const onClick = (event: MouseEvent) => {
      const index = tileAt(event as PointerEvent);
      if (index >= 0) recomposeRef.current(tiles[index].col, tiles[index].row);
    };

    const resize = new ResizeObserver(build);
    resize.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    // As peças começam ao acaso e se organizam quando o mural entra na tela.
    let timer: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (introduced) {
          onComposeRef.current?.(compositions[current].name);
          return;
        }
        timer = setTimeout(() => {
          introduced = true;
          compose();
        }, 650);
      },
      { threshold: 0.25 },
    );
    seen.observe(canvas);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      seen.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [seed, start]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full cursor-pointer bg-dusk ${className ?? ""}`}
    />
  );
}
