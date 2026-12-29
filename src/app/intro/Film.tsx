"use client";

import { SkipForward } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { prepareSunrise } from "@/components/hero/SunriseArrival";
import "./intro.css";

export const introKey = "arka.intro.seen";

export function Film({ still = false, onExit }: { still?: boolean; onExit?: () => void }) {
  const router = useRouter();
  const player = useRef<HTMLVideoElement>(null);
  const [hold, setHold] = useState(still);
  const exit = useCallback(() => {
    if (onExit) onExit();
    else router.replace("/", { scroll: false });
  }, [onExit, router]);

  useEffect(() => {
    if (onExit) return;
    router.prefetch("/");
    try {
      localStorage.setItem(introKey, "1");
    } catch {
      // Explicit replay also works when storage is disabled.
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") exit();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [router, exit, onExit]);

  useEffect(() => {
    const video = player.current;
    if (onExit && !hold && !video?.closest("dialog")?.open) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (hold || !video || preference.matches) {
      const timer = window.setTimeout(exit, onExit ? 0 : 650);
      return () => window.clearTimeout(timer);
    }

    const suffix = window.matchMedia("(orientation: portrait)").matches ? "-mobile" : "";
    const lastFrame = new Image();
    lastFrame.src = `/intro/ivory${suffix}.webp`;
    const enterHome = () => {
      if (lastFrame.naturalWidth && !preference.matches) {
        prepareSunrise(lastFrame, getComputedStyle(video).objectFit);
      }
      exit();
    };

    let mounted = true;
    const fallback = () => setHold(true);
    const timeout = window.setTimeout(exit, 6500);
    const started = () => window.clearTimeout(timeout);
    video.addEventListener("playing", started, { once: true });
    preference.addEventListener("change", fallback);
    video.addEventListener("ended", enterHome, { once: true });
    video.src = `/intro/sunbirth${suffix}.mp4`;
    video.play().catch(() => {
      if (mounted) fallback();
    });
    return () => {
      mounted = false;
      window.clearTimeout(timeout);
      video.removeEventListener("playing", started);
      video.removeEventListener("ended", enterHome);
      preference.removeEventListener("change", fallback);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [hold, exit, onExit]);

  if (hold) return <div className="film-hold" />;
  return (
    <>
      <video
        ref={player}
        aria-label="A newborn Sun transforms into the ARKA logo"
        autoPlay
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        onError={() => setHold(true)}
      />
      <button className="film-skip" type="button" aria-keyshortcuts="Escape" onClick={exit}>
        Skip intro <SkipForward size={15} aria-hidden="true" />
      </button>
    </>
  );
}
