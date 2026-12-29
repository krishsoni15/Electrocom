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
    <div className="group relative overflow-hidden border border-[#E2DFD7] bg-[#091B36] shadow-2xl shadow-slate-900/15">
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
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#091B36]/45 text-white transition-colors hover:bg-[#091B36]/35"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-1 h-7 w-7 fill-white text-white" />
          </span>
          <div className="text-center">
            <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FCD34D]">
              Official Demo Film · Hindi
            </div>
            <div className="font-editorial mt-1 text-3xl font-medium tracking-tight text-white">
              Electrocom Overview Presentation
            </div>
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
