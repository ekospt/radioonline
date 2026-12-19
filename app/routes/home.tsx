import type { Route } from "./+types/home";
import { CalendarWallpaper } from "../components/CalendarWallpaper";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ambient Nature Wallpaper & Radio" },
    {
      name: "description",
      content:
        "Modern full-width nature wallpaper with live clock and location-based internet radio.",
    },
  ];
}

export default function Home() {
  return <CalendarWallpaper />;
}
