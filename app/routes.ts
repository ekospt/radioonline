import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("api/now-playing", "routes/api.now-playing.ts"),
  route("api/youtube-search", "routes/api.youtube-search.ts"),
] satisfies RouteConfig;
