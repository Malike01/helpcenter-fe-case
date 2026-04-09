"use client";

import React, { useState, useEffect } from "react";
import { Search, Grid, ChevronDown, X } from "lucide-react";
import { TEXTS } from "@/constants";
import { Sidebar } from "@/components/layout/Sidebar";
import { useHelpStore } from "@/store/useHelpStore";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { activeArticleSlug } = useHelpStore();

  useEffect(() => {
    setMenuOpen(false);
  }, [activeArticleSlug]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="w-full shrink-0 bg-background border-b border-border">
      <div className="hidden md:flex items-center h-16 px-6 w-full">
        <div className="font-bold text-lg tracking-wide text-foreground">
          {TEXTS.helpCenter.title}
        </div>
      </div>

      <div className="flex md:hidden flex-col w-full">
        <div className="p-4 bg-background">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder={TEXTS.common.searchPlaceholder}
              aria-label={TEXTS.common.searchPlaceholder}
              className="w-full h-11 bg-card border border-border rounded-xl pl-10 pr-4 text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Grid
              className="w-5 h-5 text-emerald-500"
              aria-hidden="true"
            />
            <span className="font-semibold text-foreground">
              {TEXTS.common.categories}
            </span>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="bg-card border border-border p-2 rounded-lg text-foreground hover:bg-card-hover transition-colors"
          >
            {menuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="px-4 py-4 bg-background">
          <h2 className="font-semibold text-lg text-foreground">
            {TEXTS.helpCenter.title}
          </h2>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-background flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border bg-background shrink-0">
            <div className="flex items-center gap-3">
              <Grid
                className="w-5 h-5 text-emerald-500"
                aria-hidden="true"
              />
              <span className="font-semibold text-foreground">
                {TEXTS.common.categories}
              </span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 text-foreground hover:bg-card rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto w-full bg-background relative flex">
            <div className="w-full">
              <Sidebar className="border-none w-full" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}