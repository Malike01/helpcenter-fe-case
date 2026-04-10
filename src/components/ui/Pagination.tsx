import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, start + maxVisiblePages - 1);

      if (end === totalPages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }

      for (let i = start; i <= end; i++) pages.push(i);
    }
    return pages;
  };

  return (
    <nav
      className={cn(
        "flex items-center justify-center gap-1.5 md:gap-2 mt-12 mb-8 w-full px-2",
        className,
      )}
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 md:p-2.5 rounded-xl border border-border bg-card hover:bg-card-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 shrink-0"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>

      <div className="flex items-center gap-1.5 md:gap-2 overflow-x-auto no-scrollbar py-1">
        {getPageNumbers().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={cn(
              "w-10 h-10 md:w-11 md:h-11 rounded-xl border transition-all duration-200 font-semibold text-sm active:scale-95 shrink-0",
              currentPage === page
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                : "bg-card border-border text-muted-foreground hover:border-border/80 hover:bg-card-hover hover:text-foreground",
            )}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 md:p-2.5 rounded-xl border border-border bg-card hover:bg-card-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 shrink-0"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>
    </nav>
  );
}
