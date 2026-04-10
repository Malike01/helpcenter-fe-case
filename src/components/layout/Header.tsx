"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TEXTS } from "@/constants";
import { Sidebar } from "@/components/layout/Sidebar";
import { useHelpStore } from "@/store/useHelpStore";
import { SearchBar } from "@/components/ui/SearchBar";
import Image from "next/image";
import { CategoriesIcon } from "@/assets/icons";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeArticleSlug = useHelpStore((s) => s.activeArticleSlug);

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
          <SearchBar className="w-full" />
        </div>

        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={CategoriesIcon}
              alt="Categories"
              width={20}
              height={20}
              className="w-5 h-5 text-emerald-500"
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

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 z-50 bg-background flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-border bg-background shrink-0">
              <div className="flex items-center gap-3">
                <Image
                  src={CategoriesIcon}
                  alt="Categories"
                  width={20}
                  height={20}
                  className="w-5 h-5 text-emerald-500"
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
