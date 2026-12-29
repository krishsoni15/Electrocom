'use client';

import React, { useRef, useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';

export function VideoWalkthrough() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  function startPlayback() {
    setStarted(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
  }

  function toggleMute() {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#091B36] shadow-[0_24px_60px_-15px_rgba(9,27,54,0.32)] ring-1 ring-slate-900/5">
      <video
        ref={videoRef}
        controls={started}
        playsInline
        preload="metadata"
        poster="/images/demo-film-poster.jpg"
        onPlay={() => setStarted(true)}
        className="aspect-video w-full object-cover"
        aria-label="Electrocom official product overview presentation film"
      >
        <source src="/videos/electrocom-overview.mp4" type="video/mp4" />
        Your browser does not support HTML5 video playback.
      </video>

      {!started && (
        <button
          type="button"
          onClick={startPlayback}
          aria-label="Play Electrocom product overview film"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#091B36]/65 via-transparent to-[#091B36]/10 text-white transition-colors duration-300 hover:from-[#091B36]/75"
        >
          {/* Crisp floating play orb */}
          <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F5B841]/90 bg-[#091B36]/80 shadow-[0_12px_36px_rgba(9,27,54,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#091B36]">
            <Play className="ml-1 h-7 w-7 fill-[#F5B841] text-[#F5B841]" />
          </span>

          {/* Clean bottom-left caption bar (zero clash with poster artwork) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-left">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5B841]">
                Official Demo Film · Hindi
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white drop-shadow">
                Electrocom Overview Presentation
              </p>
            </div>
            <span className="hidden rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm sm:inline-block">
              Click to Play
            </span>
          </div>
        </button>
      )}

      {started && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="absolute right-4 top-4 rounded-full border border-white/25 bg-[#091B36]/75 p-2 text-white backdrop-blur-xs hover:bg-[#091B36]"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
