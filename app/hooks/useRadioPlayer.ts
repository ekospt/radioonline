import { useCallback, useEffect, useRef, useState } from "react";
import type { LocationPreset, RadioStationItem } from "../components/RadioPlaylist";

export const LOCATION_PRESETS: LocationPreset[] = [
  { label: "Indonesia", type: "country", value: "ID" },
  { label: "Jakarta", type: "search", value: "Jakarta" },
  { label: "Bandung", type: "search", value: "Bandung" },
  { label: "Surabaya", type: "search", value: "Surabaya" },
  { label: "Yogyakarta", type: "search", value: "Yogyakarta" },
  { label: "Bali", type: "search", value: "Bali" },
  { label: "Medan", type: "search", value: "Medan" },
  { label: "Semarang", type: "search", value: "Semarang" },
  { label: "Japan", type: "country", value: "JP" },
  { label: "UK", type: "country", value: "GB" },
];

const FALLBACK_STATIONS: RadioStationItem[] = [
  {
    stationuuid: "fallback-groovesalad",
    name: "SomaFM Groove Salad",
    url_resolved: "https://ice1.somafm.com/groovesalad-128-mp3",
    country: "United States",
    countrycode: "US",
    state: "San Francisco",
    tags: "ambient, chillout",
    favicon: "",
  },
  {
    stationuuid: "fallback-lush",
    name: "SomaFM Lush",
    url_resolved: "https://ice1.somafm.com/lush-128-mp3",
    country: "United States",
    countrycode: "US",
    state: "San Francisco",
    tags: "electronic, dreamy",
    favicon: "",
  },
];

const STORAGE_LAST_RADIO_KEY = "wallpaper_last_radio_v1";

interface SavedRadioState {
  station: RadioStationItem;
  locationLabel: string;
  locationMode: "country" | "search";
  locationQuery: string;
  wasPlaying: boolean;
}

const RADIO_API_BASE = "https://de1.api.radio-browser.info/json";

function filterPlayableStations(raw: RadioStationItem[]): RadioStationItem[] {
  const bestByName = new Map<string, RadioStationItem>();
  for (const s of raw) {
    const url = s.url_resolved || "";
    if (!url.startsWith("https://")) continue;
    if (url.endsWith(".m3u8")) continue;
    const key = s.name.trim().toLowerCase();
    if (!key) continue;

    const existing = bestByName.get(key);
    const currentBitrate = s.bitrate ?? 0;
    const existingBitrate = existing?.bitrate ?? 0;

    if (!existing || currentBitrate > existingBitrate) {
      bestByName.set(key, s);
    }
  }
  return Array.from(bestByName.values());
}

export function useRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const locationMetaRef = useRef<{
    mode: "country" | "search";
    query: string;
  }>({ mode: "country", query: "ID" });

  const [locationLabel, setLocationLabel] = useState("Indonesia");
  const [stations, setStations] = useState<RadioStationItem[]>(FALLBACK_STATIONS);
  const [stationIndex, setStationIndex] = useState(0);

  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);

  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [nowPlayingTitle, setNowPlayingTitle] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const station = stations[stationIndex] ?? FALLBACK_STATIONS[0];

  const startPlayback = useCallback(
    async (targetUrl: string, isAutoResume = false) => {
      const audio = audioRef.current;
      if (!audio) return;
      setHasError(false);
      setIsBuffering(true);
      try {
        if (audio.src !== targetUrl) {
          audio.src = targetUrl;
        }
        await audio.play();
        setIsPlaying(true);
        setIsBuffering(false);
      } catch (err) {
        setIsPlaying(false);
        setIsBuffering(false);
        const isAutoplayBlocked =
          isAutoResume &&
          err instanceof DOMException &&
          err.name === "NotAllowedError";
        if (!isAutoplayBlocked) {
          setHasError(true);
        }
      }
    },
    []
  );

  const fetchStations = useCallback(
    async (
      mode: "country" | "search",
      query: string,
      label: string,
      autoPlayFirst = false,
      preferredStationUuid?: string
    ) => {
      locationMetaRef.current = { mode, query };
      setIsLoadingList(true);
      setLocationLabel(label);
      try {
        let playable: RadioStationItem[] = [];

        if (mode === "country") {
          const endpoint = `${RADIO_API_BASE}/stations/bycountrycodeexact/${encodeURIComponent(
            query
          )}?limit=150&hidebroken=true&order=clickcount&reverse=true`;
          const res = await fetch(endpoint);
          if (!res.ok) throw new Error("Failed to fetch stations");
          const data: RadioStationItem[] = await res.json();
          playable = filterPlayableStations(data);
        } else {
          const [nameRes, stateRes] = await Promise.all([
            fetch(
              `${RADIO_API_BASE}/stations/search?name=${encodeURIComponent(
                query
              )}&limit=80&hidebroken=true&order=clickcount&reverse=true`
            ),
            fetch(
              `${RADIO_API_BASE}/stations/search?state=${encodeURIComponent(
                query
              )}&limit=80&hidebroken=true&order=clickcount&reverse=true`
            ),
          ]);
          const nameData: RadioStationItem[] = nameRes.ok
            ? await nameRes.json()
            : [];
          const stateData: RadioStationItem[] = stateRes.ok
            ? await stateRes.json()
            : [];

          const combined = [...nameData, ...stateData].sort((a, b) => {
            const aId = a.countrycode === "ID" ? 0 : 1;
            const bId = b.countrycode === "ID" ? 0 : 1;
            return aId - bId;
          });
          playable = filterPlayableStations(combined);
        }

        if (playable.length > 0) {
          let targetIdx = 0;
          if (preferredStationUuid) {
            const foundIdx = playable.findIndex(
              (s) => s.stationuuid === preferredStationUuid
            );
            if (foundIdx >= 0) {
              targetIdx = foundIdx;
            }
          }
          setStations(playable);
          setStationIndex(targetIdx);
          setHasError(false);
          if (autoPlayFirst && audioRef.current) {
            void startPlayback(playable[targetIdx].url_resolved);
          }
        }
      } catch {
        // Keep current stations if network fails
      } finally {
        setIsLoadingList(false);
      }
    },
    [startPlayback]
  );

  // Hydrate last listened radio station on mount
  useEffect(() => {
    let savedRadio: SavedRadioState | null = null;
    try {
      const rawLast = localStorage.getItem(STORAGE_LAST_RADIO_KEY);
      if (rawLast) {
        savedRadio = JSON.parse(rawLast) as SavedRadioState;
      }
    } catch {
      // Ignore storage errors
    }

    if (savedRadio?.station?.url_resolved) {
      setStations([savedRadio.station]);
      setStationIndex(0);
      setLocationLabel(savedRadio.locationLabel || "Indonesia");
      locationMetaRef.current = {
        mode: savedRadio.locationMode || "country",
        query: savedRadio.locationQuery || "ID",
      };

      if (savedRadio.wasPlaying) {
        void startPlayback(savedRadio.station.url_resolved, true);
      }

      void fetchStations(
        savedRadio.locationMode || "country",
        savedRadio.locationQuery || "ID",
        savedRadio.locationLabel || "Indonesia",
        false,
        savedRadio.station.stationuuid
      );
    } else {
      void fetchStations("country", "ID", "Indonesia", false);
    }

    setHydrated(true);
  }, [fetchStations, startPlayback]);

  // Persist last listened station & playback state
  useEffect(() => {
    if (!hydrated || !station?.url_resolved) return;
    try {
      const payload: SavedRadioState = {
        station,
        locationLabel,
        locationMode: locationMetaRef.current.mode,
        locationQuery: locationMetaRef.current.query,
        wasPlaying: isPlaying,
      };
      localStorage.setItem(STORAGE_LAST_RADIO_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, station, locationLabel, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Poll lightweight /api/now-playing metadata while playing
  useEffect(() => {
    if (!isPlaying || !station?.url_resolved) {
      setNowPlayingTitle(null);
      return;
    }

    let cancelled = false;

    const loadNowPlaying = async () => {
      try {
        const res = await fetch(
          `/api/now-playing?url=${encodeURIComponent(station.url_resolved)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as { title?: string | null };
        if (!cancelled) {
          setNowPlayingTitle(data.title ?? null);
        }
      } catch {
        // Ignore transient metadata errors
      }
    };

    void loadNowPlaying();
    const timer = setInterval(loadNowPlaying, 20000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [isPlaying, station?.url_resolved, station?.name]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setIsPlaying(false);
      setIsBuffering(false);
    } else {
      void startPlayback(station.url_resolved);
    }
  };

  const selectStation = (idx: number) => {
    setStationIndex(idx);
    setHasError(false);
    void startPlayback(stations[idx].url_resolved);
  };

  const switchStation = (delta: number) => {
    if (stations.length === 0) return;
    const nextIdx = (stationIndex + delta + stations.length) % stations.length;
    setStationIndex(nextIdx);
    setHasError(false);
    if (isPlaying) {
      void startPlayback(stations[nextIdx].url_resolved);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const geoRes = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const geo = (await geoRes.json()) as {
            countryCode?: string;
            city?: string;
            countryName?: string;
          };
          const code = geo.countryCode || "ID";
          const label = geo.city || geo.countryName || code;
          await fetchStations("country", code, label, isPlaying);
        } catch {
          // Ignore reverse geocode failure
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        setIsLocating(false);
      },
      { timeout: 8000 }
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    void fetchStations("search", q, q, false);
  };

  return {
    audioRef,
    station,
    stations,
    stationIndex,
    locationLabel,
    isLoadingList,
    isPlaying,
    isBuffering,
    hasError,
    volume,
    isMuted,
    searchQuery,
    isLocating,
    nowPlayingTitle,
    setVolume,
    setIsMuted,
    setSearchQuery,
    setIsBuffering,
    setHasError,
    setIsPlaying,
    togglePlay,
    selectStation,
    switchStation,
    fetchStations,
    handleDetectLocation,
    handleSearchSubmit,
  };
}
