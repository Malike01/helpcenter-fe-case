"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { TEXTS } from "@/constants";
import { FeedbackSection } from "./FeedbackSection";
import Image, { StaticImageData } from "next/image";
import { CoverImage } from "@/assets/icons";
import { useHashRouter } from "@/lib/useHashRouter";
import { MergedArticle } from "@/types";
import { getArticleBySlug } from "@/lib/data";
import { ArticleSkeleton } from "../ui/ArticleSkeleton";
import { NotFound } from "../ui/NotFound";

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

/**
 * Splits article content into two halves by paragraph count.
 * Used to render the content + image + content layout.
 */
function splitContent(content: string): [string, string] {
  const paragraphs = content.split("\n\n");

  if (paragraphs.length <= 1) {
    return [content, ""];
  }

  const midpoint = Math.ceil(paragraphs.length / 2);
  return [
    paragraphs.slice(0, midpoint).join("\n\n"),
    paragraphs.slice(midpoint).join("\n\n"),
  ];
}

export function ArticleDetailView() {
  const { activeSlug, navigateToHome } = useHashRouter();
  const [article, setArticle] = useState<MergedArticle | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchArticleData() {
      if (!activeSlug) return;

      setIsLoading(true);
      const data = await getArticleBySlug(activeSlug);
      setArticle(data);
      setIsLoading(false);
    }

    fetchArticleData();
  }, [activeSlug]);

  const resolvedImages = useMemo(
    () =>
      article?.images.map((key) => articleImageMap[key]).filter(Boolean) ?? [],
    [article?.images],
  );

  const [contentBefore, contentAfter] = useMemo(
    () => (article ? splitContent(article.content) : ["", ""]),
    [article],
  );

  if (isLoading) return <ArticleSkeleton />;

  if (!article)
    return (
      <NotFound
        title={TEXTS.articleDetail.articleNotFound}
        description={TEXTS.articleDetail.goBackToHome}
        buttonText={TEXTS.common.goBack}
        onAction={navigateToHome}
      />
    );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16"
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
      <motion.div
        variants={childVariants}
        className="bg-card rounded-2xl p-8 border border-border"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
          {article.title}
        </h1>

        {/* First half of content */}
        <div className="text-muted-foreground text-[15px] leading-relaxed whitespace-pre-line mb-8">
          {contentBefore}
        </div>

        {/* Article images */}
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

        {/* Second half of content */}
        {contentAfter && (
          <div className="text-muted-foreground text-[15px] leading-relaxed whitespace-pre-line mb-4">
            {contentAfter}
          </div>
        )}
      </motion.div>

      <FeedbackSection
        initialStats={article.stats || { views: 0, likes: 0, dislikes: 0 }}
      />
    </motion.div>
  );
}
