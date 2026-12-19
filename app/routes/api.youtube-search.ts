import type { Route } from "./+types/api.youtube-search";

export async function loader({ request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const query = reqUrl.searchParams.get("q")?.trim();

  if (!query) {
    return Response.json({ videoId: null }, { status: 400 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      query
    )}`;
    const res = await fetch(searchUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      return Response.json({ videoId: null }, { status: 502 });
    }

    const html = await res.text();
    const match = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
    const videoId = match ? match[1] : null;

    return Response.json(
      { videoId },
      {
        headers: {
          "Cache-Control": "public, max-age=3600",
        },
      }
    );
  } catch {
    return Response.json({ videoId: null }, { status: 500 });
  } finally {
    clearTimeout(timeout);
  }
}

