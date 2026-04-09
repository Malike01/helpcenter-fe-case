"use client";

import { useEffect, useCallback } from "react";
import { useHelpStore } from "@/store/useHelpStore";

export function useHashRouter() {
  const { activeArticleSlug, setActiveArticleSlug } = useHelpStore();

  useEffect(() => {
    const syncHashToStore = () => {
      const hash = window.location.hash.replace("#", "");
      setActiveArticleSlug(hash || null);
    };

    syncHashToStore();

    window.addEventListener("hashchange", syncHashToStore);
    return () => window.removeEventListener("hashchange", syncHashToStore);
  }, [setActiveArticleSlug]);

  const navigateToArticle = useCallback(
    (slug: string) => {
      window.location.hash = slug;
      setActiveArticleSlug(slug);
    },
    [setActiveArticleSlug],
  );

  const navigateToHome = useCallback(() => {
    history.pushState(null, "", window.location.pathname);
    setActiveArticleSlug(null);
  }, [setActiveArticleSlug]);

  return {
    activeSlug: activeArticleSlug,
    navigateToArticle,
    navigateToHome,
  };
}
