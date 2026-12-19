import type { Route } from "./+types/api.now-playing";

function isPrivateOrLocalHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === "localhost" ||
    lower === "127.0.0.1" ||
    lower === "::1" ||
    lower.endsWith(".local")
  ) {
    return true;
  }
  if (/^10\./.test(lower) || /^192\.168\./.test(lower)) return true;
  const m172 = lower.match(/^172\.(\d+)\./);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) return true;
  return false;
}

function parseStreamTitle(rawMeta: string): string | null {
  const match = rawMeta.match(/StreamTitle='([^']*)'/i);
  if (!match) return null;
  const title = match[1].trim();
  if (!title || title === "-" || title === "Unknown") return null;
  return title;
}

async function fetchIcyMetadata(streamUrl: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(streamUrl, {
      headers: {
        "Icy-MetaData": "1",
        "User-Agent": "AmbientRadio/1.0",
      },
      signal: controller.signal,
    });

    const metaintHeader = res.headers.get("icy-metaint");
    const metaint = metaintHeader ? parseInt(metaintHeader, 10) : 0;

    if (!metaint || Number.isNaN(metaint) || !res.body) {
      controller.abort();
      return null;
    }

    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    const maxNeeded = metaint + 1 + 4080;

    while (totalBytes < maxNeeded) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      totalBytes += value.byteLength;

      if (totalBytes >= metaint + 1) {
        const merged = new Uint8Array(totalBytes);
        let offset = 0;
        for (const c of chunks) {
          merged.set(c, offset);
          offset += c.byteLength;
        }
        const metaLenByte = merged[metaint];
        const metaLen = metaLenByte * 16;
        if (metaLen === 0) {
          controller.abort();
          return null;
        }
        if (totalBytes >= metaint + 1 + metaLen) {
          const metaBytes = merged.slice(metaint + 1, metaint + 1 + metaLen);
          const metaText = new TextDecoder("utf-8", { fatal: false }).decode(
            metaBytes
          );
          controller.abort();
          return parseStreamTitle(metaText);
        }
      }
    }

    controller.abort();
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchIcecastStatus(streamUrl: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const u = new URL(streamUrl);
    const statusUrl = `${u.origin}/status-json.xsl`;
    const res = await fetch(statusUrl, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      icestats?: {
        source?:
          | { title?: string; artist?: string; listenurl?: string }
          | Array<{ title?: string; artist?: string; listenurl?: string }>;
      };
    };
    const sources = data?.icestats?.source;
    if (!sources) return null;
    const list = Array.isArray(sources) ? sources : [sources];
    const matched =
      list.find((s) => s.listenurl && streamUrl.includes(new URL(s.listenurl).pathname)) ??
      list[0];
    if (!matched?.title) return null;
    return matched.artist
      ? `${matched.title} — ${matched.artist}`
      : matched.title;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function loader({ request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const target = reqUrl.searchParams.get("url");

  if (!target) {
    return Response.json({ title: null }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return Response.json({ title: null }, { status: 400 });
  }

  if (
    (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
    isPrivateOrLocalHost(parsed.hostname)
  ) {
    return Response.json({ title: null }, { status: 400 });
  }

  let title = await fetchIcyMetadata(parsed.toString());
  if (!title) {
    title = await fetchIcecastStatus(parsed.toString());
  }

  return Response.json(
    { title },
    {
      headers: {
        "Cache-Control": "public, max-age=15",
      },
    }
  );
}
