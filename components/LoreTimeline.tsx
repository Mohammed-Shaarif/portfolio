'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { LORE } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { HudContainer } from './HudElements';

export function LoreTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div className="py-8 max-w-6xl mx-auto" ref={containerRef}>
      <div className="mb-12">
        <h1 className="font-display text-4xl font-black text-white tracking-tighter uppercase text-glow-cyan">
          Subject Timeline
        </h1>
        <div className="flex items-center gap-3 text-[#00f0ff99] font-mono text-xs mt-2">
           <div className="w-2 h-2 rounded-full bg-[#79ff5b] shadow-[0_0_8px_rgba(121,255,91,0.8)] animate-pulse" />
           <span>DECODING LORE... STATUS: ACTIVE</span>
        </div>
      </div>

      <div className="relative pt-12 pb-32">
        {/* Main Vertical Track */}
        <div className="absolute left-8 md:left-[60%] top-0 bottom-0 w-[2px] bg-[#00f0ff33]" />
        
        {/* Branching SVG (Conceptual for the UI feel) */}
        <svg className="absolute top-0 bottom-0 left-[60%] w-[40%] stroke-[#79ff5b33] fill-none z-0 hidden md:block pointer-events-none" viewBox="0 0 100 1000">
           <path d="M 0 100 C 60 100, 80 150, 80 220 L 80 280 C 80 350, 60 400, 0 400" strokeDasharray="4 4" strokeWidth="2" />
        </svg>

        <div className="space-y-32">
          {LORE.map((node, index) => (
            <div 
              key={node.id}
              className={cn(
                "relative flex flex-col md:flex-row w-full group",
                index % 2 === 1 ? "md:flex-row" : "md:flex-row"
              )}
            >
              {/* Card Container */}
              <div className={cn(
                "w-full flex",
                node.type === 'branch' ? "md:w-[40%] md:ml-[60%] md:pl-16" : "md:w-[60%] md:pr-16 md:justify-end"
              )}>
                <motion.div
                  initial={{ opacity: 0, x: node.type === 'branch' ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <HudContainer 
                    title={node.title} 
                    subtitle={`INIT // ${node.date}`}
                    className={cn(
                      "w-full max-w-xl ml-12 md:ml-0 transition-all duration-500",
                      node.type === 'branch' ? "border-[#79ff5b4d]" : "border-[#00f0ff4d]"
                    )}
                    corner={node.type === 'branch' ? 'br' : 'tl'}
                  >
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {node.description}
                    </p>
                    <div className="flex gap-2">
                      {node.tags.map(tag => (
                        <span key={tag} className="font-mono text-[10px] px-2 py-1 bg-[#00f0ff1a] text-[#00f0ff] border border-[#00f0ff33] rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </HudContainer>
                </motion.div>
              </div>

              {/* Node Dot */}
              <div className={cn(
                "absolute left-8 md:left-[60%] top-8 w-4 h-4 rounded-full border-2 bg-black z-20 -translate-x-1/2 transition-all duration-500",
                node.type === 'branch' 
                  ? "border-[#79ff5b] shadow-[0_0_15px_rgba(121,255,91,0.6)] group-hover:bg-[#79ff5b]" 
                  : "border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.6)] group-hover:bg-[#00f0ff]"
              )}>
                <div className="absolute inset-x-full top-1/2 w-16 h-[1px] bg-[#00f0ff33] hidden md:block" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
