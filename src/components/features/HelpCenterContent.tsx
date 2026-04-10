"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHelpStore } from "@/store/useHelpStore";
import { TEXTS } from "@/constants";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ArticleCardSkeleton } from "@/components/ui/ArticleCardSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import type { EnrichedArticle } from "@/types";

const ITEMS_PER_PAGE = 9;

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const gridItemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export function HelpCenterContent() {
  const [currentPage, setCurrentPage] = React.useState(1);

  const filteredArticles = useHelpStore((s) => s.filteredArticles);
  const isSearching = useHelpStore((s) => s.isSearching);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [filteredArticles]);

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = filteredArticles.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return (
    <div className="w-full flex flex-col items-center flex-1">
      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div
            key="skeletons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4"
          >
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <ArticleCardSkeleton key={i} index={i} />
            ))}
          </motion.div>
        ) : currentArticles.length > 0 ? (
          <motion.div
            key={`page-${currentPage}`}
            variants={gridContainerVariants}
            initial="hidden"
            animate="visible"
            className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4"
          >
            {currentArticles.map((item: EnrichedArticle, index: number) => {
              const articleData = item;
              const iconData = item.categoryIcon;

              return (
                <motion.div
                  key={`${articleData.id}-${index}`}
                  variants={gridItemVariants}
                  className="flex"
                >
                  <ArticleCard
                    article={articleData}
                    categoryIcon={iconData}
                    className="flex-1"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="no-result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="col-span-full py-12 text-center text-muted-foreground w-full"
          >
            {TEXTS.helpCenter.noResult}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {!isSearching && totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
