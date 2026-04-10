"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCenterHero } from "@/components/features/HelpCenterHero";
import { HelpCenterContent } from "@/components/features/HelpCenterContent";
import { ArticleDetailView } from "@/components/features/ArticleDetailView";
import { useHashRouter } from "@/lib/useHashRouter";

export default function YardimMerkeziPage() {
  const { activeSlug } = useHashRouter();

  return (
    <AnimatePresence mode="wait">
      {activeSlug ? (
        <motion.div
          key="article-detail"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="w-full min-h-full"
        >
          <ArticleDetailView />
        </motion.div>
      ) : (
        <motion.div
          key="home"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="w-full max-w-7xl mx-auto flex flex-col items-center py-12 px-4 min-h-full"
        >
          <HelpCenterHero />
          <HelpCenterContent />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
