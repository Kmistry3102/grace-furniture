"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IntroLanding } from "./IntroLanding";
import { Logo } from "./Logo";
import { Mark } from "./Mark";

/** If the film has not started, or stalls, for this long, show the site instead. */
const STALL_TIMEOUT_MS = 6000;
/** Longest wait for buffering; after this, play with whatever has arrived. */
const BUFFER_WAIT_MS = 2500;

/** The film fades from the framed logo to ivory over this last stretch. */
const CLOSING_FADE_S = 0.5;

/**
 * `loading`: buffering, with the g shown meanwhile. `landing`: the logo leaves the film for
 * the header as the page appears. `lifted`: skipped or failed.
 */
type Phase = "loading" | "film" | "landing" | "lifted";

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
 * Plays the brand film once: the g is drawn and built, then a kitchen assembles around it.
 * Browsers usually block sound until the visitor interacts, so it tries with sound, falls
 * back to muted, and offers a sound button. Styled by `.splash*` in globals.css.
 */
export function IntroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  /** Stops the timers and any pending start, so Skip cannot be undone by them. */
  const cancelStart = useRef(() => {});
  const [phase, setPhase] = useState<Phase>("loading");
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = video.current;
    const skip =
      document.documentElement.classList.contains("no-intro") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    // preload="none" means nothing is downloaded unless we get past this line.
    if (!el || skip) return;

    let stallTimer: ReturnType<typeof setTimeout>;
    let bufferTimer: ReturnType<typeof setTimeout>;
    const watch = () => {
      clearTimeout(stallTimer);
      stallTimer = setTimeout(() => {
        el.pause();
        setPhase("lifted");
      }, STALL_TIMEOUT_MS);
    };
    const playing = () => {
      clearTimeout(stallTimer);
      setPhase((phase) => (phase === "loading" ? "film" : phase));
    };
    const play = () => {
      clearTimeout(bufferTimer);
      el.removeEventListener("canplaythrough", play);
      el.muted = false;
      el.play().catch((error: DOMException) => {
        // Any other failure is handled by the stall timer.
        if (error.name !== "NotAllowedError") return;
        el.muted = true;
        // Refused even without sound, as in the iPhone's Low Power Mode: open the site.
        el.play().catch((error: DOMException) => {
          if (error.name === "NotAllowedError") setPhase("lifted");
        });
      });
    };
    // Browsers hold back media in background tabs, so begin once the page is in view,
    // then wait until enough has loaded to play to the end without stopping.
    const begin = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", begin);
      watch();
      bufferTimer = setTimeout(play, BUFFER_WAIT_MS);
      el.addEventListener("canplaythrough", play);
      el.preload = "auto";
      el.load();
    };
    const cancel = () => {
      clearTimeout(stallTimer);
      clearTimeout(bufferTimer);
      document.removeEventListener("visibilitychange", begin);
      el.removeEventListener("canplaythrough", play);
      el.removeEventListener("playing", playing);
      el.removeEventListener("waiting", watch);
    };
    cancelStart.current = cancel;
    el.addEventListener("playing", playing);
    el.addEventListener("waiting", watch);
    document.addEventListener("visibilitychange", begin);
    begin();
    return cancel;
  }, []);

  // Hand over to the page just as the film starts to fade; `ended` is the fallback.
  const land = () => setPhase((phase) => (phase === "film" ? "landing" : phase));
  useEffect(() => {
    if (phase !== "film") return;
    let frame = requestAnimationFrame(function check() {
      const el = video.current;
      if (el && el.currentTime >= el.duration - CLOSING_FADE_S) land();
      else frame = requestAnimationFrame(check);
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const skipIntro = () => {
    cancelStart.current();
    video.current?.pause();
    setPhase("lifted");
  };
  const setSound = (on: boolean) => {
    if (video.current) video.current.muted = !on;
  };
  const soundLabel = muted ? "Turn on sound" : "Mute";

  return (
    <>
      <div
        className={cn(
          "splash",
          phase === "film" && "splash-playing",
          phase === "lifted" && "splash-lifting",
          phase === "landing" && "splash-landing",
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
          onEnded={land}
        >
          <source
            src="/video/grace-intro-phone.mp4"
            type="video/mp4"
            media="(max-aspect-ratio: 1/1)"
          />
          <source src="/video/grace-kitchen-wide.mp4" type="video/mp4" />
        </video>
        {(phase === "loading" || phase === "film") && (
          <Mark tone="reverse" className="splash-loading" aria-hidden="true" />
        )}
        <Logo tone="reverse" className="splash-still" aria-hidden="true" />
        <div className="splash-controls">
          {(phase === "loading" || phase === "film") && (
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
      {phase === "landing" && <IntroLanding video={video} />}
    </>
  );
}
