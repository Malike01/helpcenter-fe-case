"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { TEXTS } from "@/constants";
import { FeedbackSection } from "./FeedbackSection";
import Image, { StaticImageData } from "next/image";
import { CoverImage } from "@/assets/icons";
import type { MergedArticle } from "@/lib/data";
import { useHashRouter } from "@/lib/useHashRouter";

const articleImageMap: Record<string, StaticImageData> = {
  "cover-image": CoverImage,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function ArticleDetailView({
  article,
}: {
  article: MergedArticle | null;
}) {
  const { navigateToHome } = useHashRouter();

  if (!article) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center"
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">
          {TEXTS.articleDetail.articleNotFound}
        </h2>
        <p className="text-muted-foreground mb-8">
          {TEXTS.articleDetail.goBackToHome}
        </p>
        <button
          onClick={navigateToHome}
          className="flex items-center gap-2 bg-card border border-border hover:bg-card-hover px-5 py-2.5 rounded-lg text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{TEXTS.common.goBack}</span>
        </button>
      </motion.div>
    );
  }

  const resolvedImages = article.images
    .map((key) => articleImageMap[key])
    .filter(Boolean);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8"
    >
      <button onClick={navigateToHome}>
        <motion.div
          variants={childVariants}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex flex-row items-center cursor-pointer gap-2 bg-card border border-border hover:bg-card-hover px-5 py-2.5 rounded-lg text-foreground transition-colors mb-8 text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{TEXTS.common.goBack}</span>
        </motion.div>
      </button>
      <motion.div variants={childVariants} className="bg-card rounded-2xl p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
          {article.title}
        </h1>

        <div className="text-muted-foreground text-[15px] leading-relaxed whitespace-pre-line mb-8">
          {article.content}
        </div>

        {resolvedImages.length > 0 && (
          <motion.div
            variants={childVariants}
            className="flex flex-col gap-4 mb-8"
          >
            {resolvedImages.map((imgSrc, index) => (
              <div
                key={index}
                className="w-full rounded-xl overflow-hidden border border-border"
              >
                <Image
                  src={imgSrc}
                  alt={`${article.title} - ${index + 1}`}
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </motion.div>
        )}

        <motion.div variants={childVariants} className="mt-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            {article.title}
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            {article.content.split("\n\n")[0]}
          </p>
        </motion.div>
      </motion.div>

      <FeedbackSection
        initialStats={article.stats || { views: 0, likes: 0, dislikes: 0 }}
      />
    </motion.div>
  );
}
