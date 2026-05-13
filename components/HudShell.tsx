'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Layers, Map as MapIcon, BookOpen, Warehouse, GitGraph } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HudShellProps {
  children: React.ReactNode;
  activeSection: string;
  onSectionChange: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'hud', label: 'QUESTS', icon: Layers },
  { id: 'lore', label: 'LORE', icon: BookOpen },
  { id: 'skills', label: 'ARSENAL', icon: GitGraph },
  { id: 'constellation', label: 'CONSTELLATION', icon: MapIcon },
  { id: 'vault', label: 'VAULT', icon: Warehouse },
];

export function HudShell({ children, activeSection, onSectionChange }: HudShellProps) {
  return (
    <div className="min-h-screen bg-black text-white scanline flex relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      
      {/* Top Bar */}
      <header className="fixed top-0 left-0 w-full h-12 bg-black/60 backdrop-blur-xl border-b border-[#00f0ff22] flex justify-between items-center px-6 z-50">
        <div className="flex items-center gap-3">
          <motion.div 
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border border-[#00f0ff55] flex items-center justify-center"
          >
            <div className="w-2 h-2 bg-[#00f0ff] animate-pulse" />
          </motion.div>
          <span className="font-display font-black tracking-tighter text-[#00f0ff] text-lg uppercase">
            SEC_04 // NEURAL_LINK
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-4 font-mono text-[10px] text-[#00f0ff99] uppercase">
             <span>LAT: 12MS</span>
             <span>SYNC: 99.8%</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-[#00f0ff66] overflow-hidden bg-gray-900">
            <img 
              src="https://api.dicebear.com/7.x/pixel-art/svg?seed=Operator" 
              alt="Operator" 
              className="w-full h-full grayscale contrast-125"
            />
          </div>
        </div>
      </header>

      {/* Side Nav */}
      <nav className="fixed left-0 top-12 bottom-0 w-20 bg-black/40 backdrop-blur-md border-r border-[#00f0ff11] flex flex-col items-center py-8 z-40">
        <div className="flex flex-col gap-2 w-full px-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                "group w-full aspect-square flex flex-col items-center justify-center gap-1 rounded transition-all duration-300",
                activeSection === item.id 
                  ? "bg-[#00f0ff33] text-[#00f0ff] border-r-2 border-[#00f0ff] shadow-[inset_0_0_15px_rgba(0,240,255,0.1)]"
                  : "text-[#00f0ff66] hover:text-[#00f0ff] hover:bg-[#00f0ff11]"
              )}
            >
              <item.icon size={20} className={cn(activeSection === item.id && "drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]")} />
              <span className="font-display text-[8px] tracking-tight font-bold">{item.label}</span>
            </button>
          ))}
        </div>
        
        <div className="mt-auto pb-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-full border border-[#00f0ff33] flex items-center justify-center text-[#00f0ff] hover:bg-[#00f0ff11] transition-colors"
          >
            <Lock size={16} />
          </motion.button>
        </div>
      </nav>

      <main className="ml-20 mt-12 w-full p-8 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-7xl mx-auto"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
