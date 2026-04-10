"use client";

import { useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useHelpStore } from "@/store/useHelpStore";

export function useHashRouter() {
  const { activeArticleSlug, setActiveArticleSlug } = useHelpStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const parts = pathname.split('/');
    if (parts.length > 2 && parts[1] === 'yardim-merkezi') {
      setActiveArticleSlug(parts[parts.length - 1]);
    } else {
      setActiveArticleSlug(null);
    }
  }, [pathname, setActiveArticleSlug]);

  const navigateToArticle = useCallback(
    (slug: string) => {
      router.push(`/yardim-merkezi/${slug}`);
    },
    [router],
  );

  const navigateToHome = useCallback(() => {
    router.push('/yardim-merkezi');
  }, [router]);

  return {
    activeSlug: activeArticleSlug,
    navigateToArticle,
    navigateToHome,
  };
}
