const FALLBACK_COLORS = [
  "#b91c1c", // Deep Crimson
  "#c2410c", // Warm Burnt Orange
  "#0f766e", // Deep Teal
  "#1d4ed8", // Cobalt Blue
  "#6d28d9", // Royal Violet
  "#be185d", // Rich Rose
  "#047857", // Emerald
];

export function hashColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return FALLBACK_COLORS[Math.abs(hash) % FALLBACK_COLORS.length];
}

export function extractDominantColor(
  imageUrl: string,
  fallbackName: string
): Promise<string> {
  const fallback = hashColorFromName(fallbackName);
  if (!imageUrl || typeof document === "undefined") {
    return Promise.resolve(fallback);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    const timer = setTimeout(() => resolve(fallback), 2500);

    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(fallback);

        ctx.drawImage(img, 0, 0, 16, 16);
        const data = ctx.getImageData(0, 0, 16, 16).data;

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 128) continue;
          // Skip near-white and near-black pixels to find vibrant dominant tone
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          if (max < 30 || min > 230) continue;

          rSum += r;
          gSum += g;
          bSum += b;
          count++;
        }

        if (count === 0) return resolve(fallback);
        const rAvg = Math.round(rSum / count)
          .toString(16)
          .padStart(2, "0");
        const gAvg = Math.round(gSum / count)
          .toString(16)
          .padStart(2, "0");
        const bAvg = Math.round(bSum / count)
          .toString(16)
          .padStart(2, "0");
        resolve(`#${rAvg}${gAvg}${bAvg}`);
      } catch {
        resolve(fallback);
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      resolve(fallback);
    };

    img.src = imageUrl;
  });
}
