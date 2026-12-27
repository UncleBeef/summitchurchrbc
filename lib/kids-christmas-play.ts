import play from "@/content/summit-kids-christmas-play-2026.json";

export type PlayConfig = {
  title: string;
  /** Watch URL or direct video file. Leave empty until the video is hosted. */
  videoUrl: string;
  /** Direct file URL for the Download button. Leave empty until the file is ready. */
  downloadUrl: string;
};

export type PlayMedia =
  | { kind: "placeholder" }
  | { kind: "youtube"; embedUrl: string }
  | { kind: "vimeo"; embedUrl: string }
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string };

export function getKidsChristmasPlay(): PlayConfig {
  return play;
}

function youtubeId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "");
  if (host === "youtu.be") {
    return url.pathname.split("/").filter(Boolean)[0] ?? null;
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const fromQuery = url.searchParams.get("v");
    if (fromQuery) return fromQuery;
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" || parts[0] === "v") {
      return parts[1] ?? null;
    }
  }
  return null;
}

function vimeoId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "vimeo.com" && host !== "player.vimeo.com") return null;
  return url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part)) ?? null;
}


function googleDriveId(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "drive.google.com" && host !== "docs.google.com") return null;

  const fromQuery = url.searchParams.get("id");
  if (fromQuery && /^[\w-]+$/.test(fromQuery)) return fromQuery;

  const parts = url.pathname.split("/").filter(Boolean);
  const fileIndex = parts.indexOf("d");
  if (fileIndex >= 0 && parts[fileIndex + 1] && /^[\w-]+$/.test(parts[fileIndex + 1])) {
    return parts[fileIndex + 1];
  }
  return null;
}

/** Turn the single configured video URL into the player that should be shown. */
export function resolvePlayMedia(raw: string): PlayMedia {
  const trimmed = raw.trim();
  if (!trimmed) return { kind: "placeholder" };

  // Site-hosted files, such as /videos/summit-kids-christmas-play-2026.mp4
  if (trimmed.startsWith("/") && /\.(mp4|webm|ogg|ogv|m4v)(\?|$)/i.test(trimmed)) {
    return { kind: "file", src: trimmed };
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return { kind: "placeholder" };
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return { kind: "placeholder" };
  }

  const yt = youtubeId(url);
  if (yt) {
    return {
      kind: "youtube",
      embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(yt)}?rel=0&modestbranding=1`,
    };
  }

  const driveId = googleDriveId(url);
  if (driveId) {
    return {
      kind: "embed",
      src: `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/preview`,
    };
  }

  const vimeo = vimeoId(url);
  if (vimeo) {
    return { kind: "vimeo", embedUrl: `https://player.vimeo.com/video/${vimeo}` };
  }

  if (/\.(mp4|webm|ogg|ogv|mov|m4v)$/i.test(url.pathname)) {
    return { kind: "file", src: trimmed };
  }

  return { kind: "embed", src: trimmed };
}
