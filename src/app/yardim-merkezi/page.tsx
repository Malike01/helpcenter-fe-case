"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Headset } from "lucide-react";
import { useHelpStore } from "@/store/useHelpStore";
import { TEXTS } from "@/constants";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ArticleCardSkeleton } from "@/components/ui/ArticleCardSkeleton";
import { QuestionIcon } from "@/assets/icons";
import { Pagination } from "@/components/ui/Pagination";
import Image from "next/image";

const ITEMS_PER_PAGE = 8;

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

export default function YardimMerkeziPage() {
  const { filteredArticles, isSearching } = useHelpStore();
  const [currentPage, setCurrentPage] = React.useState(1);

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
    <div className="w-full max-w-7xl mx-auto flex flex-col items-center py-12 px-4 min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center max-w-4xl mb-12"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center mb-6"
        >
          <Image
            src={QuestionIcon}
            alt="Question"
            width={70}
            height={70}
            className="object-contain drop-shadow-lg shadow-emerald-500/20"
          />
        </motion.div>

        <h1 className="text-3xl font-bold text-foreground mb-4">
          {TEXTS.helpCenter.welcome}
        </h1>
        <p className="text-muted-foreground text-[15px] leading-relaxed mb-8">
          {TEXTS.helpCenter.description}
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
        >
          <Headset className="w-5 h-5" />
          <span>{TEXTS.helpCenter.liveSupportBtn}</span>
        </motion.button>
      </motion.div>

      <div className="w-full flex flex-col items-center flex-1">
        <AnimatePresence mode="wait">
          {isSearching ? (
            <motion.div
              key="skeletons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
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
              className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {currentArticles.map((item: any, index) => {
                const articleData = item.article || item;
                const iconData = item.categoryIcon || articleData.categoryIcon;

                return (
                  <motion.div
                    key={`${articleData.id}-${index}`}
                    variants={gridItemVariants}
                  >
                    <ArticleCard
                      article={articleData}
                      categoryIcon={iconData}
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
    </div>
  );
}
