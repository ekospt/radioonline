# Ambient Nature Wallpaper & Radio

A modern, full-screen ambient desktop wallpaper & internet radio player built with React Router, Tailwind CSS v4, and Vercel.

## Features

- **Location-Based Internet Radio**: Powered by the public [Radio Browser API](https://www.radio-browser.info/), prioritizing Indonesian stations with city/station search, quick city presets, and browser GPS (`Near Me`) detection.
- **Highest-Bitrate Stream Selection**: Automatically selects the highest-bitrate HTTPS stream available per station and displays codec/bitrate badges.
- **Live Song Metadata (`Now Playing`)**: Lightweight `/api/now-playing` endpoint reads Icecast/Shoutcast `ICY` `StreamTitle` (with `/status-json.xsl` fallback) and syncs the browser tab title while keeping audio streaming 100% direct from the browser.
- **Dynamic YouTube Cover & Ambient Backdrop**: Displays the YouTube HD (`maxresdefault` / `mqdefault`) thumbnail for the currently playing song as both the hero artwork and blurred ambient background, gracefully falling back to the station's logo and extracted dominant color.
- **Persistent State**: Remembers your last listened station, playback state, and favorites in `localStorage`.
- **Responsive & Modular UI**: Centered hero player, custom `ScrollArea` scrollbar component, bottom-center volume & `Channels` drawer, and click-outside / `Esc` dismissal.

## Tech Stack

- **Framework**: React 19 + React Router (SSR)
- **Styling**: Tailwind CSS v4 (`system-ui` typography)
- **Deployment**: Vercel (`@vercel/react-router`)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
```

## Deployment (Vercel)

Push this repository to GitHub and import it into [Vercel](https://vercel.com), or deploy directly with the Vercel CLI:

```bash
npx vercel
```

No environment variables or API keys are required.
