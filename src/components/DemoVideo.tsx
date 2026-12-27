"use client";

import { useEffect, useRef } from "react";

/** The product recording. It loops silently, unless the visitor prefers less motion. */
export default function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A browser may refuse autoplay. The controls are there for that case.
    ref.current?.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src="/demo.mp4"
      poster="/demo-poster.jpg"
      width={1600}
      height={900}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      aria-label="Screen recording of Cortiq AI: a YouTube link is added to a board, connected to a chat, and turned into a summary and a two-minute script."
      className="block h-auto w-full rounded-xl border border-line"
    />
  );
}
