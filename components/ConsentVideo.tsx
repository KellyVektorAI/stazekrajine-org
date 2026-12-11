"use client";

import { useState } from "react";

export function ConsentVideo({ videoId, title }: { videoId: string; title: string }) {
  const [allowed, setAllowed] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-forest-100 bg-forest-900 shadow-md">
      {allowed ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0`}
          title={title}
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setAllowed(true)} aria-label={`Pokreni video na YouTubeu: ${title}`} className="relative flex h-full w-full items-center justify-center bg-cover bg-center focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-white" style={{ backgroundImage: `url(/video/${videoId}.webp)` }}>
          <span aria-hidden="true" className="rounded-2xl bg-red-700 px-5 py-2 text-3xl text-white shadow-lg">▶</span>
        </button>
      )}
    </div>
  );
}
