export interface NatureBackground {
  id: string;
  name: string;
  url: string;
  thumbUrl: string;
}

export const NATURE_BACKGROUNDS: NatureBackground[] = [
  {
    id: "alpine-lake",
    name: "Alpine Lake",
    url: "https://images.unsplash.com/photo-1597060330071-69c1ac998254?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1597060330071-69c1ac998254?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: "misty-forest",
    name: "Misty Forest",
    url: "https://images.unsplash.com/photo-1487740274884-da5689ed791b?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1487740274884-da5689ed791b?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: "ocean-horizon",
    name: "Ocean Horizon",
    url: "https://images.unsplash.com/photo-1506408117482-b60ae52a2480?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1506408117482-b60ae52a2480?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: "canyon-stars",
    name: "Canyon Stars",
    url: "https://images.unsplash.com/photo-1537819191377-d3305ffddce4?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1537819191377-d3305ffddce4?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: "glacier-pine",
    name: "Glacier Pine",
    url: "https://images.unsplash.com/photo-1534955968741-7ddf27522198?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1534955968741-7ddf27522198?auto=format&fit=crop&w=400&q=70",
  },
  {
    id: "yosemite-night",
    name: "Yosemite Night",
    url: "https://images.unsplash.com/photo-1510205291516-8f0c2cfff882?auto=format&fit=crop&w=2560&q=85",
    thumbUrl:
      "https://images.unsplash.com/photo-1510205291516-8f0c2cfff882?auto=format&fit=crop&w=400&q=70",
  },
];

export interface WallpaperTheme {
  id: string;
  name: string;
  isLight: boolean;
  swatch: string;
  bgBase: string;
  bgGradient: string;
  orb1: string;
  orb2: string;
  orb3: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  cellBg: string;
  cellBorder: string;
  cellHover: string;
  todayBg: string;
  todayBorder: string;
  todayBadge: string;
  accentHex: string;
  canvasBg: [string, string, string];
  canvasOrbColors: [string, string, string];
  canvasTextPrimary: string;
  canvasTextMuted: string;
  canvasCellBg: string;
  canvasCellBorder: string;
  canvasTodayBg: string;
  canvasTodayBorder: string;
}

export const WALLPAPER_THEMES: WallpaperTheme[] = [
  {
    id: "obsidian",
    name: "Obsidian Glass",
    isLight: false,
    swatch: "from-zinc-900 via-emerald-950 to-indigo-950",
    bgBase: "bg-[#07080d]",
    bgGradient:
      "bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.16),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(99,102,241,0.18),_transparent_50%)]",
    orb1: "bg-emerald-500/20",
    orb2: "bg-indigo-500/20",
    orb3: "bg-cyan-500/10",
    textPrimary: "text-zinc-50",
    textSecondary: "text-zinc-300",
    textMuted: "text-zinc-500",
    cellBg: "bg-white/[0.035] backdrop-blur-md",
    cellBorder: "border-white/[0.08]",
    cellHover: "hover:bg-white/[0.07] hover:border-white/[0.18]",
    todayBg: "bg-emerald-500/15 backdrop-blur-md",
    todayBorder: "border-emerald-400/50 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]",
    todayBadge: "bg-emerald-400 text-zinc-950",
    accentHex: "#34d399",
    canvasBg: ["#07080d", "#0b1116", "#090a14"],
    canvasOrbColors: [
      "rgba(16, 185, 129, 0.22)",
      "rgba(99, 102, 241, 0.22)",
      "rgba(6, 182, 212, 0.14)",
    ],
    canvasTextPrimary: "#fafafa",
    canvasTextMuted: "rgba(255, 255, 255, 0.42)",
    canvasCellBg: "rgba(255, 255, 255, 0.04)",
    canvasCellBorder: "rgba(255, 255, 255, 0.09)",
    canvasTodayBg: "rgba(16, 185, 129, 0.16)",
    canvasTodayBorder: "rgba(52, 211, 153, 0.65)",
  },
  {
    id: "aurora",
    name: "Aurora Borealis",
    isLight: false,
    swatch: "from-slate-950 via-teal-900 to-violet-900",
    bgBase: "bg-[#050b14]",
    bgGradient:
      "bg-[radial-gradient(ellipse_at_top_right,_rgba(45,212,191,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(168,85,247,0.22),_transparent_55%)]",
    orb1: "bg-teal-400/25",
    orb2: "bg-purple-500/25",
    orb3: "bg-sky-400/15",
    textPrimary: "text-slate-50",
    textSecondary: "text-slate-200",
    textMuted: "text-slate-400",
    cellBg: "bg-slate-900/40 backdrop-blur-xl",
    cellBorder: "border-teal-200/[0.09]",
    cellHover: "hover:bg-slate-800/55 hover:border-teal-300/25",
    todayBg: "bg-teal-400/15 backdrop-blur-xl",
    todayBorder: "border-teal-300/60 shadow-[0_0_32px_-5px_rgba(45,212,191,0.35)]",
    todayBadge: "bg-teal-300 text-slate-950",
    accentHex: "#5eead4",
    canvasBg: ["#050b14", "#081724", "#110b24"],
    canvasOrbColors: [
      "rgba(45, 212, 191, 0.26)",
      "rgba(168, 85, 247, 0.24)",
      "rgba(56, 189, 248, 0.16)",
    ],
    canvasTextPrimary: "#f8fafc",
    canvasTextMuted: "rgba(226, 232, 240, 0.45)",
    canvasCellBg: "rgba(15, 23, 42, 0.45)",
    canvasCellBorder: "rgba(153, 246, 228, 0.11)",
    canvasTodayBg: "rgba(45, 212, 191, 0.18)",
    canvasTodayBorder: "rgba(94, 234, 212, 0.7)",
  },
  {
    id: "sunset",
    name: "Warm Dusk",
    isLight: false,
    swatch: "from-stone-950 via-rose-950 to-amber-900",
    bgBase: "bg-[#110a0c]",
    bgGradient:
      "bg-[radial-gradient(ellipse_at_top_left,_rgba(244,63,94,0.2),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(245,158,11,0.2),_transparent_55%)]",
    orb1: "bg-rose-500/20",
    orb2: "bg-amber-500/20",
    orb3: "bg-orange-500/15",
    textPrimary: "text-stone-50",
    textSecondary: "text-stone-200",
    textMuted: "text-stone-400",
    cellBg: "bg-white/[0.04] backdrop-blur-md",
    cellBorder: "border-amber-100/[0.08]",
    cellHover: "hover:bg-white/[0.08] hover:border-amber-200/20",
    todayBg: "bg-amber-500/15 backdrop-blur-md",
    todayBorder: "border-amber-400/55 shadow-[0_0_30px_-5px_rgba(251,191,36,0.3)]",
    todayBadge: "bg-amber-400 text-stone-950",
    accentHex: "#fbbf24",
    canvasBg: ["#110a0c", "#1d0f14", "#1b120b"],
    canvasOrbColors: [
      "rgba(244, 63, 94, 0.22)",
      "rgba(245, 158, 11, 0.22)",
      "rgba(249, 115, 22, 0.14)",
    ],
    canvasTextPrimary: "#fafaf9",
    canvasTextMuted: "rgba(245, 245, 244, 0.45)",
    canvasCellBg: "rgba(255, 255, 255, 0.045)",
    canvasCellBorder: "rgba(254, 243, 199, 0.09)",
    canvasTodayBg: "rgba(245, 158, 11, 0.18)",
    canvasTodayBorder: "rgba(251, 191, 36, 0.65)",
  },
  {
    id: "cyber",
    name: "Midnight Blue",
    isLight: false,
    swatch: "from-neutral-950 via-blue-950 to-sky-900",
    bgBase: "bg-[#040711]",
    bgGradient:
      "bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(14,165,233,0.18),_transparent_50%)]",
    orb1: "bg-blue-500/20",
    orb2: "bg-sky-400/20",
    orb3: "bg-indigo-600/15",
    textPrimary: "text-white",
    textSecondary: "text-blue-100",
    textMuted: "text-slate-400",
    cellBg: "bg-blue-950/25 backdrop-blur-md",
    cellBorder: "border-sky-300/[0.09]",
    cellHover: "hover:bg-blue-900/35 hover:border-sky-300/25",
    todayBg: "bg-sky-500/20 backdrop-blur-md",
    todayBorder: "border-sky-400/65 shadow-[0_0_32px_-5px_rgba(56,189,248,0.35)]",
    todayBadge: "bg-sky-400 text-slate-950",
    accentHex: "#38bdf8",
    canvasBg: ["#040711", "#071024", "#061529"],
    canvasOrbColors: [
      "rgba(59, 130, 246, 0.24)",
      "rgba(14, 165, 233, 0.22)",
      "rgba(99, 102, 241, 0.16)",
    ],
    canvasTextPrimary: "#ffffff",
    canvasTextMuted: "rgba(186, 230, 253, 0.45)",
    canvasCellBg: "rgba(23, 37, 84, 0.3)",
    canvasCellBorder: "rgba(125, 211, 252, 0.11)",
    canvasTodayBg: "rgba(14, 165, 233, 0.2)",
    canvasTodayBorder: "rgba(56, 189, 248, 0.7)",
  },
  {
    id: "paper",
    name: "Minimalist Paper",
    isLight: true,
    swatch: "from-stone-100 via-amber-50 to-orange-100",
    bgBase: "bg-[#f5f3ef]",
    bgGradient:
      "bg-[radial-gradient(ellipse_at_top_left,_rgba(251,146,60,0.14),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(99,102,241,0.12),_transparent_50%)]",
    orb1: "bg-orange-300/30",
    orb2: "bg-indigo-300/25",
    orb3: "bg-amber-200/30",
    textPrimary: "text-zinc-900",
    textSecondary: "text-zinc-700",
    textMuted: "text-zinc-400",
    cellBg: "bg-white/65 backdrop-blur-md",
    cellBorder: "border-zinc-900/[0.07]",
    cellHover: "hover:bg-white/90 hover:border-zinc-900/[0.16]",
    todayBg: "bg-zinc-900 text-white",
    todayBorder: "border-zinc-900 shadow-lg",
    todayBadge: "bg-orange-500 text-white",
    accentHex: "#f97316",
    canvasBg: ["#f5f3ef", "#f8f5f0", "#f2efe9"],
    canvasOrbColors: [
      "rgba(251, 146, 60, 0.22)",
      "rgba(99, 102, 241, 0.16)",
      "rgba(251, 191, 36, 0.18)",
    ],
    canvasTextPrimary: "#18181b",
    canvasTextMuted: "rgba(24, 24, 27, 0.42)",
    canvasCellBg: "rgba(255, 255, 255, 0.72)",
    canvasCellBorder: "rgba(24, 24, 27, 0.08)",
    canvasTodayBg: "#18181b",
    canvasTodayBorder: "#18181b",
  },
];
