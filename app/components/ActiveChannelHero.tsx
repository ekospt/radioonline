import { useEffect, useState } from "react";
import type { RadioStationItem } from "./RadioPlaylist";

interface ActiveChannelHeroProps {
  station: RadioStationItem;
  locationLabel: string;
  nowPlayingTitle: string | null;
  coverImageUrl?: string | null;
  isPlaying: boolean;
  isBuffering: boolean;
  hasError: boolean;
  accentColor?: string;
  onTogglePlay: () => void;
  onSwitchStation: (delta: number) => void;
}

const STORAGE_FAV_KEY = "wallpaper_radio_favs_v1";

export function ActiveChannelHero({
  station,
  locationLabel,
  nowPlayingTitle,
  coverImageUrl,
  isPlaying,
  isBuffering,
  hasError,
  accentColor = "#ffffff",
  onTogglePlay,
  onSwitchStation,
}: ActiveChannelHeroProps) {
  const [ytCoverStage, setYtCoverStage] = useState<"maxres" | "mq" | "failed">(
    "maxres"
  );
  const [faviconFailed, setFaviconFailed] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    setYtCoverStage("maxres");
  }, [coverImageUrl]);

  useEffect(() => {
    setFaviconFailed(false);
    setIsSwitching(true);
    const t = setTimeout(() => setIsSwitching(false), 260);
    return () => clearTimeout(t);
  }, [station.stationuuid, station.favicon]);

  const resolvedYtCover =
    coverImageUrl && ytCoverStage !== "failed"
      ? ytCoverStage === "mq"
        ? coverImageUrl.replace("maxresdefault.jpg", "mqdefault.jpg")
        : coverImageUrl
      : null;

  const activeArtwork = resolvedYtCover
    ? resolvedYtCover
    : station.favicon && !faviconFailed
    ? station.favicon
    : null;

  const isShowingYtCover = Boolean(resolvedYtCover);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAV_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isFav = favorites.includes(station.stationuuid);

  const toggleFavorite = () => {
    setFavorites((prev) => {
      const next = prev.includes(station.stationuuid)
        ? prev.filter((id) => id !== station.stationuuid)
        : [station.stationuuid, ...prev];
      try {
        localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const tags = (station.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="flex flex-col items-center text-center gap-5 sm:gap-6 w-full max-w-3xl mx-auto">
      {/* Spinning Picture-Disc Vinyl Record + Animated Tonearm */}
      <div className="relative flex items-center justify-center shrink-0">
        {/* Subtle Buffering Pulse Ring */}
        {isBuffering && (
          <div
            className="pointer-events-none absolute inset-0 rounded-full border-2 animate-ping opacity-30"
            style={{ borderColor: accentColor }}
          />
        )}

        <div
          className={`relative flex h-48 w-48 sm:h-60 sm:w-60 lg:h-64 lg:w-64 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-zinc-900 bg-gradient-to-br from-zinc-800 to-zinc-950 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)] animate-vinyl transition-all duration-300 ${
            isSwitching
              ? "scale-90 opacity-60"
              : isPlaying
              ? "scale-100 opacity-100 brightness-100"
              : "scale-[0.97] opacity-90 brightness-75"
          }`}
          style={{
            animationPlayState: isPlaying && !isSwitching ? "running" : "paused",
            borderColor: isPlaying ? `${accentColor}55` : undefined,
            boxShadow: isPlaying
              ? `0 28px 70px -15px rgba(0,0,0,0.85), 0 0 50px -12px ${accentColor}44`
              : undefined,
          }}
        >
          {/* Full-Disc Artwork */}
          {activeArtwork ? (
            <img
              src={activeArtwork}
              alt={isShowingYtCover && nowPlayingTitle ? nowPlayingTitle : station.name}
              onError={() => {
                if (isShowingYtCover) {
                  setYtCoverStage((prev) =>
                    prev === "maxres" ? "mq" : "failed"
                  );
                } else {
                  setFaviconFailed(true);
                }
              }}
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              className="h-16 w-16 sm:h-20 sm:w-20 text-white/40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="2.5" />
              <path d="M16.24 7.76a6 6 0 010 8.49m-8.48-.01a6 6 0 010-8.49m11.31-2.82a10 10 0 010 14.14m-14.14 0a10 10 0 010-14.14" />
            </svg>
          )}

          {/* Vinyl Grooves & Sheen Overlay */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at center, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 6px), conic-gradient(from 45deg, rgba(255,255,255,0.12), transparent 25%, rgba(255,255,255,0.08) 50%, transparent 75%, rgba(255,255,255,0.12))",
            }}
          />
          <div className="pointer-events-none absolute inset-2 rounded-full border border-white/15" />

          {/* Center Spindle Ring & Hole */}
          <div className="pointer-events-none absolute h-10 w-10 rounded-full border border-white/25 bg-black/35 backdrop-blur-sm flex items-center justify-center">
            <div className="h-3.5 w-3.5 rounded-full border border-white/30 bg-zinc-950 shadow-inner" />
          </div>
        </div>

        {/* Turntable Tonearm (lifts on switch, swings onto disc when playing, parks when paused) */}
        <div
          className={`pointer-events-none absolute -top-2 -right-5 sm:-top-3 sm:-right-7 z-20 origin-[70%_15%] transition-transform duration-500 ease-out ${
            isPlaying && !isSwitching ? "rotate-[24deg]" : "rotate-[-4deg]"
          }`}
        >
          <svg
            className="h-32 w-16 sm:h-40 sm:w-20 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
            viewBox="0 0 80 160"
            fill="none"
          >
            {/* Pivot Base */}
            <circle cx="56" cy="24" r="16" fill="#18181b" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <circle cx="56" cy="24" r="7" fill="#3f3f46" />
            {/* Counterweight */}
            <rect x="49" y="2" width="14" height="10" rx="3" fill="#52525b" />
            {/* Tonearm Tube */}
            <path
              d="M56 24 L56 88 L36 128"
              stroke="#e4e4e7"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M56 24 L56 88 L36 128"
              stroke="#71717a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Headshell & Stylus */}
            <g transform="translate(27, 124) rotate(26)">
              <rect x="0" y="0" width="12" height="22" rx="3" fill="#27272a" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
              <rect x="3" y="16" width="6" height="5" rx="1" fill={accentColor} />
            </g>
          </svg>
        </div>
      </div>

      {/* Station Title, Tags, Now Playing Song & Actions */}
      <div
        className={`flex flex-col items-center text-center min-w-0 w-full gap-3 sm:gap-3.5 transition-all duration-300 ${
          isSwitching ? "opacity-50 translate-y-1" : "opacity-100 translate-y-0"
        }`}
      >
        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight text-white leading-[1.05] drop-shadow-md break-words max-w-full">
          {station.name}
        </h1>

        {/* Genre / Location Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {tags.length > 0 ? (
            tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium capitalize text-white/90 backdrop-blur-md"
              >
                {tag}
              </span>
            ))
          ) : (
            <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium text-white/90 backdrop-blur-md">
              {station.state || station.country || locationLabel}
            </span>
          )}
          {station.bitrate && station.bitrate > 0 ? (
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-mono text-white/85 backdrop-blur-md">
              {station.bitrate}k {station.codec || "Audio"}
            </span>
          ) : null}
        </div>

        {/* Equalizer + Current Song Line */}
        <div className="flex items-center justify-center gap-2 text-sm sm:text-lg font-medium text-zinc-200/95 min-w-0 max-w-full">
          <span className="flex items-end gap-0.5 h-3.5 shrink-0">
            <span
              className={`w-0.5 rounded-full ${
                isPlaying ? "h-2 animate-pulse" : "h-1.5 opacity-50"
              }`}
              style={{ backgroundColor: accentColor }}
            />
            <span
              className={`w-0.5 rounded-full ${
                isPlaying ? "h-3.5 animate-pulse" : "h-2.5 opacity-50"
              }`}
              style={{
                backgroundColor: accentColor,
                animationDelay: "150ms",
              }}
            />
            <span
              className={`w-0.5 rounded-full ${
                isPlaying ? "h-2.5 animate-pulse" : "h-1.5 opacity-50"
              }`}
              style={{
                backgroundColor: accentColor,
                animationDelay: "300ms",
              }}
            />
          </span>

          <span className="truncate">
            {hasError
              ? "Stream unavailable, try another station"
              : isBuffering
              ? "Connecting stream..."
              : nowPlayingTitle
              ? nowPlayingTitle
              : `${station.state || station.country || locationLabel} · Live Radio`}
          </span>
        </div>

        {/* Action Buttons: Big Play/Pause, Favorite, Prev/Next, Location */}
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="flex h-14 w-14 items-center justify-center rounded-full text-zinc-950 shadow-xl transition hover:scale-105 active:scale-95 cursor-pointer"
            style={{ backgroundColor: accentColor }}
          >
            {isBuffering ? (
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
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
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6.5" y="5.5" width="3.75" height="13" rx="1.2" />
                <rect x="13.75" y="5.5" width="3.75" height="13" rx="1.2" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.5 5.5v13l10.5-6.5z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={toggleFavorite}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition cursor-pointer"
          >
            <svg
              className={`h-4 w-4 transition ${
                isFav ? "text-rose-400 fill-rose-400" : "text-white"
              }`}
              viewBox="0 0 24 24"
              fill={isFav ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSwitchStation(-1)}
            aria-label="Previous station"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onSwitchStation(1)}
            aria-label="Next station"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          <div className="inline-flex items-center gap-1.5 pl-1 text-xs font-medium text-zinc-200/85">
            <svg className="h-4 w-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
            <span>{locationLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
