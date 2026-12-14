'use client';

import { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/images/hero/new-body-same-foundation.mp4';
const POSTER_SRC = '/images/hero/new-body-same-foundation-poster.jpg';

/**
 * Hero figure: the rollout clip from "New Body, Same Foundation", cropped to
 * the seven bodies and their labels. It loops muted, plays only while on
 * screen, and stays on the poster frame for visitors who ask for less motion.
 */
export default function KinematicBand() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && inView) {
      // Autoplay can be refused (e.g. power saving); the button still works.
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [playing, inView]);

  return (
    <figure className="m-0">
      <div className="relative aspect-[1600/526] w-full overflow-hidden rounded-xl border border-gray-300/70 bg-[#c4c4c4] dark:border-gray-800">
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Seven characters of different body proportions walking with the same frozen foundation policy: original body, child, tall, large, heavy right arm, stiff right leg, and Unitree G1."
          className="absolute inset-0 block size-full object-cover"
        />
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-gray-200 pt-3 dark:border-gray-800">
        <p className="font-mono text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
          <span className="text-gray-700 dark:text-gray-300">Fig. 1</span> New
          Body, Same Foundation: Latent-Space Adaptation of Physics-Based
          Characters.
        </p>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="rounded-md border border-gray-300 px-3 py-1 font-mono text-[11px] text-gray-600 transition-colors hover:border-gray-900 hover:text-gray-900 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-400 dark:hover:text-gray-50"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </figcaption>
    </figure>
  );
}
