import type { RefObject } from "react";
import type { RadioStationItem } from "./RadioPlaylist";

interface RadioPlayerProps {
  audioRef: RefObject<HTMLAudioElement | null>;
  station: RadioStationItem;
  locationLabel: string;
  isPlaying: boolean;
  isBuffering: boolean;
  hasError: boolean;
  volume: number;
  isMuted: boolean;
  accentColor?: string;
  onTogglePlay: () => void;
  onSwitchStation: (delta: number) => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onWaiting: () => void;
  onPlaying: () => void;
  onError: () => void;
}

export function RadioPlayer({
  audioRef,
  station,
  locationLabel,
  isPlaying,
  isBuffering,
  hasError,
  volume,
  isMuted,
  accentColor = "#ffffff",
  onTogglePlay,
  onSwitchStation,
  onToggleMute,
  onVolumeChange,
  onWaiting,
  onPlaying,
  onError,
}: RadioPlayerProps) {
  return (
    <div className="flex flex-col gap-3">
      <audio
        ref={audioRef}
        preload="none"
        onWaiting={onWaiting}
        onPlaying={onPlaying}
        onError={onError}
      />

      {/* Spotify-Embed Style Hero Header */}
      <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-2.5">
        {/* Square Cover Artwork */}
        <div
          className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-lg overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10"
          style={
            isPlaying
              ? {
                  borderColor: `${accentColor}66`,
                  boxShadow: `0 4px 20px -4px ${accentColor}55`,
                }
              : undefined
          }
        >
          {station.favicon ? (
            <img
              src={station.favicon}
              alt={station.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <svg
              className="h-6 w-6"
              style={{
                color: isPlaying ? accentColor : "rgba(255,255,255,0.45)",
              }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="12" r="2.5" />
              <path d="M16.24 7.76a6 6 0 010 8.49m-8.48-.01a6 6 0 010-8.49m11.31-2.82a10 10 0 010 14.14m-14.14 0a10 10 0 010-14.14" />
            </svg>
          )}
        </div>

        {/* Station Info */}
        <div className="min-w-0 flex-1 flex flex-col justify-center gap-1">
          <div className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-400 truncate">
              {locationLabel}
            </span>
          </div>

          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-white leading-tight">
              {station.name}
            </div>
            <div className="truncate text-[11px] text-zinc-400 leading-tight mt-0.5">
              {hasError
                ? "Stream unavailable"
                : isBuffering
                ? "Connecting..."
                : [station.state || station.country, station.tags]
                    .filter(Boolean)
                    .join(" · ") || "Internet Radio"}
            </div>
          </div>
        </div>

        {/* Aligned Transport Cluster: Prev / Play-Pause / Next */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onSwitchStation(-1)}
            aria-label="Previous station"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-950 shadow-lg transition hover:scale-105 active:scale-95 cursor-pointer"
            style={{ backgroundColor: accentColor }}
          >
            {isBuffering ? (
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="opacity-85"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                />
              </svg>
            ) : isPlaying ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6.5" y="5.5" width="3.75" height="13" rx="1.2" />
                <rect x="13.75" y="5.5" width="3.75" height="13" rx="1.2" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.5 5.5v13l10.5-6.5z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSwitchStation(1)}
            aria-label="Next station"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Compact Volume Bar */}
      <div className="flex items-center gap-2 px-1">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute" : "Mute"}
          className="text-zinc-400 hover:text-zinc-200 transition cursor-pointer"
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
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={isMuted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          className="h-1 flex-1 cursor-pointer"
          style={{ accentColor }}
        />
      </div>
    </div>
  );
}
