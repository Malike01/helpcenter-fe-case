"use client";

import React from "react";
import { motion } from "framer-motion";

interface ArticleCardSkeletonProps {
  index: number;
}

export function ArticleCardSkeleton({ index }: ArticleCardSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="flex flex-col items-center text-center p-6 bg-card border border-border rounded-2xl w-full h-[260px]"
    >
      <div className="w-12 h-12 bg-muted rounded-full mb-4 animate-pulse" />
      <div className="w-3/4 h-5 bg-muted rounded mb-3 animate-pulse" />
      <div className="w-full h-3 bg-muted rounded mb-2 animate-pulse" />
      <div className="w-5/6 h-3 bg-muted rounded mb-6 animate-pulse" />
      <div className="flex gap-2 mt-auto w-2/3">
        <div className="flex-1 h-8 bg-muted rounded-full animate-pulse" />
        <div className="flex-1 h-8 bg-muted rounded-full animate-pulse" />
        <div className="flex-1 h-8 bg-muted rounded-full animate-pulse" />
      </div>
    </motion.div>
  );
}
