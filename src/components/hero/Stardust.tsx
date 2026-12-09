"use client";

import { useEffect, useRef } from "react";

function seededRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function drawDust(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const random = seededRandom(6231);
  const gridSize = 32;
  const grid = Array.from({ length: gridSize ** 2 }, random);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  function noise(x: number, y: number) {
    const row = Math.floor(y);
    const column = Math.floor(x);
    const i = row * gridSize + column;
    const across = smooth(x - column);
    return mix(
      mix(grid[i], grid[i + 1], across),
      mix(grid[i + gridSize], grid[i + gridSize + 1], across),
      smooth(y - row),
    );
  }

  const { width, height } = canvas;
  const image = ctx.createImageData(width, height);
  for (let py = 0; py < height; py++) {
    const y = py / (height - 1);
    const warm = smooth(y);
    const fade = Math.sin(Math.PI * y) ** 1.3;
    const bend = .11 + .34 * y ** 1.65 + .035 * Math.sin(y * Math.PI * 2);
    for (let px = 0; px < width; px++) {
      const x = px / (width - 1);
      const cloud = .68 * noise(x * 8, y * 6) + .32 * noise(x * 24, y * 18);
      const offset = x - bend - .07 * (cloud - .5);
      const broad = Math.exp(-((offset / .24) ** 2));
      const thread = Math.exp(-(((offset - .054) / .105) ** 2));
      const shaded = 1 - .63 * Math.exp(-(((x - .5) / .25) ** 2 + ((y - .47) / .27) ** 2));
      const i = (py * width + px) * 4;
      image.data[i] = mix(129, 190, warm);
      image.data[i + 1] = mix(137, 98, warm);
      image.data[i + 2] = mix(156, 54, warm);
      image.data[i + 3] = 255 * fade * shaded * (.24 * broad + .20 * thread) * cloud ** 1.6;
    }
  }
  ctx.putImageData(image, 0, 0);
}

export function Stardust() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) drawDust(canvas.current);
  }, []);

  return <canvas ref={canvas} className="hero-stardust" width={420} height={270} />;
}
