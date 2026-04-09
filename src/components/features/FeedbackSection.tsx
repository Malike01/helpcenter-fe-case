"use client";

import React, { useState, useCallback } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useHelpStore } from "@/store/useHelpStore";
import { TEXTS } from "@/constants";
import { cn } from "@/lib/utils";

interface FeedbackSectionProps {
  slug: string;
}

export function FeedbackSection({ slug }: FeedbackSectionProps) {
  const { submitFeedback, getActiveArticleDetail } = useHelpStore();
  const [submittedFeedback, setSubmittedFeedback] = useState<
    "positive" | "negative" | null
  >(null);

  const detail = getActiveArticleDetail();
  const stats = detail?.stats;

  const handleFeedback = useCallback(
    (isPositive: boolean) => {
      if (submittedFeedback) return;
      submitFeedback(slug, isPositive);
      setSubmittedFeedback(isPositive ? "positive" : "negative");
    },
    [slug, submitFeedback, submittedFeedback],
  );

  if (!stats) return null;

  return (
    <div className="w-full bg-card border border-border rounded-2xl p-8 text-center mt-8">
      <h3 className="text-lg font-bold text-foreground mb-2">
        {TEXTS.feedback.usefulQuestion}
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        {TEXTS.feedback.description}
      </p>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => handleFeedback(true)}
          disabled={submittedFeedback !== null}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-lg border text-sm font-medium transition-all",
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
        </button>

        <button
          onClick={() => handleFeedback(false)}
          disabled={submittedFeedback !== null}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-lg border text-sm font-medium transition-all",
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
        </button>
      </div>
    </div>
  );
}
