"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IntroRoom } from "./IntroRoom";
import { Logo } from "./Logo";

/** If the video has not started by now (slow network, autoplay blocked), show the site instead. */
const START_TIMEOUT_MS = 4000;

/** Once the film ends, `room` plays the furniture scene that leads into the site. */
type Phase = "film" | "room";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg {...iconProps}>
      <path d="M11 5 6.5 9H3v6h3.5L11 19Z" fill="currentColor" />
      <path
        d={
          muted
            ? "m16 9.5 5 5m0-5-5 5"
            : "M15 9.2a4 4 0 0 1 0 5.6M17.8 6.4a8 8 0 0 1 0 11.2"
        }
      />
    </svg>
  );
}

function SkipIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 5.5v13l10-6.5Z" fill="currentColor" />
      <path d="M19 5.5v13" />
    </svg>
  );
}

/**
 * Plays the brand film once, then a room furnishes itself and leads into the site.
 * Browsers usually block sound until the visitor interacts, so it tries with sound, falls
 * back to muted, and offers a sound button. Styled by `.splash*` in globals.css.
 */
export function IntroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("film");
  /** Skipped, or the film could not play: lift the intro away. */
  const [lifting, setLifting] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = video.current;
    const skip =
      document.documentElement.classList.contains("no-intro") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    // preload="none" means nothing is downloaded unless we get past this line.
    if (!el || skip) return;

    const timer = setTimeout(() => {
      el.pause();
      setLifting(true);
    }, START_TIMEOUT_MS);
    const started = () => clearTimeout(timer);
    el.addEventListener("playing", started);
    el.muted = false;
    el.play().catch((error: DOMException) => {
      // Any other failure is handled by the timeout.
      if (error.name !== "NotAllowedError") return;
      el.muted = true;
      el.play().catch(() => {});
    });
    return () => {
      clearTimeout(timer);
      el.removeEventListener("playing", started);
    };
  }, []);

  const skipIntro = () => {
    video.current?.pause();
    setLifting(true);
  };
  const setSound = (on: boolean) => {
    if (video.current) video.current.muted = !on;
  };
  const soundLabel = muted ? "Turn on sound" : "Mute";

  return (
    <div
      className={cn(
        "splash",
        lifting ? "splash-lifting" : phase === "room" && "splash-opening",
      )}
    >
      <video
        ref={video}
        className="splash-video"
        preload="none"
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        onPlay={(e) => setMuted(e.currentTarget.muted)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onClick={() => setSound(true)}
        onEnded={() => setPhase("room")}
      >
        <source
          src="/video/grace-g-tall.mp4"
          type="video/mp4"
          media="(max-aspect-ratio: 1/1)"
        />
        <source src="/video/grace-g-wide.mp4" type="video/mp4" />
      </video>
      <Logo tone="reverse" className="splash-still" aria-hidden="true" />
      {phase === "room" && <IntroRoom />}
      <div className="splash-controls">
        {phase === "film" && (
          <button
            type="button"
            aria-label={soundLabel}
            title={soundLabel}
            onClick={() => setSound(muted)}
          >
            <SoundIcon muted={muted} />
          </button>
        )}
        <button
          type="button"
          aria-label="Skip intro"
          title="Skip intro"
          onClick={skipIntro}
        >
          <SkipIcon />
        </button>
      </div>
    </div>
  );
}
