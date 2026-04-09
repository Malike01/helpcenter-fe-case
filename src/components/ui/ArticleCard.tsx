"use client";

import React from "react";
import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import { Eye, ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useHashRouter } from "@/lib/useHashRouter";
import { useHelpStore } from "@/store/useHelpStore";
import type { EnrichedArticle } from "@/types";
import LiveStatusIcon from "@/assets/icons/sidebar/live-status.png";
import CancelIcon from "@/assets/icons/sidebar/cancel.png";
import VerifiedShieldIcon from "@/assets/icons/sidebar/verified-shield.png";
import PlayIcon from "@/assets/icons/sidebar/play.png";

const iconMap: Record<string, StaticImageData> = {
  signal: LiveStatusIcon,
  shield: VerifiedShieldIcon,
  play: PlayIcon,
  cross: CancelIcon,
};

interface ArticleCardProps {
  article: EnrichedArticle;
  className?: string;
}

const StatPill = ({
  icon: Icon,
  value,
}: {
  icon: React.ElementType;
  value: number;
}) => (
  <div className="flex items-center gap-2 bg-surface-active hover:bg-surface-hover transition-colors px-3 py-1.5 rounded-full text-[13px] text-[#b8b8b8] border-none">
    <Icon className="w-4 h-4" fill="#b8b8b8" strokeWidth={1} color="#b8b8b8" />
    <span className="font-medium">{value.toLocaleString("tr-TR")}</span>
  </div>
);

export function ArticleCard({ article, className }: ArticleCardProps) {
  const iconSrc = iconMap[article.categoryIcon];
  const { navigateToArticle } = useHashRouter();
  const { articleDetails } = useHelpStore();

  const detail = articleDetails[article.slug];
  const stats = detail?.stats;

  const statItems = stats
    ? [
        { id: "views", icon: Eye, value: stats.views },
        { id: "likes", icon: ThumbsUp, value: stats.likes },
        { id: "dislikes", icon: ThumbsDown, value: stats.dislikes },
      ]
    : [];

  return (
    <motion.button
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigateToArticle(article.slug)}
      className={cn(
        "flex flex-col items-center text-center p-6 bg-card border border-border rounded-2xl hover:border-border/80 transition-all duration-300 group w-full",
        className,
      )}
    >
      <div className="w-16 h-16 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
        {iconSrc ? (
          <Image
            src={iconSrc}
            alt={article.categoryTitle}
            width={64}
            height={64}
            className="object-contain"
          />
        ) : null}
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-1">
        {article.title}
      </h3>

      <p className="text-sm text-muted-foreground line-clamp-3 mb-6 leading-relaxed px-2">
        {article.summary}
      </p>

      {statItems.length > 0 && (
        <div className="flex items-center justify-center gap-2 mt-auto w-full">
          {statItems.map((stat) => (
            <StatPill key={stat.id} icon={stat.icon} value={stat.value} />
          ))}
        </div>
      )}
    </motion.button>
  );
}
