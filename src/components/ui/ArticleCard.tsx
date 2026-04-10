import React from "react";
import Image from "next/image";
import { Eye, ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArticleSummary } from "@/types";
import { motion } from "framer-motion";
import { useHashRouter } from "@/lib/useHashRouter";
import { iconMap } from "@/constants";

interface ArticleCardProps {
  article: ArticleSummary;
  categoryTitle: string;
  categoryIcon: string;
  className?: string;
}

const StatPill = ({
  id,
  icon: Icon,
  value,
}: {
  id: string;
  icon: React.ElementType;
  value: number;
}) => (
  <div className="flex items-center gap-2 bg-surface-active hover:bg-surface-hover transition-colors px-3 py-1.5 rounded-full text-[13px] text-[#b8b8b8] border-none">
    <Icon
      className="w-4 h-4"
      fill={id === "views" ? "none" : "#b8b8b8"}
      strokeWidth={id === "views" ? 2 : 1}
      color="#b8b8b8"
    />
    <span className="font-medium">{value.toLocaleString("tr-TR")}</span>
  </div>
);

export function ArticleCard({
  article,
  categoryTitle,
  categoryIcon,
  className,
}: ArticleCardProps) {
  const iconSrc = categoryIcon ? iconMap[categoryIcon] : null;
  const stats = article.stats;

  const { navigateToArticle } = useHashRouter();

  const statItems = stats
    ? [
        { id: "views", icon: Eye, value: stats.views || 0 },
        { id: "likes", icon: ThumbsUp, value: stats.likes || 0 },
        ...(stats.dislikes !== undefined
          ? [{ id: "dislikes", icon: ThumbsDown, value: stats.dislikes }]
          : []),
      ]
    : [];

  return (
    <motion.button
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigateToArticle(article.slug)}
      className={cn(
        "flex flex-col items-center text-center p-5 bg-card border border-border rounded-2xl hover:border-border/80 transition-all duration-300 group w-full h-full",
        className,
      )}
    >
      <div className="w-16 h-16 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
        {iconSrc && (
          <Image
            src={iconSrc}
            alt={article.title}
            width={64}
            height={64}
            className="object-contain"
          />
        )}
      </div>

      <h3 className="text-[17px] font-semibold text-foreground mb-2 line-clamp-1">
        {categoryTitle}
      </h3>

      <p className="text-[13px] text-muted-foreground line-clamp-3 mb-4 leading-relaxed px-2">
        {article.summary}
      </p>

      {statItems.length > 0 && (
        <div className="flex items-center justify-center gap-2 mt-auto w-full">
          {statItems.map((stat) => (
            <StatPill
              key={stat.id}
              id={stat.id}
              icon={stat.icon}
              value={stat.value}
            />
          ))}
        </div>
      )}
    </motion.button>
  );
}
