"use client";

import React, { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { TEXTS } from "@/constants";
import { cn } from "@/lib/utils";
import { useHelpStore } from "@/store/useHelpStore";

export function SearchBar({ className }: { className?: string }) {
  const searchQuery = useHelpStore((s) => s.searchQuery);
  const setSearchQuery = useHelpStore((s) => s.setSearchQuery);
  const filterData = useHelpStore((s) => s.filterData);
  const setIsSearching = useHelpStore((s) => s.setIsSearching);
  const [localQuery, setLocalQuery] = useState(searchQuery);

  // Debounce for smooth filtering and skeleton simulation
  useEffect(() => {
    setIsSearching(true);
    const handler = setTimeout(() => {
      setSearchQuery(localQuery);
      filterData(localQuery);
    }, 400);

    return () => clearTimeout(handler);
  }, [localQuery, setSearchQuery, filterData, setIsSearching]);

  // Keep local sync if global changes outside
  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const handleClear = () => {
    setLocalQuery("");
  };

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input
        type="text"
        value={localQuery}
        aria-live="polite"
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder={TEXTS.common.searchPlaceholder}
        aria-label={TEXTS.common.searchPlaceholder}
        className="w-full h-11 bg-card border border-border rounded-xl pl-10 pr-4 text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
      />
      {localQuery && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-md hover:bg-accent text-muted-foreground transition-colors"
          aria-label="Aramayı temizle"
          type="button"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
