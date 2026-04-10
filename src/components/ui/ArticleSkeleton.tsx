// components/ui/ArticleSkeleton.tsx
import React from "react";

export function ArticleSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 animate-pulse">
      {/* Go Back Button Skeleton */}
      <div className="w-28 h-10 bg-card border border-border rounded-lg mb-8" />

      {/* Article Content Skeleton */}
      <div className="bg-card rounded-2xl p-8 border border-border">
        <div className="h-8 bg-muted rounded-md w-3/4 sm:w-1/2 mb-6" />
        <div className="space-y-3 mb-8">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-11/12" />
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-4/5" />
        </div>
        <div className="w-full h-[300px] sm:h-[400px] bg-muted rounded-xl mb-8" />
      </div>

      {/* Feedback Section Skeleton */}
      <div className="mt-6 w-full h-24 bg-card border border-border rounded-2xl" />
    </div>
  );
}
