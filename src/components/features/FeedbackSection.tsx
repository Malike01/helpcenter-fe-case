"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { TEXTS } from "@/constants";
import { cn } from "@/lib/utils";
import type { ArticleStats } from "@/types";

interface FeedbackSectionProps {
  initialStats: ArticleStats;
}

export function FeedbackSection({ initialStats }: FeedbackSectionProps) {
  const [stats, setStats] = useState<ArticleStats>(initialStats);
  const [submittedFeedback, setSubmittedFeedback] = useState<
    "positive" | "negative" | null
  >(null);

  const handleFeedback = useCallback(
    (isPositive: boolean) => {
      if (submittedFeedback) return;

      setStats((prev) => ({
        ...prev,
        likes: isPositive ? prev.likes + 1 : prev.likes,
        dislikes: isPositive ? prev.dislikes : prev.dislikes + 1,
      }));
      setSubmittedFeedback(isPositive ? "positive" : "negative");
    },
    [submittedFeedback],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full bg-card border border-border rounded-2xl p-8 text-center mt-12"
    >
      <h3 className="text-lg font-bold text-foreground mb-2">
        {TEXTS.feedback.usefulQuestion}
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        {TEXTS.feedback.description}
      </p>

      <div className="flex items-center justify-center gap-4">
        <motion.button
          whileHover={{ scale: submittedFeedback ? 1 : 1.05 }}
          whileTap={{ scale: submittedFeedback ? 1 : 0.95 }}
          onClick={() => handleFeedback(true)}
          disabled={submittedFeedback !== null}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-lg border text-sm font-medium transition-all duration-300",
            submittedFeedback === "positive"
              ? "bg-success/20 border-green-500 text-green-500"
              : "border-green-500 text-green-500 hover:bg-green-500/10",
            submittedFeedback === "negative" && "opacity-40",
          )}
        >
          <ThumbsUp className="w-4 h-4" />
          <span>
            {TEXTS.common.yes} {TEXTS.feedback.votes(stats.likes)}
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: submittedFeedback ? 1 : 1.05 }}
          whileTap={{ scale: submittedFeedback ? 1 : 0.95 }}
          onClick={() => handleFeedback(false)}
          disabled={submittedFeedback !== null}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-lg border text-sm font-medium transition-all duration-300",
            submittedFeedback === "negative"
              ? "bg-danger/20 border-red-500 text-red-500"
              : "border-red-500 text-red-500 hover:bg-red-500/10",
            submittedFeedback === "positive" && "opacity-40",
          )}
        >
          <ThumbsDown className="w-4 h-4" />
          <span>
            {TEXTS.common.no} {TEXTS.feedback.votes(stats.dislikes)}
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {submittedFeedback && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-muted-foreground mt-4"
          >
            {TEXTS.feedback.thankYou}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
