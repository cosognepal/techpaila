"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/hooks/useLocale";

export const GUIDE_BLOG_URL =
  "https://blog.cosognepal.org/how-to-use-techpaila-finding-technical-schools-in-nepal";

const WELCOME_DISMISSED_KEY = "techpaila-guide-welcome-dismissed";

type UsageGuideProps = {
  visible: boolean;
};

export default function UsageGuide({ visible }: UsageGuideProps) {
  const { t } = useLocale();
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let timer: number | undefined;
    try {
      if (localStorage.getItem(WELCOME_DISMISSED_KEY) !== "true") {
        timer = window.setTimeout(() => setShowWelcome(true), 2500);
      }
    } catch {
      timer = window.setTimeout(() => setShowWelcome(true), 2500);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [visible]);

  const markSeen = useCallback(() => {
    try {
      localStorage.setItem(WELCOME_DISMISSED_KEY, "true");
    } catch {
      // ignore
    }
    setShowWelcome(false);
  }, []);

  const dismissWelcome = () => {
    markSeen();
  };

  const openGuide = () => {
    markSeen();
    setShowPanel(true);
  };

  const openBlog = () => {
    markSeen();
    setShowPanel(false);
    window.open(GUIDE_BLOG_URL, "_blank", "noopener,noreferrer");
  };

  if (!visible) return null;

  return (
    <>
      <button
        type="button"
        className="usage-guide-header-btn"
        onClick={() => {
          setShowWelcome(false);
          setShowPanel((open) => !open);
        }}
        aria-expanded={showPanel}
        aria-label={t("guide.headerLabel")}
        title={t("guide.headerLabel")}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v2h12V6H6zm0 4v2h12v-2H6zm0 4v2h6v-2H6z"
          />
        </svg>
        <span className="usage-guide-header-label">{t("guide.headerLabel")}</span>
      </button>

      {showWelcome && !showPanel && (
        <aside
          className="usage-guide-welcome"
          aria-labelledby="usage-guide-welcome-title"
        >
          <button
            type="button"
            className="usage-guide-dismiss"
            onClick={dismissWelcome}
            aria-label={t("guide.dismiss")}
          >
            ×
          </button>
          <h2 id="usage-guide-welcome-title">{t("guide.welcomeTitle")}</h2>
          <p>{t("guide.welcomeTeaser")}</p>
          <div className="usage-guide-actions">
            <button
              type="button"
              className="usage-guide-primary"
              onClick={openBlog}
            >
              {t("guide.readFull")}
            </button>
            <button type="button" className="usage-guide-link" onClick={openGuide}>
              {t("guide.quickTips")}
            </button>
          </div>
        </aside>
      )}

      {showPanel && (
        <>
          <button
            type="button"
            className="usage-guide-backdrop"
            aria-label={t("guide.dismiss")}
            onClick={() => setShowPanel(false)}
          />
          <aside
            className="usage-guide-panel"
            aria-labelledby="usage-guide-panel-title"
          >
            <div className="usage-guide-panel-header">
              <h2 id="usage-guide-panel-title">{t("guide.panelTitle")}</h2>
              <button
                type="button"
                className="usage-guide-dismiss"
                onClick={() => setShowPanel(false)}
                aria-label={t("guide.dismiss")}
              >
                ×
              </button>
            </div>
            <ul className="usage-guide-steps">
              <li>{t("guide.stepLocation")}</li>
              <li>{t("guide.stepMap")}</li>
              <li>{t("guide.stepSearch")}</li>
              <li>{t("guide.stepRecommend")}</li>
            </ul>
            <p className="usage-guide-note">{t("guide.note")}</p>
            <a
              className="usage-guide-primary usage-guide-primary-block"
              href={GUIDE_BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => markSeen()}
            >
              {t("guide.readFull")}
            </a>
          </aside>
        </>
      )}
    </>
  );
}