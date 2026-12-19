import type { LocationPreset, RadioStationItem } from "./RadioPlaylist";
import { ScrollArea } from "./ScrollArea";

interface RadioChannelGridProps {
  stations: RadioStationItem[];
  currentIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  locationLabel: string;
  presets: LocationPreset[];
  searchQuery: string;
  isLocating: boolean;
  accentColor: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onSelectPreset: (preset: LocationPreset) => void;
  onDetectLocation: () => void;
  onSelectStation: (index: number) => void;
}

export function RadioChannelGrid({
  stations,
  currentIndex,
  isPlaying,
  isLoading,
  locationLabel,
  presets,
  searchQuery,
  isLocating,
  accentColor,
  onSearchChange,
  onSearchSubmit,
  onSelectPreset,
  onDetectLocation,
  onSelectStation,
}: RadioChannelGridProps) {
  return (
    <div className="flex flex-1 flex-col min-h-0 gap-3">
      {/* Search + Near Me */}
      <div className="flex items-center gap-1.5">
        <form onSubmit={onSearchSubmit} className="relative flex-1 min-w-0">
          <svg
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search city or station..."
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.05] pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-400 outline-none focus:border-white/25 transition"
          />
        </form>

        <button
          type="button"
          onClick={onDetectLocation}
          disabled={isLocating}
          className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.05] hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition cursor-pointer shrink-0"
        >
          <svg className="h-3.5 w-3.5" style={{ color: accentColor }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <span>{isLocating ? "..." : "Near Me"}</span>
        </button>
      </div>

      {/* Single-Row Location Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {presets.map((preset) => {
          const active = locationLabel === preset.label;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                active
                  ? "text-zinc-950 font-semibold"
                  : "bg-white/[0.06] text-zinc-300 hover:bg-white/15"
              }`}
              style={active ? { backgroundColor: accentColor } : undefined}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Responsive 1-2 Column Channel Grid */}
      <ScrollArea
        className="flex-1 min-h-0"
        maxHeightClassName="max-h-[140px] sm:max-h-[260px]"
        thumbColor="rgba(255, 255, 255, 0.25)"
      >
        {isLoading ? (
          <p className="py-12 text-center text-xs text-zinc-400">
            Loading radio channels...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-1">
            {stations.map((st, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={st.stationuuid}
                  type="button"
                  onClick={() => onSelectStation(idx)}
                  className={`group flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                    isCurrent
                      ? "bg-white/[0.12] border-white/25"
                      : "bg-white/[0.04] border-white/[0.06] hover:bg-white/[0.09] hover:border-white/15"
                  }`}
                  style={
                    isCurrent ? { borderColor: `${accentColor}88` } : undefined
                  }
                >
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg overflow-hidden bg-zinc-900 border border-white/10">
                    {st.favicon ? (
                      <img
                        src={st.favicon}
                        alt={st.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <svg
                        className="h-4 w-4 text-zinc-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="12" r="2.5" />
                        <path d="M16.24 7.76a6 6 0 010 8.49m-8.48-.01a6 6 0 010-8.49" />
                      </svg>
                    )}

                    {isCurrent && isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                        <span className="flex items-end gap-0.5 h-3">
                          <span
                            className="w-0.5 h-2 rounded-full animate-pulse"
                            style={{ backgroundColor: accentColor }}
                          />
                          <span
                            className="w-0.5 h-3 rounded-full animate-pulse"
                            style={{
                              backgroundColor: accentColor,
                              animationDelay: "150ms",
                            }}
                          />
                          <span
                            className="w-0.5 h-1.5 rounded-full animate-pulse"
                            style={{
                              backgroundColor: accentColor,
                              animationDelay: "300ms",
                            }}
                          />
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div
                      className="truncate text-xs font-semibold leading-tight"
                      style={{
                        color: isCurrent ? accentColor : "#fafafa",
                      }}
                    >
                      {st.name}
                    </div>
                    <div className="truncate text-[10px] text-zinc-400 leading-tight mt-0.5">
                      {[
                        st.state || st.country || "Radio",
                        st.bitrate && st.bitrate > 0 ? `${st.bitrate}k` : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
