'use client';

import { motion } from 'framer-motion';
import { HudContainer, StatusBar } from './HudElements';
import { useEffect, useState } from 'react';

export function HeroHUD() {
  const [objective, setObjective] = useState('');
  const fullObjective = 'ARCHITECTING NEXT-GEN INTERFACES // STATUS: AVAILABLE FOR DEPLOYMENT';
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setObjective(fullObjective.slice(0, i));
      i++;
      if (i > fullObjective.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-8 py-8">
      {/* Title */}
      <div className="col-span-12 mb-8 border-b-2 border-[#00f0ff1a] pb-2">
        <h1 className="font-display text-4xl font-black text-white tracking-tighter uppercase text-glow-cyan">
          System Core
        </h1>
        <p className="font-mono text-xs text-[#00f0ff99] uppercase">Initialization Sequence Complete // Status: Active</p>
      </div>

      {/* Profile Card */}
      <div className="col-span-12 lg:col-span-4">
        <HudContainer title="Operator_01" subtitle="ID // Profiler" corner="tl">
          <div className="relative aspect-[4/5] bg-black border border-[#00f0ff4d] overflow-hidden mb-6 group">
            <img 
              src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2670&auto=format&fit=crop" 
              alt="Operator Profile" 
              className="w-full h-full object-cover grayscale contrast-150 brightness-50 group-hover:brightness-75 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
            
            {/* Reticles */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#00f0ff]" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#00f0ff]" />
            
            <div className="absolute bottom-6 left-6">
              <div className="font-display text-2xl font-black text-[#00f0ff] uppercase italic">Architect</div>
              <div className="font-mono text-[10px] text-[#00f0ffcc] uppercase">Frontend Operator // LVL 99</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between font-mono text-[10px] text-[#00f0ff66] uppercase">
              <span>SYNC_STABILITY</span>
              <span>100%</span>
            </div>
            <div className="h-1 w-full bg-gray-800">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: '100%' }}
                 className="h-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]" 
               />
            </div>
          </div>
        </HudContainer>
      </div>

      {/* Main Stats Area */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
        {/* Objective Banner */}
        <div className="bg-gray-900/80 border-l-4 border-[#00f0ff] p-8 relative overflow-hidden">
          <div className="absolute top-2 right-4 font-mono text-[10px] text-[#00f0ff33]">ROOT_DIR_01</div>
          <div className="font-mono text-xl text-white uppercase leading-tight">
            <span className="text-[#00f0ff] mr-4">&gt;</span>
            {objective}
            <motion.span 
              animate={{ opacity: [0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="inline-block w-3 h-6 bg-[#00f0ff] ml-2"
            />
          </div>
        </div>

        {/* Vital Metrics */}
        <HudContainer title="Vital Metrics" subtitle="Telemetry // Realtime" corner="br">
           <div className="space-y-8 py-4">
             <StatusBar 
                label="Sanity Level" 
                value={0.7} 
                color="orange" 
                statusText="Warning: Depleting" 
             />
             <StatusBar 
                label="Caffeine in System" 
                value={0.9} 
                color="green" 
                statusText="Optimal" 
             />
             <StatusBar 
                label="Uptime Matrix" 
                value={0.998} 
                color="cyan" 
                statusText="Nominal" 
             />
           </div>

           <div className="mt-8 pt-6 border-t border-[#00f0ff1a] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#00f0ff33] flex items-center justify-center relative shadow-[0_0_15px_rgba(0,219,233,0.1)]">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 border-t-2 border-[#00f0ff] rounded-full"
                />
                <div className="w-2 h-2 bg-[#00f0ff] rounded-full" />
              </div>
              <div className="flex-1 h-[1px] bg-[#00f0ff33] relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border border-[#00f0ff80] bg-gray-900 rotate-45" />
              </div>
              <span className="font-mono text-[8px] text-[#00f0ff66] uppercase tracking-[0.3em]">Sector_Grid_Active</span>
           </div>
        </HudContainer>
      </div>
    </div>
  );
}
