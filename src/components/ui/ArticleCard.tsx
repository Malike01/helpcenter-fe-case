import React from "react";
import Image, { StaticImageData } from "next/image";
import { Eye, ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArticleSummary } from "@/types";

import LiveStatusIcon from "@/assets/icons/sidebar/live-status.png";
import CancelIcon from "@/assets/icons/sidebar/cancel.png";
import VerifiedShieldIcon from "@/assets/icons/sidebar/verified-shield.png";
import PlayIcon from "@/assets/icons/sidebar/play.png";
import { motion } from "framer-motion";
import { useHashRouter } from "@/lib/useHashRouter";

const iconMap: Record<string, StaticImageData> = {
  signal: LiveStatusIcon,
  shield: VerifiedShieldIcon,
  play: PlayIcon,
  cross: CancelIcon,
};

interface ArticleCardProps {
  article: ArticleSummary;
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
        "flex flex-col items-center text-center p-6 bg-card border border-border rounded-2xl hover:border-border/80 transition-all duration-300 group w-full",
        className,
      )}
    >
      <div className="w-16 h-16 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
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

      <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-1">
        {article.title}
      </h3>

      <p className="text-sm text-muted-foreground line-clamp-3 mb-6 leading-relaxed px-2">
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
