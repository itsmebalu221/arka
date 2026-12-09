import type { CSSProperties } from "react";
import { Stardust } from "./Stardust";
import "./cinematic-sunrise.css";

const stars: readonly [x: number, y: number, opacity: number, size: number, phase?: number][] = [
  [2.7, 18, .42, 1.2], [4.1, 44, .36, 1.1], [4.8, 8, .31, 1],
  [5.8, 29, .66, 1.5, 4.1], [6.4, 58, .36, 1], [7.4, 12, .54, 1.3],
  [8.1, 23, .51, 1.3, 2.3], [9.5, 15, .27, 1], [10.4, 35, .44, 1.2],
  [10.9, 6, .48, 1.2], [11.6, 50, .43, 1.2, 1.1], [12.2, 19, .39, 1.1],
  [12.7, 25, .71, 1.8, 0], [13.8, 13, .37, 1], [14.4, 21, .34, 1.1],
  [15.3, 31, .59, 1.4, 3.5], [16.5, 10, .41, 1.1], [17.1, 55, .29, 1],
  [18.2, 18, .57, 1.3, 5.2], [19.5, 7, .34, 1], [20.5, 27, .42, 1.2],
  [21.9, 15, .65, 1.6, 1.8], [23.8, 24, .32, 1], [25.5, 11, .51, 1.3],
  [27.7, 17, .36, 1.1], [29.9, 7, .26, 1], [32.4, 20, .43, 1.2, 4.6],
  [35.1, 11, .37, 1.1], [38.9, 16, .27, 1], [44.6, 8, .36, 1.1],
  [49.2, 18, .26, 1], [55.3, 11, .35, 1.1], [61.7, 6, .30, 1],
  [67.2, 15, .42, 1.2], [73.4, 9, .27, 1], [76.8, 19, .46, 1.2, 5.8],
  [81.5, 13, .34, 1], [86.4, 24, .33, 1.1], [90.8, 10, .43, 1.2],
  [94.6, 35, .28, 1], [97.3, 49, .36, 1.1],
];

const meteors = [
  { x: 11, y: 10, delay: .35, angle: 20, length: 4 },
  { x: 4, y: 6, delay: 2.95, angle: 25, length: 3 },
  { x: 24, y: 13, delay: 5.55, angle: 17, length: 3.6 },
  { x: 16, y: 4, delay: 8.15, angle: 22, length: 4.4 },
  { x: 7, y: 13, delay: 10.75, angle: 27, length: 3.2 },
];

export function CinematicSunriseBackground() {
  return (
    <div className="cinematic-sunrise" aria-hidden="true">
      <div className="horizon-scene">
        <div className="horizon-fields" />
        <div className="horizon-air" />
        <div className="horizon-diffusion" />
        <div className="horizon-line" />
      </div>
      <Stardust />
      <div className="hero-night-sky">
        {stars.map(([x, y, opacity, size, phase]) => (
          <span
            key={x}
            className="hero-star"
            data-twinkle={phase !== undefined ? "" : undefined}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              "--star-opacity": opacity,
              "--star-delay": `-${phase ?? 0}s`,
            } as CSSProperties}
          />
        ))}
        {meteors.map(({ x, y, delay, angle, length }) => (
          <span key={delay} className="hero-meteor" style={{
            left: `${x}%`,
            top: `${y}%`,
            "--meteor-delay": `${delay}s`,
            "--meteor-angle": `${angle}deg`,
            "--meteor-length": `${length}vw`,
          } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
