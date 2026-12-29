"use client";

import { useCallback, useRef, useState } from "react";
import { Film, introKey } from "@/app/intro/Film";
import { SunriseArrival } from "./SunriseArrival";

// Open before the initial hero paint. The dialog stays closed without JS,
// on internal navigation and when a visitor follows a homepage anchor.
const firstVisit = `(() => {
  const dialog = document.currentScript.previousElementSibling;
  if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (localStorage.getItem("${introKey}")) return;
    localStorage.setItem("${introKey}", "1");
    dialog.showModal();
    // Never strand visitors if hydration fails.
    setTimeout(() => {
      if (!dialog.querySelector("video[src]")) dialog.close();
    }, 6000);
  } catch {
    // Skip automatically when storage or modal support is unavailable.
  }
})();`;

export function HomeIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [finished, setFinished] = useState(false);
  const dismiss = useCallback(() => {
    dialog.current?.close();
    setFinished(true);
  }, []);

  if (finished) return <SunriseArrival />;
  return (
    <>
      <dialog
        ref={dialog}
        className="film-dialog"
        aria-label="ARKA Technospace introduction"
        onClose={dismiss}
        suppressHydrationWarning
      >
        <Film onExit={dismiss} />
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: firstVisit }} />
      <SunriseArrival />
    </>
  );
}
