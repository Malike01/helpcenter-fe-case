"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { useHelpStore } from "@/store/useHelpStore";
import Image, { StaticImageData } from "next/image";
import { useHashRouter } from "@/lib/useHashRouter";
import { SearchBar } from "@/components/ui/SearchBar";

import LiveStatusIcon from "@/assets/icons/sidebar/live-status.png";
import CancelIcon from "@/assets/icons/sidebar/cancel.png";
import VerifiedShieldIcon from "@/assets/icons/sidebar/verified-shield.png";
import PlayIcon from "@/assets/icons/sidebar/play.png";
import { cn } from "@/lib/utils";

const iconMap: Record<string, StaticImageData> = {
  signal: LiveStatusIcon,
  shield: VerifiedShieldIcon,
  play: PlayIcon,
  cross: CancelIcon,
};

export function Sidebar({ className }: { className?: string }) {
  const { activeSlug, navigateToArticle } = useHashRouter();
  const { filteredCategories } = useHelpStore();
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  useEffect(() => {
    if (activeSlug) {
      const category = filteredCategories.find((c) =>
        c.articles.some((a) => a.slug === activeSlug),
      );
      if (category) {
        setOpenCategoryId(category.id);
      }
    } else {
      setOpenCategoryId(filteredCategories[0]?.id || null);
    }
  }, [activeSlug, filteredCategories]);

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={cn(
        "flex flex-col w-full h-full md:w-[400px] relative",
        className,
      )}
    >
      <div className="hidden md:block absolute right-0 top-4 bottom-0 w-px bg-border" />

      <div className="hidden md:flex flex-col pt-0">
        <div className="p-4 bg-background">
          <div className="relative">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredCategories.map((category) => {
          const isOpen = openCategoryId === category.id;

          return (
            <div
              key={category.id}
              className="flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isOpen}
                className="flex items-center justify-between p-4 w-full text-left bg-card hover:bg-card-hover transition-colors focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  {iconMap[category.icon] && (
                    <Image
                      src={iconMap[category.icon]}
                      alt={category.title}
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  )}
                  <span className="font-medium text-foreground">
                    {category.title}
                  </span>
                </div>
                <div
                  className={cn(
                    "p-1 rounded bg-surface flex items-center justify-center transition-transform duration-300",
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-foreground transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto" },
                      collapsed: { opacity: 0, height: 0 },
                    }}
                    transition={{
                      duration: 0.3,
                      ease: [0.04, 0.62, 0.23, 0.98],
                    }}
                  >
                    <div className="flex flex-col pb-4 px-4 gap-1">
                      {category.articles.map((item) => {
                        const isActive = activeSlug === item.slug;
                        return (
                          <button
                            key={item.id}
                            onClick={() => navigateToArticle(item.slug)}
                            className={cn(
                              "text-left py-2.5 px-3 rounded-lg text-sm transition-all relative overflow-hidden block w-full",
                              isActive
                                ? "bg-surface-active text-white font-medium"
                                : "text-muted-foreground hover:text-white hover:bg-surface-hover",
                            )}
                          >
                            {item.title}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
