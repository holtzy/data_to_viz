"use client";

import { useState } from "react";
import type { Demo } from "./skill-page";

/**
 * The demo video, behind its preview image (a screenshot with a play button): a click swaps the
 * image for the video and starts it, so nothing loads until someone wants to watch.
 */
export function DemoVideo({ demo }: { demo: Demo }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src={demo.src}
        width={demo.width}
        height={demo.height}
        controls
        autoPlay
        playsInline
        className="h-auto w-full rounded-xl bg-slate-100"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play the demo video"
      className="block w-full cursor-pointer overflow-hidden rounded-xl"
    >
      <img
        src={demo.poster}
        alt=""
        width={demo.width}
        height={demo.height}
        loading="lazy"
        className="h-auto w-full transition-transform duration-300 hover:scale-[1.01]"
      />
    </button>
  );
}
