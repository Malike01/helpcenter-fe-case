"use client";

import React from "react";
import { Headset } from "lucide-react";
import { useHelpStore } from "@/store/useHelpStore";
import { TEXTS } from "@/constants";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { QuestionIcon } from "@/assets/icons";
import { Pagination } from "@/components/ui/Pagination";
import Image from "next/image";

const ITEMS_PER_PAGE = 8;

export default function HelpCenterPage() {
  const { filteredArticles, isSearching } = useHelpStore();
  const [currentPage, setCurrentPage] = React.useState(1);

  // Reset to first page when search results change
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
      {/* Welcome Section */}
      <div className="flex flex-col items-center text-center max-w-4xl mb-12">
        <div className="flex items-center justify-center mb-6">
          <Image
            src={QuestionIcon}
            alt="Question"
            width={70}
            height={70}
            className="object-contain drop-shadow-lg shadow-emerald-500/20"
          />
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-4">
          {TEXTS.helpCenter.welcome}
        </h1>
        <p className="text-muted-foreground text-[15px] leading-relaxed mb-8">
          {TEXTS.helpCenter.description}
        </p>

        <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20 active:scale-95">
          <Headset className="w-5 h-5" />
          <span>{TEXTS.helpCenter.liveSupportBtn}</span>
        </button>
      </div>

      {/* Grid Section */}
      <div className="w-full flex flex-col items-center flex-1">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {isSearching ? (
            /* Skeletons */
            Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 bg-card border border-border rounded-xl w-full h-[260px] animate-pulse"
              >
                <div className="w-12 h-12 bg-muted rounded-full mb-4"></div>
                <div className="w-3/4 h-5 bg-muted rounded mb-3"></div>
                <div className="w-full h-3 bg-muted rounded mb-2"></div>
                <div className="w-5/6 h-3 bg-muted rounded mb-6"></div>
                <div className="w-2/3 h-8 bg-muted rounded-full mt-auto"></div>
              </div>
            ))
          ) : currentArticles.length > 0 ? (
            currentArticles.map((article, index) => (
              <ArticleCard key={`${article.id}-${index}`} article={article} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              {TEXTS.helpCenter.noResult}
            </div>
          )}
        </div>

        {/* Pagination */}
        {!isSearching && totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}
