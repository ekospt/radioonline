import type { RefObject } from "react";

interface FloatingPlayerBarProps {
  showDrawer: boolean;
  onToggleDrawer: () => void;
  stationCount: number;
  audioRef: RefObject<HTMLAudioElement | null>;
  volume: number;
  isMuted: boolean;
  accentColor?: string;
  glassBlur?: number;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onWaiting: () => void;
  onPlaying: () => void;
  onError: () => void;
}

export function FloatingPlayerBar({
  showDrawer,
  onToggleDrawer,
  stationCount,
  audioRef,
  volume,
  isMuted,
  accentColor = "#ffffff",
  glassBlur = 24,
  onToggleMute,
  onVolumeChange,
  onWaiting,
  onPlaying,
  onError,
}: FloatingPlayerBarProps) {
  return (
    <div
      className="w-full sm:w-auto sm:self-center rounded-full border border-white/[0.14] bg-zinc-950/60 px-3 py-2 shadow-2xl"
      style={{
        backdropFilter: `blur(${glassBlur}px)`,
        WebkitBackdropFilter: `blur(${glassBlur}px)`,
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        onWaiting={onWaiting}
        onPlaying={onPlaying}
        onError={onError}
      />

      <div className="flex items-center justify-between sm:justify-end gap-2.5">
        {/* Custom Volume Pill */}
        <div className="flex items-center gap-2 h-8 rounded-full border border-white/[0.08] bg-white/[0.05] px-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="text-zinc-300 hover:text-white transition cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07" />
              </svg>
            )}
          </button>

          <div className="relative flex items-center w-20 sm:w-24 h-3">
            <div className="w-full h-1 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-75"
                style={{
                  width: `${(isMuted ? 0 : volume) * 100}%`,
                  backgroundColor: accentColor,
                }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Volume"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Channels Drawer Toggle */}
        <button
          type="button"
          onClick={onToggleDrawer}
          className={`inline-flex items-center gap-2 h-8 rounded-full border px-3.5 text-xs font-semibold transition cursor-pointer ${
            showDrawer
              ? "border-white/25 bg-white/15 text-white"
              : "border-white/12 bg-white/[0.07] text-zinc-100 hover:bg-white/15"
          }`}
        >
          <svg className="h-3.5 w-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          <span>Channels</span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-mono tabular-nums leading-none text-zinc-300">
            {stationCount}
          </span>
          <svg
            className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
              showDrawer ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
