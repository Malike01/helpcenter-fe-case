"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { CATEGORIES } from '@/mock/mockData';
import { TEXTS } from '@/constants';
import { cn } from '@/lib/utils';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

import LiveStatusIcon from '@/assets/icons/sidebar/live-status.png';
import CancelIcon from '@/assets/icons/sidebar/cancel.png';
import VerifiedShieldIcon from '@/assets/icons/sidebar/verified-shield.png';
import PlayIcon from '@/assets/icons/sidebar/play.png';

const iconMap: Record<string, StaticImageData> = {
  signal: LiveStatusIcon,
  shield: VerifiedShieldIcon,
  play: PlayIcon,
  cross: CancelIcon,
};

export function Sidebar({ className }: { className?: string }) {
  const params = useParams();
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);
  
  const articleId = params?.articleId as string | undefined;

  useEffect(() => {
    if (articleId) {
      const category = CATEGORIES.find(c => c.items.some(i => i.id === articleId));
      if (category) {
        setOpenCategoryId(category.id);
      }
    } else {
      setOpenCategoryId(CATEGORIES[0]?.id || null);
    }
  }, [articleId]);

  const toggleCategory = (id: string) => {
    setOpenCategoryId(prev => (prev === id ? null : id));
  };

  return (
    <div className={cn("flex flex-col w-full h-full md:w-[400px] md:border-r md:border-border", className)}>
      {/* Desktop Top Section inside sidebar */}
      <div className="hidden md:flex flex-col">
        <div className="p-4 bg-background">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={TEXTS.common.searchPlaceholder} 
              aria-label={TEXTS.common.searchPlaceholder}
              className="w-full h-11 bg-card border border-border rounded-xl pl-10 pr-4 text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {CATEGORIES.map((category) => {
          const isOpen = openCategoryId === category.id;
          
          return (
            <div key={category.id} className="flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all">
              <button
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isOpen}
                className="flex items-center justify-between p-4 w-full text-left bg-card hover:bg-card-hover transition-colors focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  {iconMap[category.icon] && (
                    <Image src={iconMap[category.icon]} alt={category.title} width={24} height={24} className="w-6 h-6" />
                  )}
                  <span className="font-medium text-foreground">{category.title}</span>
                </div>
                <div className={cn(
                  "p-1 rounded bg-surface flex items-center justify-center transition-transform duration-300",
                )}>
                  <ChevronDown 
                    className={cn("w-4 h-4 text-foreground transition-transform duration-300", isOpen && "rotate-180")} 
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
                      collapsed: { opacity: 0, height: 0 }
                    }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="flex flex-col pb-4 px-4 gap-1">
                      {category.items.map((item) => {
                        const isActive = articleId === item.id;
                        return (
                          <Link
                            key={item.id}
                            href={`/${item.id}`}
                            className={cn(
                              "text-left py-2.5 px-3 rounded-lg text-sm transition-all relative overflow-hidden block",
                              isActive ? "bg-surface-active text-white font-medium" : "text-muted-foreground hover:text-white hover:bg-surface-hover"
                            )}
                          >
                            {item.title}
                          </Link>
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
