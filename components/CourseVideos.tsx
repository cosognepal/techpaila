"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/hooks/useLocale";

const PLAYLIST_ID = "PLKE1X1xZFAFdJZIN7cO-nQb3vocoPagT8";
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
const EMBED_URL = `https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST_ID}`;
const DISMISSED_KEY = "techpaila-course-videos-dismissed";

export default function CourseVideos({ active }: { active: boolean }) {
  const { t } = useLocale();
  const [showPrompt, setShowPrompt] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timer = window.setTimeout(() => {
      if (window.localStorage.getItem(DISMISSED_KEY) !== "true") {
        setShowPrompt(true);
      }
    }, 800);

    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    if (!showPlayer) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowPlayer(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPlayer]);

  const dismissPrompt = () => {
    window.localStorage.setItem(DISMISSED_KEY, "true");
    setShowPrompt(false);
  };

  const openPlayer = () => {
    window.localStorage.setItem(DISMISSED_KEY, "true");
    setShowPrompt(false);
    setShowPlayer(true);
  };

  return (
    <>
      {showPrompt && (
        <aside className="course-video-prompt" aria-labelledby="course-video-title">
          <button
            type="button"
            className="course-video-dismiss"
            onClick={dismissPrompt}
            aria-label={t("videos.dismiss")}
          >
            ×
          </button>
          <div className="course-video-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9 7 8 5-8 5V7Z" />
            </svg>
          </div>
          <div>
            <h2 id="course-video-title">{t("videos.title")}</h2>
            <p>{t("videos.description")}</p>
            <button
              type="button"
              className="course-video-watch"
              onClick={openPlayer}
            >
              {t("videos.watch")}
            </button>
          </div>
        </aside>
      )}

      {showPlayer && (
        <div
          className="course-video-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowPlayer(false);
          }}
        >
          <section
            className="course-video-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-video-modal-title"
          >
            <header className="course-video-modal-header">
              <h2 id="course-video-modal-title">{t("videos.modalTitle")}</h2>
              <button
                type="button"
                onClick={() => setShowPlayer(false)}
                aria-label={t("videos.close")}
              >
                ×
              </button>
            </header>
            <div className="course-video-frame">
              <iframe
                src={EMBED_URL}
                title={t("videos.playerTitle")}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <a
              className="course-video-playlist-link"
              href={PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("videos.openPlaylist")}
            </a>
          </section>
        </div>
      )}
    </>
  );
}
