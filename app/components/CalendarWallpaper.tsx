import { useEffect, useRef, useState } from "react";
import { LOCATION_PRESETS, useRadioPlayer } from "../hooks/useRadioPlayer";
import { extractDominantColor, hashColorFromName } from "../utils/colorExtract";
import { ActiveChannelHero } from "./ActiveChannelHero";
import { FloatingPlayerBar } from "./FloatingPlayerBar";
import { GlassCard } from "./GlassCard";
import { NatureBackground } from "./NatureBackground";
import { RadioChannelGrid } from "./RadioChannelGrid";

const ACCENT_COLOR = "#ffffff";
const GLASS_BLUR = 28;
const BG_DIM = 35;
const BG_BLUR = 20;

export function CalendarWallpaper() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [stationColor, setStationColor] = useState<string>("#b91c1c");
  const [ytThumbId, setYtThumbId] = useState<string | null>(null);
  const dockRef = useRef<HTMLElement | null>(null);

  const radio = useRadioPlayer();

  // Close Channels drawer when clicking outside or pressing Escape
  useEffect(() => {
    if (!showDrawer) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setShowDrawer(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowDrawer(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showDrawer]);

  // Sync browser tab title with active station & song
  useEffect(() => {
    const name = radio.station?.name || "Ambient Radio";
    if (radio.isPlaying) {
      document.title = radio.nowPlayingTitle
        ? `▶ ${name} — ${radio.nowPlayingTitle}`
        : `▶ ${name} · Live Radio`;
    } else {
      document.title = `${name} — Ambient Radio`;
    }
  }, [radio.station?.name, radio.nowPlayingTitle, radio.isPlaying]);

  // Extract dominant color from active station artwork
  useEffect(() => {
    let cancelled = false;
    const fallback = hashColorFromName(radio.station?.name || "Radio");
    setStationColor(fallback);

    if (radio.station?.favicon) {
      extractDominantColor(radio.station.favicon, radio.station.name).then(
        (color) => {
          if (!cancelled) setStationColor(color);
        }
      );
    }
    return () => {
      cancelled = true;
    };
  }, [radio.station?.stationuuid, radio.station?.favicon, radio.station?.name]);

  // Fetch YouTube thumbnail for current song
  useEffect(() => {
    if (!radio.nowPlayingTitle) {
      setYtThumbId(null);
      return;
    }

    let cancelled = false;
    fetch(`/api/youtube-search?q=${encodeURIComponent(radio.nowPlayingTitle)}`)
      .then((res) => res.json() as Promise<{ videoId?: string | null }>)
      .then((data) => {
        if (!cancelled) setYtThumbId(data.videoId ?? null);
      })
      .catch(() => {
        if (!cancelled) setYtThumbId(null);
      });

    return () => {
      cancelled = true;
    };
  }, [radio.nowPlayingTitle]);

  const useYtThumb = Boolean(ytThumbId);
  const bgMode: "image" | "color" = useYtThumb ? "image" : "color";
  const bgImageUrl = useYtThumb
    ? `https://i.ytimg.com/vi/${ytThumbId}/maxresdefault.jpg`
    : "";

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden flex flex-col select-none bg-[#07080d] text-zinc-50 font-sans">
      <NatureBackground
        mode={bgMode}
        imageUrl={bgImageUrl}
        alt={radio.nowPlayingTitle || "Song thumbnail"}
        ambientColor={stationColor}
        dimPercent={BG_DIM}
        blurPx={BG_BLUR}
      />

      {/* Full-Width Open Stage */}
      <main className="relative z-10 flex flex-1 flex-col justify-between w-full px-4 sm:px-10 lg:px-14 py-5 sm:py-10 lg:py-12 gap-4 sm:gap-6 min-h-0">
        {/* Center Stage: Active Channel Hero (centered on desktop & mobile) */}
        <section className="flex flex-1 items-center justify-center my-auto min-h-0">
          <ActiveChannelHero
            station={radio.station}
            locationLabel={radio.locationLabel}
            nowPlayingTitle={radio.nowPlayingTitle}
            coverImageUrl={useYtThumb ? bgImageUrl : null}
            isPlaying={radio.isPlaying}
            isBuffering={radio.isBuffering}
            hasError={radio.hasError}
            accentColor={ACCENT_COLOR}
            onTogglePlay={radio.togglePlay}
            onSwitchStation={radio.switchStation}
          />
        </section>

        {/* Bottom Dock: Compact Channels Grid (floats above on desktop so hero stays fixed) + Bottom-Right Controls */}
        <section
          ref={dockRef}
          className="relative flex flex-col gap-2.5 sm:gap-3 w-full shrink-0"
        >
          {showDrawer && (
            <GlassCard
              className="w-full sm:absolute sm:bottom-full sm:left-1/2 sm:-translate-x-1/2 sm:mb-3 sm:z-30 sm:w-[460px] lg:w-[540px] rounded-2xl p-3 sm:p-4"
              style={{
                backdropFilter: `blur(${GLASS_BLUR}px)`,
                WebkitBackdropFilter: `blur(${GLASS_BLUR}px)`,
              }}
            >
              <RadioChannelGrid
                stations={radio.stations}
                currentIndex={radio.stationIndex}
                isPlaying={radio.isPlaying}
                isLoading={radio.isLoadingList}
                locationLabel={radio.locationLabel}
                presets={LOCATION_PRESETS}
                searchQuery={radio.searchQuery}
                isLocating={radio.isLocating}
                accentColor={ACCENT_COLOR}
                onSearchChange={radio.setSearchQuery}
                onSearchSubmit={radio.handleSearchSubmit}
                onSelectPreset={(preset) => {
                  void radio.fetchStations(
                    preset.type,
                    preset.value,
                    preset.label
                  );
                }}
                onDetectLocation={radio.handleDetectLocation}
                onSelectStation={radio.selectStation}
              />
            </GlassCard>
          )}

          <FloatingPlayerBar
            showDrawer={showDrawer}
            onToggleDrawer={() => setShowDrawer((v) => !v)}
            stationCount={radio.stations.length}
            audioRef={radio.audioRef}
            volume={radio.volume}
            isMuted={radio.isMuted}
            accentColor={ACCENT_COLOR}
            glassBlur={GLASS_BLUR}
            onToggleMute={() => radio.setIsMuted((m) => !m)}
            onVolumeChange={(v) => {
              radio.setIsMuted(false);
              radio.setVolume(v);
            }}
            onWaiting={() => radio.setIsBuffering(true)}
            onPlaying={() => {
              radio.setIsBuffering(false);
              radio.setHasError(false);
              radio.setIsPlaying(true);
            }}
            onError={() => {
              radio.setIsBuffering(false);
              radio.setIsPlaying(false);
              radio.setHasError(true);
            }}
          />
        </section>
      </main>
    </div>
  );
}
