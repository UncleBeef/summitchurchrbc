import { resolvePlayMedia } from "@/lib/kids-christmas-play";

function Placeholder() {
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-sm border border-[#c9a227]/50 bg-[#071022]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 28%, rgba(201, 162, 39, 0.32), transparent 52%), radial-gradient(ellipse at 20% 90%, rgba(62, 124, 204, 0.22), transparent 46%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#e4cc7a] bg-white/5 sm:h-20 sm:w-20">
          <svg
            viewBox="0 0 24 24"
            className="ml-1 h-8 w-8 text-[#f3e2a4] sm:h-9 sm:w-9"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M8 5.14v13.72L19 12 8 5.14z" />
          </svg>
        </div>
        <p className="font-serif text-xl font-semibold text-[#faf7f2] sm:text-2xl">Video coming soon</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#faf7f2]/80 sm:text-base">
          The Summit Kids Christmas Play will play here once the recording is ready.
        </p>
      </div>
    </div>
  );
}

export function KidsPlayPlayer({ videoUrl, title }: { videoUrl: string; title: string }) {
  const media = resolvePlayMedia(videoUrl);

  if (media.kind === "placeholder") {
    return <Placeholder />;
  }

  if (media.kind === "file") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-sm border border-[#c9a227]/40 bg-black">
        <video
          className="h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          poster="/videos/summit-kids-christmas-play-2026-poster.jpg"
          title={title}
        >
          <source src={media.src} />
        </video>
      </div>
    );
  }

  const src =
    media.kind === "youtube" || media.kind === "vimeo" ? media.embedUrl : media.src;

  return (
    <div className="aspect-video w-full overflow-hidden rounded-sm border border-[#c9a227]/40 bg-black">
      <iframe
        src={src}
        title={title}
        className="h-full w-full border-0"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
