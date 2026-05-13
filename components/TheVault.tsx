'use client';

import { useState } from 'react';
import { HudContainer } from './HudElements';
import { Search, FolderOpen, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

const ASSETS = [
  {
    id: 'a1',
    category: 'HUD HOOKS',
    items: [
      { id: 'h1', name: 'useGlitchEffect.ts', code: "const useGlitch = () => {\n  const [isGlitching, setGlitch] = useState(false);\n  return { isGlitching };\n};" },
      { id: 'h2', name: 'TerminalWindow.tsx', code: "export const Terminal = ({ children }) => (\n  <div className=\"border border-cyan-500 p-4 font-mono\">\n    {children}\n  </div>\n);" }
    ]
  },
  {
    id: 'a2',
    category: 'NEON UI KIT',
    items: [
      { id: 'u1', name: 'CyberButton.tsx', code: "<button className=\"hud-button\">INITIATE</button>" }
    ]
  }
];

export function TheVault() {
  const [selectedAsset, setSelectedAsset] = useState(ASSETS[0].items[1]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedAsset.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-8 h-[calc(100vh-160px)] flex flex-col">
       <div className="mb-8">
        <h1 className="font-display text-4xl font-black text-white tracking-tighter uppercase text-glow-cyan">
          The Vault
        </h1>
        <div className="flex items-center gap-3 text-[#00f0ff99] font-mono text-xs mt-2">
           <div className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_rgba(255,180,171,0.6)] animate-pulse" />
           <span>ACCESSING ARCHIVES // CAPACITY: 42/100</span>
        </div>
      </div>

      <div className="flex-1 flex gap-8 min-h-0">
        {/* Left Pane: Inventory */}
        <aside className="w-1/3 bg-black/40 border border-[#00f0ff33] rounded-lg flex flex-col overflow-hidden">
          <div className="h-10 bg-[#00f0ff1a] border-b border-[#00f0ff33] flex items-center px-4 justify-between font-mono text-[10px] text-[#00f0ff99] uppercase">
             <span>SEC_04 // VAULT_INDEX</span>
             <span>INV_01</span>
          </div>

          <div className="p-4 border-b border-[#00f0ff1a]">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff66]" />
              <input 
                className="w-full bg-transparent border-0 border-b border-[#00f0ff33] focus:border-[#00f0ff] focus:ring-0 text-xs font-mono text-[#00f0ff] pl-10 py-2 placeholder:text-[#00f0ff33] uppercase"
                placeholder="SCAN FOR ASSETS..."
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {ASSETS.map((cat) => (
              <div key={cat.id}>
                <div className="flex items-center gap-2 mb-3 text-[#00f0ff]">
                  <FolderOpen size={14} />
                  <span className="font-display text-[11px] font-bold tracking-widest">{cat.category}</span>
                  <div className="flex-1 h-px bg-[#00f0ff1a]" />
                </div>
                <ul className="space-y-1 border-l border-[#00f0ff1a] ml-2 pl-4">
                  {cat.items.map(item => (
                    <li 
                      key={item.id}
                      onClick={() => setSelectedAsset(item)}
                      className={cn(
                        "font-mono text-[11px] py-1.5 cursor-pointer flex items-center gap-2 transition-colors",
                        selectedAsset.id === item.id 
                          ? "text-[#00f0ff] font-bold" 
                          : "text-[#00f0ff66] hover:text-[#00f0ff]"
                      )}
                    >
                      <div className={cn("w-1 h-1 rounded-full", selectedAsset.id === item.id ? "bg-[#00f0ff] shadow-[0_0_4px_cyan]" : "bg-[#00f0ff66]")} />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Pane: Forge */}
        <div className="flex-1 flex flex-col gap-8 min-h-0">
          {/* Preview Viewport */}
          <div className="h-2/5 bg-black/40 border border-[#00f0ff33] rounded-lg relative overflow-hidden flex flex-col">
             <div className="h-8 bg-[#00f0ff0d] border-b border-[#00f0ff1a] flex items-center px-4 justify-between font-mono text-[10px] text-[#00f0ff66] uppercase">
                <span>SEC_04 // LIVE_RENDER</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff33]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
                </div>
             </div>
             
             <div className="flex-1 flex items-center justify-center relative p-8">
                {/* Background Decor */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #00dbe9 1px, transparent 0)', backgroundSize: '12px 12px' }} />
                
                <HudContainer title="Terminal Output" subtitle={`${selectedAsset.name}`} className="w-full max-w-sm">
                  <div className="font-mono text-xs space-y-2 opacity-80">
                    <p className="text-[#79ff5b]">&gt; INITIALIZING MODULE_01...</p>
                    <p className="text-[#00f0ff]">&gt; LOOTING ASSET COMPONENT...</p>
                    <p className="text-[#00f0ff]">&gt; ESTABLISHING NEURAL LINK <span className="animate-pulse">_</span></p>
                  </div>
                </HudContainer>
             </div>
          </div>

          {/* Code Viewer */}
          <div className="flex-1 bg-black border border-[#00f0ff33] rounded-lg flex flex-col overflow-hidden">
            <div className="h-10 bg-gray-800 border-b border-[#00f0ff1a] flex items-center px-4 justify-between">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] text-[#00f0ff99] uppercase">{selectedAsset.name}</span>
                <span className="bg-[#00f0ff1a] text-[9px] text-[#00f0ff] px-2 py-0.5 rounded font-mono uppercase">READ_ONLY</span>
              </div>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 bg-[#00f0ff] text-black font-display font-black text-[10px] px-4 py-1.5 hover:bg-[#00f0ffcc] transition-all"
              >
                <Copy size={12} />
                {copied ? 'EQUIPPED' : 'LOOT COMPONENT'}
              </button>
            </div>
            <div className="flex-1 p-6 font-mono text-xs text-[#00f0ffcc] bg-black overflow-auto">
              <pre><code>{selectedAsset.code}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
