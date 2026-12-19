import { ScrollArea } from "./ScrollArea";

export interface RadioStationItem {
  stationuuid: string;
  name: string;
  url_resolved: string;
  country: string;
  countrycode: string;
  state: string;
  tags: string;
  favicon: string;
  bitrate?: number;
  codec?: string;
}

export interface LocationPreset {
  label: string;
  type: "country" | "search";
  value: string;
}

interface RadioPlaylistProps {
  stations: RadioStationItem[];
  currentIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  showLocationTools: boolean;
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

export function RadioPlaylist({
  stations,
  currentIndex,
  isPlaying,
  isLoading,
  showLocationTools,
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
}: RadioPlaylistProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-black/35 p-2">
      {/* Optional Collapsible Location & Search Tools */}
      {showLocationTools && (
        <div className="flex flex-col gap-2 pb-2 mb-2 border-b border-white/[0.08]">
          <div className="flex items-center gap-1.5">
            <form onSubmit={onSearchSubmit} className="relative flex-1 min-w-0">
              <svg
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-400"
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
                className="w-full rounded-lg border border-white/[0.08] bg-white/[0.06] pl-7 pr-2.5 py-1 text-[11px] text-white placeholder-zinc-400 outline-none focus:border-white/25"
              />
            </form>

            <button
              type="button"
              onClick={onDetectLocation}
              disabled={isLocating}
              className="rounded-lg bg-white/[0.08] hover:bg-white/15 px-2 py-1 text-[11px] font-medium text-zinc-200 transition cursor-pointer shrink-0"
            >
              {isLocating ? "..." : "Near Me"}
            </button>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {presets.map((preset) => {
              const active = locationLabel === preset.label;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onSelectPreset(preset)}
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium transition cursor-pointer ${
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
        </div>
      )}

      {/* Spotify-Embed Style Numbered Tracklist */}
      <ScrollArea
        maxHeightClassName={showLocationTools ? "max-h-[136px]" : "max-h-[184px]"}
        thumbColor="rgba(255, 255, 255, 0.25)"
      >
        <div className="flex flex-col">
          {isLoading ? (
            <p className="py-6 text-center text-xs text-zinc-400">
              Loading stations...
            </p>
          ) : (
            stations.map((st, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={st.stationuuid}
                  type="button"
                  onClick={() => onSelectStation(idx)}
                  className={`group flex items-center justify-between gap-2.5 rounded-lg px-2 py-1.5 text-left transition cursor-pointer ${
                    isCurrent
                      ? "bg-white/[0.1]"
                      : "hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span
                      className="text-[11px] font-mono w-4 text-right shrink-0 tabular-nums"
                      style={{
                        color: isCurrent ? accentColor : "rgba(255,255,255,0.45)",
                      }}
                    >
                      {idx + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div
                        className="truncate text-xs font-medium leading-tight"
                        style={{
                          color: isCurrent ? accentColor : "#fafafa",
                        }}
                      >
                        {st.name}
                      </div>
                      <div className="truncate text-[10px] text-zinc-400 leading-tight mt-0.5">
                        {[st.state || st.country, st.tags]
                          .filter(Boolean)
                          .join(" · ") || "Internet Radio"}
                      </div>
                    </div>
                  </div>

                  {isCurrent && isPlaying && (
                    <span className="flex items-end gap-0.5 h-3 shrink-0 pr-1">
                      <span
                        className="w-0.5 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span
                        className="w-0.5 h-3 rounded-full animate-pulse"
                        style={{ backgroundColor: accentColor, animationDelay: "150ms" }}
                      />
                      <span
                        className="w-0.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: accentColor, animationDelay: "300ms" }}
                      />
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
