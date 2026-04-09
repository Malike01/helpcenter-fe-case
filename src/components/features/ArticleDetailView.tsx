"use client";

import React from "react";
import { ChevronLeft } from "lucide-react";
import { useHelpStore } from "@/store/useHelpStore";
import { useHashRouter } from "@/lib/useHashRouter";
import { TEXTS } from "@/constants";
import { FeedbackSection } from "./FeedbackSection";
import Image, { StaticImageData } from "next/image";
import { CoverImage } from "@/assets/icons";

const articleImageMap: Record<string, StaticImageData> = {
  "cover-image": CoverImage,
};

export function ArticleDetailView() {
  const { navigateToHome, activeSlug } = useHashRouter();
  const { getActiveArticleDetail, getActiveArticleSummary } = useHelpStore();

  const detail = getActiveArticleDetail();
  const summary = getActiveArticleSummary();

  if (!detail || !summary) {
    return (
      <div className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">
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
      </div>
    );
  }

  const resolvedImages = detail.images
    .map((key) => articleImageMap[key])
    .filter(Boolean);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={navigateToHome}
        className="flex items-center gap-2 bg-card border border-border hover:bg-card-hover px-5 py-2.5 rounded-lg text-foreground transition-colors mb-8 text-sm font-medium"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>{TEXTS.common.goBack}</span>
      </button>

      <div className="bg-card rounded-2xl p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
          {summary.title}
        </h1>

        <div className="text-muted-foreground text-[15px] leading-relaxed whitespace-pre-line mb-8">
          {detail.content}
        </div>

        {resolvedImages.length > 0 && (
          <div className="flex flex-col gap-4 mb-8">
            {resolvedImages.map((imgSrc, index) => (
              <div
                key={index}
                className="w-full rounded-xl overflow-hidden border border-border"
              >
                <Image
                  src={imgSrc}
                  alt={`${summary.title} - ${index + 1}`}
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
            {summary.title}
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            {detail.content.split("\n\n")[0]}
          </p>
        </div>
      </div>

      {activeSlug && <FeedbackSection slug={activeSlug} />}
    </div>
  );
}
