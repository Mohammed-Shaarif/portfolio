'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HudContainerProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  corner?: 'tl' | 'tr' | 'bl' | 'br' | 'all';
}

export function HudContainer({ title, subtitle, children, className, corner = 'all' }: HudContainerProps) {
  return (
    <div className={cn(
      "relative bg-gray-900/60 backdrop-blur-md border border-[#00f0ff33] p-6 cyber-grid",
      className
    )}>
      {/* Corner Brackets */}
      {(corner === 'tl' || corner === 'all') && (
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00f0ff] -translate-x-[1px] -translate-y-[1px]" />
      )}
      {(corner === 'tr' || corner === 'all') && (
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00f0ff] translate-x-[1px] -translate-y-[1px]" />
      )}
      {(corner === 'bl' || corner === 'all') && (
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00f0ff] -translate-x-[1px] translate-y-[1px]" />
      )}
      {(corner === 'br' || corner === 'all') && (
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00f0ff] translate-x-[1px] translate-y-[1px]" />
      )}

      {/* Header */}
      {(title || subtitle) && (
        <div className="mb-4 border-b border-[#00f0ff1a] pb-2">
          {subtitle && <div className="font-mono text-[10px] text-[#00f0ff99] uppercase tracking-widest">{subtitle}</div>}
          {title && <h3 className="font-display text-lg font-bold text-white tracking-tight uppercase">{title}</h3>}
        </div>
      )}

      {children}
    </div>
  );
}

interface StatusBarProps {
  label: string;
  value: number; // 0 to 1
  color?: 'cyan' | 'green' | 'orange';
  statusText?: string;
}

export function StatusBar({ label, value, color = 'cyan', statusText }: StatusBarProps) {
  const segments = 10;
  const activeSegments = Math.floor(value * segments);

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex justify-between items-end font-mono text-[10px] uppercase">
        <span className="text-gray-400">{label}</span>
        {statusText && <span className={cn("font-bold", color === 'orange' ? 'text-[#ffb4ab]' : 'text-[#00f0ff]')}>{statusText}</span>}
      </div>
      <div className="flex gap-1 h-3 w-full bg-gray-800/50 p-[2px] border border-gray-700/30">
        {Array.from({ length: segments }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2 }}
            animate={{ 
              opacity: i < activeSegments ? 1 : 0.1,
              backgroundColor: i < activeSegments ? (color === 'cyan' ? '#00f0ff' : color === 'green' ? '#79ff5b' : '#ffb4ab') : 'transparent'
            }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "h-full flex-1",
              i < activeSegments && "shadow-[0_0_8px_rgba(0,240,255,0.4)]"
            )}
          />
        ))}
      </div>
    </div>
  );
}
