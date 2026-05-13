'use client';

import { motion } from 'framer-motion';
import { HudContainer, StatusBar } from './HudElements';
import { SKILL_TREE } from '@/lib/constants';
import { SkillNode } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Zap, Cpu, Terminal } from 'lucide-react';
import { useState, useMemo } from 'react';

/* ── Layout constants ── */
const NODE_RADIUS = 28;
const LEVEL_GAP = 110;
const MIN_LEAF_GAP = 88;
const PAD = 60;

/* ── Flat node with computed position ── */
interface FlatNode {
  node: SkillNode;
  x: number;
  y: number;
  parentId?: string;
}

/* ── Recursive tree layout (root at top, branches down) ── */
function subtreeWidth(n: SkillNode): number {
  if (!n.children?.length) return MIN_LEAF_GAP;
  return n.children.reduce((s, c) => s + subtreeWidth(c), 0) + (n.children.length - 1) * 8;
}

function layoutTree(node: SkillNode, depth = 0, left = 0, parentId?: string): FlatNode[] {
  const w = subtreeWidth(node);
  const x = left + w / 2;
  const y = depth * LEVEL_GAP + PAD;
  const self: FlatNode = { node, x, y, parentId };

  if (!node.children?.length) return [self];

  const result: FlatNode[] = [self];
  let cursor = left;
  for (const child of node.children) {
    const cw = subtreeWidth(child);
    result.push(...layoutTree(child, depth + 1, cursor, node.id));
    cursor += cw + 8;
  }
  return result;
}

/* ── Circuit‑board style SVG path (right‑angle traces) ── */
function circuitPath(px: number, py: number, cx: number, cy: number): string {
  const midY = py + (cy - py) * 0.45;
  return `M ${px} ${py + NODE_RADIUS} L ${px} ${midY} L ${cx} ${midY} L ${cx} ${cy - NODE_RADIUS}`;
}

/* ── Main component ── */
export function SkillTree() {
  const [selectedId, setSelectedId] = useState<string>('root');

  const flatNodes = useMemo(() => layoutTree(SKILL_TREE), []);

  // Find bounds for viewBox
  const xs = flatNodes.map(n => n.x);
  const ys = flatNodes.map(n => n.y);
  const minX = Math.min(...xs) - PAD;
  const maxX = Math.max(...xs) + PAD;
  const maxY = Math.max(...ys) + PAD + 20;
  const svgW = maxX - minX;
  const svgH = maxY;

  const selected = flatNodes.find(n => n.node.id === selectedId)?.node ?? SKILL_TREE;

  // Build parent→child edges
  const edges = flatNodes.filter(n => n.parentId).map(child => {
    const parent = flatNodes.find(p => p.node.id === child.parentId)!;
    return { parent, child };
  });

  return (
    <div className="py-8 max-w-7xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      <div className="mb-6">
        <h1 className="font-display text-4xl font-black text-white tracking-tighter uppercase text-glow-cyan">
          Technical Arsenal
        </h1>
        <div className="flex items-center gap-3 text-[#00f0ff99] font-mono text-xs mt-2">
          <div className="w-2 h-2 rounded-full bg-[#79ff5b] shadow-[0_0_8px_green] animate-pulse" />
          <span>SYS_NODE // SKILL_TREE_V3.0 // CIRCUIT_MAP DEPLOYED</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
        {/* ── Tree Canvas ── */}
        <section className="flex-1 bg-black/40 border border-[#00f0ff1a] rounded-lg relative overflow-auto">
          {/* Dot‑grid background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(circle, #00f0ff 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />

          <svg
            viewBox={`${minX} 0 ${svgW} ${svgH}`}
            className="w-full h-full min-h-[500px]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Glow filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Brighter glow for selected */}
              <filter id="glowStrong">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* ── Edges (circuit traces) ── */}
            {edges.map(({ parent, child }, i) => {
              const isOnSelectedPath =
                child.node.id === selectedId || parent.node.id === selectedId;
              return (
                <g key={`edge-${i}`}>
                  {/* Glow layer */}
                  <motion.path
                    d={circuitPath(parent.x, parent.y, child.x, child.y)}
                    fill="none"
                    stroke={isOnSelectedPath ? '#00f0ff' : '#00f0ff'}
                    strokeWidth={isOnSelectedPath ? 2.5 : 1.5}
                    strokeOpacity={isOnSelectedPath ? 0.7 : 0.2}
                    filter={isOnSelectedPath ? 'url(#glow)' : undefined}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                  {/* Animated dash overlay */}
                  <path
                    d={circuitPath(parent.x, parent.y, child.x, child.y)}
                    fill="none"
                    stroke="#00f0ff"
                    strokeWidth="1"
                    strokeOpacity={isOnSelectedPath ? 0.5 : 0.08}
                    strokeDasharray="4 8"
                    className="animate-[dash_8s_linear_infinite]"
                  />
                  {/* Junction dot at bend point */}
                  <circle
                    cx={parent.x}
                    cy={parent.y + (child.y - parent.y) * 0.45}
                    r={2}
                    fill={isOnSelectedPath ? '#00f0ff' : '#00f0ff'}
                    fillOpacity={isOnSelectedPath ? 0.8 : 0.25}
                  />
                </g>
              );
            })}

            {/* ── Nodes ── */}
            {flatNodes.map((fn, i) => {
              const isMax = fn.node.level === fn.node.maxLevel;
              const isSel = fn.node.id === selectedId;
              const fillPct = fn.node.level / fn.node.maxLevel;
              const color = isMax ? '#79ff5b' : '#00f0ff';

              return (
                <g
                  key={fn.node.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedId(fn.node.id)}
                >
                  {/* Hex background */}
                  <motion.polygon
                    points={hexPoints(fn.x, fn.y, NODE_RADIUS + 4)}
                    fill="transparent"
                    stroke={isSel ? color : '#00f0ff'}
                    strokeWidth={isSel ? 2 : 1}
                    strokeOpacity={isSel ? 1 : 0.3}
                    filter={isSel ? 'url(#glowStrong)' : undefined}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 200 }}
                  />
                  {/* Inner hex */}
                  <polygon
                    points={hexPoints(fn.x, fn.y, NODE_RADIUS)}
                    fill={isSel ? `${color}22` : '#0a0a0a'}
                    stroke={color}
                    strokeWidth={isSel ? 1.5 : 0.5}
                    strokeOpacity={isSel ? 1 : 0.5}
                  />

                  {/* Progress arc (shows level/maxLevel) */}
                  <circle
                    cx={fn.x}
                    cy={fn.y}
                    r={NODE_RADIUS - 6}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeOpacity={0.15}
                  />
                  <circle
                    cx={fn.x}
                    cy={fn.y}
                    r={NODE_RADIUS - 6}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray={`${fillPct * 2 * Math.PI * (NODE_RADIUS - 6)} ${2 * Math.PI * (NODE_RADIUS - 6)}`}
                    strokeLinecap="round"
                    transform={`rotate(-90, ${fn.x}, ${fn.y})`}
                    filter="url(#glow)"
                  />

                  {/* Center icon */}
                  <text
                    x={fn.x}
                    y={fn.y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="14"
                    fill={color}
                    className="font-mono select-none pointer-events-none"
                  >
                    {isMax ? '⚡' : '◆'}
                  </text>

                  {/* MAX badge */}
                  {isMax && (
                    <g>
                      <rect
                        x={fn.x + NODE_RADIUS - 8}
                        y={fn.y - NODE_RADIUS - 2}
                        width={24}
                        height={12}
                        rx={2}
                        fill="#79ff5b"
                      />
                      <text
                        x={fn.x + NODE_RADIUS + 4}
                        y={fn.y - NODE_RADIUS + 6}
                        textAnchor="middle"
                        fontSize="7"
                        fontWeight="bold"
                        fill="black"
                        className="font-mono select-none pointer-events-none"
                      >
                        MAX
                      </text>
                    </g>
                  )}

                  {/* Label */}
                  <text
                    x={fn.x}
                    y={fn.y + NODE_RADIUS + 16}
                    textAnchor="middle"
                    fontSize="9"
                    fill={isSel ? color : '#00f0ff'}
                    fillOpacity={isSel ? 1 : 0.6}
                    letterSpacing="0.5"
                    className="font-mono uppercase select-none pointer-events-none"
                  >
                    {fn.node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>

        {/* ── Detail Panel ── */}
        <aside className="w-full md:w-80 flex flex-col gap-6 shrink-0">
          <HudContainer title="Active Node" subtitle="Analysis // Hex_0x1" corner="tr">
            <div className="space-y-4 py-2">
              <div className="font-display text-2xl font-black text-[#00f0ff] uppercase">
                {selected.label}
              </div>

              {selected.description && (
                <div className="font-mono text-xs text-gray-400 leading-relaxed">
                  {selected.description}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="bg-gray-700/50 p-3 border border-[#00f0ff1a] rounded">
                  <div className="font-mono text-[8px] text-[#00f0ff66]">COMMITS</div>
                  <div className="font-display text-lg font-bold">{selected.commits ?? '—'}</div>
                </div>
                <div className="bg-gray-700/50 p-3 border border-[#00f0ff1a] rounded">
                  <div className="font-mono text-[8px] text-[#00f0ff66]">LEVEL</div>
                  <div className={cn(
                    "font-display text-lg font-bold",
                    selected.level === selected.maxLevel ? "text-[#79ff5b]" : "text-white"
                  )}>
                    {selected.level}/{selected.maxLevel}
                  </div>
                </div>
              </div>

              <StatusBar
                label="Mastery"
                value={selected.level / selected.maxLevel}
                color={selected.level === selected.maxLevel ? 'green' : 'cyan'}
                statusText={selected.level === selected.maxLevel ? 'MAXED' : `${Math.round((selected.level / selected.maxLevel) * 100)}%`}
              />

              {selected.children && selected.children.length > 0 && (
                <div className="pt-3 border-t border-[#00f0ff1a]">
                  <div className="font-mono text-[9px] text-[#00f0ff66] uppercase mb-2 flex items-center gap-1">
                    <Terminal size={10} /> Sub-Routines
                  </div>
                  <div className="space-y-1">
                    {selected.children.map(c => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedId(c.id)}
                        className="w-full flex items-center justify-between py-1.5 px-2 rounded text-left font-mono text-[10px] text-[#00f0ffaa] hover:bg-[#00f0ff11] hover:text-[#00f0ff] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            c.level === c.maxLevel ? "bg-[#79ff5b]" : "bg-[#00f0ff66]"
                          )} />
                          {c.label}
                        </span>
                        <span className="text-[8px] opacity-60">LVL {c.level}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </HudContainer>

          <button
            onClick={() => setSelectedId('root')}
            className="w-full py-4 bg-[#00f0ff] text-black font-display font-black text-xs tracking-widest hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all"
          >
            RESET TO ROOT
          </button>
        </aside>
      </div>
    </div>
  );
}

/* ── Hexagon points helper ── */
function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 })
    .map((_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    })
    .join(' ');
}
