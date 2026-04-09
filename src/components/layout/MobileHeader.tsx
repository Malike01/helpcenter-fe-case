"use client";

import React, { useState } from 'react';
import { Search, Grid, ChevronUp, X } from 'lucide-react';

export function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="md:hidden flex flex-col w-full bg-background border-b border-border">
      {/* Top Section: Search */}
      <div className="p-4 bg-[#1e1e1e]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full h-11 bg-card border border-border rounded-xl pl-10 pr-4 text-sm text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Categories Button */}
      <div className="px-4 py-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Grid className="w-5 h-5 text-emerald-500" />
          <span className="font-semibold text-foreground"></span>
        </div>
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-card border border-border p-2 rounded-lg"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* Help Center Title */}
      <div className="px-4 py-4 border-t border-border bg-[#1a1a1a]">
        <h2 className="font-semibold text-lg text-foreground"></h2>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border bg-card">
            <div className="flex items-center gap-3">
              <Grid className="w-5 h-5 text-emerald-500" />
              <span className="font-semibold text-foreground"></span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="p-2">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto w-full bg-background">
              <div className="p-4"></div>
          </div>
        </div>
      )}
    </div>
  );
}