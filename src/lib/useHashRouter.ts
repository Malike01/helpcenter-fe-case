"use client";

import { useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { useHelpStore } from "@/store/useHelpStore";

/**
 * Hash-based URL routing hook.
 * Listens to `window.location.hash` natively.
 *
 * URL pattern: /yardim-merkezi#<slug>
 */
export function useHashRouter() {
  const pathname = usePathname();
  const setActiveArticleSlug = useHelpStore((s) => s.setActiveArticleSlug);
  const activeArticleSlug = useHelpStore((s) => s.activeArticleSlug);

  useEffect(() => {
    const syncHashToStore = () => {
      const hash = window.location.hash.replace("#", "");
      setActiveArticleSlug(hash || null);
    };

    syncHashToStore();

    window.addEventListener("hashchange", syncHashToStore);
    return () => window.removeEventListener("hashchange", syncHashToStore);
  }, [setActiveArticleSlug]);

  const navigateToArticle = useCallback((slug: string) => {
    window.location.hash = slug;
  }, []);

  const navigateToHome = useCallback(() => {
    window.history.pushState(null, "", pathname);
    setActiveArticleSlug(null);
  }, [pathname, setActiveArticleSlug]);

  return {
    activeSlug: activeArticleSlug,
    navigateToArticle,
    navigateToHome,
  };
}
