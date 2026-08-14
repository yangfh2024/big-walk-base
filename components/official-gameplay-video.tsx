"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VisualAsset } from "@/lib/assets";

type OfficialGameplayVideoProps = {
  eyebrow: string;
  title: string;
  description: string;
  videoId: string;
  videoTitle: string;
  duration: string;
  youtubeUrl: string;
  poster: VisualAsset;
};

function requireOfficialVideoId(videoId: string) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
    throw new Error(`Invalid official YouTube video ID: ${videoId}`);
  }
  return videoId;
}

export function OfficialGameplayVideo({
  eyebrow,
  title,
  description,
  videoId,
  videoTitle,
  duration,
  youtubeUrl,
  poster,
}: OfficialGameplayVideoProps) {
  const validatedVideoId = requireOfficialVideoId(videoId);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${validatedVideoId}?autoplay=1&rel=0`;

  useEffect(() => {
    if (isPlaying) playerRef.current?.focus();
  }, [isPlaying]);

  return (
    <section className="official-video" aria-labelledby="official-gameplay-title">
      <div className="shell official-video-grid">
        <div className="official-video-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="official-gameplay-title">{title}</h2>
          <p>{description}</p>
          <a href={youtubeUrl} target="_blank" rel="noreferrer">
            Watch on YouTube ↗
          </a>
        </div>
        <figure className="official-video-figure">
          <div className="official-video-frame">
            {isPlaying ? (
              <iframe
                ref={playerRef}
                src={embedUrl}
                title={videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                <Image
                  src={poster.path}
                  width={poster.width}
                  height={poster.height}
                  alt={poster.alt}
                  sizes="(max-width: 960px) 100vw, 700px"
                />
                <button
                  className="official-video-play"
                  type="button"
                  aria-label="Play the official Big Walk gameplay overview"
                  onClick={() => setIsPlaying(true)}
                >
                  <span aria-hidden="true">▶</span>
                  <strong>Play official overview</strong>
                  <small>{duration}</small>
                </button>
              </>
            )}
          </div>
          <figcaption>
            {poster.credit} · <a href={poster.sourceUrl} target="_blank" rel="noreferrer">Source</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
