"use client";

import { useLayoutEffect, useRef } from "react";
import "./sunrise-arrival.css";

// The intro and home share a client-side navigation. Pass the loaded still
// once, without adding a query parameter or persisting it across visits.
type Arrival = { frame: HTMLImageElement; fit: string };
let pending: Arrival | undefined;

export function prepareSunrise(frame: HTMLImageElement, fit: string) {
  pending = { frame, fit };
}

export function SunriseArrival() {
  const layer = useRef<HTMLDivElement>(null);
  const arrival = useRef<Arrival | undefined>(undefined);

  useLayoutEffect(() => {
    arrival.current ??= pending;
    pending = undefined;
    const overlay = layer.current;
    const still = arrival.current;
    if (!overlay || !still || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const horizon = document.querySelector(".horizon-line");
    if (!horizon) return;

    // Measure the responsive scene itself, including the mobile horizon offset.
    const distance = horizon.getBoundingClientRect().top - window.innerHeight / 2;
    overlay.style.setProperty("--descent", `${distance}px`);
    overlay.style.setProperty("--frame", `url("${still.frame.src}")`);
    overlay.style.setProperty("--fit", still.fit);
    overlay.hidden = false;

    const finish = () => {
      overlay.hidden = true;
      arrival.current = undefined;
      window.removeEventListener("resize", finish);
    };
    window.addEventListener("resize", finish);
    const timer = window.setTimeout(finish, 2400);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", finish);
      overlay.hidden = true;
    };
  }, []);

  return <div ref={layer} className="sunrise-arrival" aria-hidden="true" hidden><span /></div>;
}
