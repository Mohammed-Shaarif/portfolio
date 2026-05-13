'use client';

import { motion } from 'framer-motion';
import { PROJECTS } from '@/lib/constants';
import { ProjectNode } from '@/lib/types';
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Hexagon, Terminal, Lock, Zap } from 'lucide-react';

export function ConstellationMap() {
  const [selectedNode, setSelectedNode] = useState<ProjectNode | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="py-8 h-[calc(100vh-160px)] flex flex-col">
       <div className="mb-8">
        <h1 className="font-display text-4xl font-black text-white tracking-tighter uppercase text-glow-cyan">
          Project Constellation
        </h1>
        <div className="flex items-center gap-3 text-[#00f0ff99] font-mono text-xs mt-2">
           <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
           <span>SCANNING SECTOR // COORDINATES: 7G-X2</span>
        </div>
      </div>

      <div className="flex-1 relative bg-black border border-[#00f0ff1a] rounded overflow-hidden cursor-crosshair group" ref={viewportRef}>
        {/* Coordinate Overlay */}
        <div className="absolute top-4 left-4 z-20 font-mono text-[10px] text-[#00f0ff66] pointer-events-none">
          <div>X: -142.04</div>
          <div>Y: 88.19</div>
          <div className="mt-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#79ff5b] animate-ping" />
            <span className="text-[#79ff5b] opacity-80">SECTOR_GRID_ACTIVE</span>
          </div>
        </div>

        {/* Drag Container */}
        <motion.div
          drag
          dragConstraints={viewportRef}
          className="w-[2000px] h-[2000px] relative"
        >
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full stroke-[#00f0ff1a] fill-none pointer-events-none">
             <path d="M 260 160 L 560 110 L 760 360 L 410 560 L 260 160" strokeWidth="1" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" />
             <path d="M 560 110 L 160 460" strokeWidth="1" strokeDasharray="5,5" />
          </svg>

          {/* Project Nodes */}
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              style={{ left: project.x, top: project.y }}
              className="absolute z-10"
              whileHover={{ scale: 1.1 }}
              onClick={() => setSelectedNode(project)}
            >
              <div 
                className={cn(
                  "w-20 h-20 relative flex items-center justify-center cursor-pointer transition-all duration-300",
                  project.status === 'encrypted' && "opacity-40 grayscale"
                )}
              >
                {/* Hexagon Clip Path */}
                <div 
                  className={cn(
                    "absolute inset-0 bg-[#00f0ff33] p-[2px]",
                    selectedNode?.id === project.id ? "bg-[#79ff5b66] shadow-[0_0_20px_rgba(121,255,91,0.4)]" : ""
                  )}
                  style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                >
                  <div 
                    className="w-full h-full bg-gray-800 flex items-center justify-center p-2"
                    style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                  >
                    {project.status === 'encrypted' ? <Lock size={20} className="text-[#00f0ff66]" /> : <Hexagon size={24} className="text-[#00f0ff]" />}
                  </div>
                </div>
                
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] text-[#00f0ff99] uppercase tracking-widest font-bold">
                  {project.title}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Sidebar (Quest Log) */}
        <aside className={cn(
          "absolute top-0 right-0 bottom-0 w-80 bg-black/90 backdrop-blur-2xl border-l border-[#00f0ff33] transition-transform duration-500 z-30 flex flex-col",
          !selectedNode ? "translate-x-full" : "translate-x-0"
        )}>
          <div className="p-4 border-b border-[#00f0ff4d] flex justify-between items-center bg-[#00f0ff0d]">
             <span className="font-mono text-[10px] tracking-widest text-[#00f0ff] uppercase">Quest_Log // Analysis</span>
             <button onClick={() => setSelectedNode(null)} className="text-[#00f0ff99] hover:text-[#00f0ff]"><Zap size={14} /></button>
          </div>
          
          {selectedNode && (
            <div className="p-6 space-y-6 overflow-y-auto">
              <div>
                <span className="font-mono text-[10px] text-[#79ff5b] uppercase border-l-2 border-[#79ff5b] pl-2 mb-2 block">SEC_04 // DATA_FEED</span>
                <h2 className="font-display text-3xl font-black text-white uppercase">{selectedNode.title}</h2>
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedNode.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-[#00f0ff1a] border border-[#00f0ff4d] text-[9px] font-mono text-[#00f0ff] rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] text-[#00f0ff] border-b border-[#00f0ff1a] pb-1 mb-2 uppercase flex items-center gap-2">
                  <Terminal size={12} /> Mission_Brief
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              <div className="pt-4">
                <button className="w-full py-4 bg-[#79ff5b1a] border border-[#79ff5b] text-[#79ff5b] font-display text-[10px] font-bold tracking-[0.2em] hover:bg-[#79ff5b] hover:text-black transition-all flex items-center justify-center gap-2">
                  <Terminal size={14} />
                  INITIALIZE SEQUENCE
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
