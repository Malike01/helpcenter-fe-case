// components/ui/NotFound.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

interface NotFoundProps {
  title: string;
  description?: string;
  buttonText?: string;
  onAction?: () => void;
}

export function NotFound({
  title,
  description,
  buttonText = "Geri Dön",
  onAction,
}: NotFoundProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center"
    >
      <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">
        {title}
      </h2>

      {description && (
        <p className="text-muted-foreground mb-8 max-w-md">{description}</p>
      )}

      {onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 bg-card border border-border hover:bg-card-hover px-5 py-2.5 rounded-lg text-foreground transition-colors font-medium shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{buttonText}</span>
        </button>
      )}
    </motion.div>
  );
}
