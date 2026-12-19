interface NatureBackgroundProps {
  mode: "image" | "color";
  imageUrl: string;
  alt: string;
  ambientColor: string;
  dimPercent: number;
  blurPx: number;
}

export function NatureBackground({
  mode,
  imageUrl,
  alt,
  ambientColor,
  dimPercent,
  blurPx,
}: NatureBackgroundProps) {
  if (mode === "color") {
    return (
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#080608] transition-colors duration-700">
        <div
          className="absolute inset-0 opacity-90 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 90% 85% at 20% 40%, ${ambientColor}cc, transparent 72%), radial-gradient(ellipse 75% 75% at 85% 80%, ${ambientColor}55, transparent 75%)`,
          }}
        />
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{ backgroundColor: `rgba(0, 0, 0, ${dimPercent / 100})` }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#07080d]">
      <img
        src={imageUrl}
        alt={alt}
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src.includes("maxresdefault.jpg")) {
            img.src = img.src.replace("maxresdefault.jpg", "mqdefault.jpg");
          }
        }}
        className="h-full w-full object-cover transition-all duration-500"
        style={{
          filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
          transform: blurPx > 0 ? "scale(1.06)" : undefined,
        }}
      />
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: `rgba(0, 0, 0, ${dimPercent / 100})` }}
      />
    </div>
  );
}
