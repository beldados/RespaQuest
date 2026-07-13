import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Baby, ShieldAlert, Wind, Sparkles, Layers, 
  HeartPulse, Flame, Combine, Moon, Headphones, Heart,
  Search, BookOpen, AlertCircle, Info, CheckCircle2, RefreshCw,
  Plus, Minus, Maximize2
} from 'lucide-react';
import { CATEGORIES, DISEASES } from '../data';
import { Disease, Category } from '../types';

// Map icon name string to Lucide component
export const IconMap: Record<string, React.ComponentType<any>> = {
  Activity, Baby, ShieldAlert, Wind, Sparkles, Layers,
  HeartPulse, Flame, Combine, Moon, Headphones, Heart
};

interface GraphExplorerProps {
  onDiagnoseDisease?: (diseaseId: string) => void;
  gameMode?: boolean;
  targetDiseaseId?: string;
  onSelectNodeInGame?: (type: 'category' | 'disease', id: string) => void;
  correctPath?: string[];
}

export default function GraphExplorer({ 
  onDiagnoseDisease, 
  gameMode = false, 
  targetDiseaseId,
  onSelectNodeInGame,
  correctPath = []
}: GraphExplorerProps) {
  // Navigation & Zoom States
  const [zoom, setZoom] = useState<number>(0.9);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Node Selection States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active Detail Tab for the sidebar
  const [activeTab, setActiveTab] = useState<'pathology' | 'symptoms' | 'diagnostics' | 'treatment'>('pathology');

  // Center of the canvas
  const centerX = 450;
  const centerY = 350;

  // Search filter
  const filteredDiseases = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return DISEASES.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.symptoms.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      d.highYieldFact.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Categories with calculated coordinates in a circle
  const categoryNodes = useMemo(() => {
    return CATEGORIES.map((cat, index) => {
      const angle = (index * 2 * Math.PI) / CATEGORIES.length - Math.PI / 2;
      const radius = 220;
      return {
        ...cat,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
        angle
      };
    });
  }, []);

  // Diseases for currently selected category, arranged in an outer arc
  const diseaseNodes = useMemo(() => {
    if (!selectedCategory) return [];
    const catNode = categoryNodes.find(n => n.id === selectedCategory);
    if (!catNode) return [];

    const categoryDiseases = DISEASES.filter(d => d.category === selectedCategory);
    const count = categoryDiseases.length;
    
    return categoryDiseases.map((dis, index) => {
      // Angle centered around the category's radial angle, fanning outwards
      const baseAngle = catNode.angle;
      const fanSpread = Math.PI / 3; // 60 degrees total spread
      const startAngle = count > 1 ? baseAngle - fanSpread / 2 : baseAngle;
      const angleStep = count > 1 ? fanSpread / (count - 1) : 0;
      const currentAngle = startAngle + index * angleStep;
      
      const radiusFromCategory = 110; // distance from parent category node
      return {
        ...dis,
        x: catNode.x + radiusFromCategory * Math.cos(currentAngle),
        y: catNode.y + radiusFromCategory * Math.sin(currentAngle)
      };
    });
  }, [selectedCategory, categoryNodes]);

  // Handle Canvas Dragging (Pan)
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).closest('.node-element')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetViewport = () => {
    setPan({ x: 0, y: 0 });
    setZoom(0.9);
    setSelectedCategory(null);
    setSelectedDisease(null);
  };

  // Select a category
  const handleCategoryClick = (catId: string) => {
    if (gameMode && onSelectNodeInGame) {
      onSelectNodeInGame('category', catId);
    }
    
    if (selectedCategory === catId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(catId);
      // Center viewport on the selected category node with zoom
      const node = categoryNodes.find(n => n.id === catId);
      if (node) {
        setPan({
          x: centerX - node.x * 1.1,
          y: centerY - node.y * 1.1
        });
        setZoom(1.1);
      }
    }
    setSelectedDisease(null);
  };

  // Select a disease
  const handleDiseaseClick = (disease: Disease) => {
    if (gameMode && onSelectNodeInGame) {
      onSelectNodeInGame('disease', disease.id);
    }

    setSelectedDisease(disease);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-slate-950 text-slate-100 overflow-hidden select-none" id="graph-explorer-view">
      
      {/* Sidebar Controls & Info */}
      <div className="w-full lg:w-96 flex flex-col bg-slate-900/60 border-b lg:border-b-0 lg:border-r border-slate-800 backdrop-blur-md z-10 p-4">
        
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold font-sans tracking-tight">Pathology Graph</h2>
          </div>
          <p className="text-xs text-slate-400">
            {gameMode 
              ? "Navigate the connections to locate the patient's pathology."
              : "Explore clinical connections. Expand nodes to reveal clinical data."
            }
          </p>
        </div>

        {/* Game Target Prompt */}
        {gameMode && targetDiseaseId && (
          <div className="p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl mb-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 block mb-1">Active Objective</span>
            <div className="text-sm font-semibold text-slate-200">
              Find and connect: <span className="text-indigo-300 font-bold">Category</span> → <span className="text-indigo-300 font-bold">Disease</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Select the correct system category node first, then click the matching disease.
            </p>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-slate-200 transition-colors"
            placeholder="Search symptoms, diseases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-500 hover:text-slate-300"
              onClick={() => setSearchQuery('')}
            >
              Clear
            </button>
          )}
        </div>

        {/* Search Results List */}
        {searchQuery && (
          <div className="flex-1 overflow-y-auto mb-4 bg-slate-950/80 rounded-xl border border-slate-800 p-2 max-h-48 lg:max-h-none">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 px-2 py-1 mb-1">Search Results ({filteredDiseases.length})</h3>
            {filteredDiseases.length === 0 ? (
              <p className="text-xs text-slate-500 p-2 italic text-center">No diseases matched your search</p>
            ) : (
              filteredDiseases.map(dis => (
                <button
                  key={dis.id}
                  className="w-full text-left p-2 rounded-lg text-xs hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all mb-1 block"
                  onClick={() => {
                    const cat = CATEGORIES.find(c => c.id === dis.category);
                    if (cat) handleCategoryClick(cat.id);
                    handleDiseaseClick(dis);
                  }}
                >
                  <div className="font-semibold text-slate-200">{dis.name}</div>
                  <div className="text-[10px] text-indigo-400 font-mono mt-0.5">
                    {CATEGORIES.find(c => c.id === dis.category)?.name}
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {/* Legend / Category Stats */}
        {!searchQuery && (
          <div className="flex-1 overflow-y-auto pr-1 hidden lg:block">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">Anatomical & System Categories</h3>
            <div className="space-y-1.5">
              {CATEGORIES.map(cat => {
                const IconComp = IconMap[cat.iconName] || Activity;
                const isSelected = selectedCategory === cat.id;
                const count = DISEASES.filter(d => d.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                      isSelected 
                        ? 'bg-indigo-950/30 border-indigo-500 text-slate-100 shadow-md shadow-indigo-950/20' 
                        : 'bg-slate-950/30 border-slate-900/60 hover:border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`p-1.5 rounded-lg bg-${cat.color}-500/10 border border-${cat.color}-500/30 text-${cat.color}-400`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium truncate max-w-[180px]">{cat.name}</span>
                    </div>
                    <span className="text-[10px] font-mono bg-slate-900 px-2 py-0.5 rounded-full text-slate-500 border border-slate-800">{count} notes</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Viewport Control Panel */}
        <div className="mt-auto pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex gap-2">
            <button 
              className="p-1.5 bg-slate-950 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
              onClick={() => setZoom(prev => Math.min(prev + 0.1, 1.8))}
              title="Zoom In"
              id="zoom-in-btn"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button 
              className="p-1.5 bg-slate-950 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
              onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.4))}
              title="Zoom Out"
              id="zoom-out-btn"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button 
              className="p-1.5 bg-slate-950 rounded-lg border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
              onClick={resetViewport}
              title="Recenter Map"
              id="recenter-btn"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
          <span className="text-[10px] font-mono text-slate-500">Zoom: {Math.round(zoom * 100)}%</span>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div 
        className="flex-1 relative bg-slate-950 cursor-grab active:cursor-grabbing overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        id="graph-canvas-container"
      >
        {/* Background Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }} />

        {/* Quick Instructions overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 border border-slate-800/80 rounded-xl px-3 py-2 text-[11px] text-slate-400 backdrop-blur-md flex items-center gap-2 pointer-events-none z-10 shadow-lg">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          <span>Drag canvas to pan. Click a glowing node to inspect.</span>
        </div>

        {/* Interactive SVG Layer */}
        <svg 
          className="w-full h-full"
          id="interactive-svg-canvas"
        >
          {/* Inner transformation group for Panning & Zooming */}
          <g transform={`translate(${centerX + pan.x}, ${centerY + pan.y}) scale(${zoom}) translate(${-centerX}, ${-centerY})`}>
            
            {/* 1. Connections (Lines) */}
            
            {/* Center to Categories lines */}
            {categoryNodes.map(cat => {
              const isCatSelected = selectedCategory === cat.id;
              const isPathActive = gameMode && correctPath.includes(cat.id);
              
              return (
                <line
                  key={`line-center-${cat.id}`}
                  x1={centerX}
                  y1={centerY}
                  x2={cat.x}
                  y2={cat.y}
                  stroke={isCatSelected || isPathActive ? '#6366f1' : '#1e293b'}
                  strokeWidth={isCatSelected || isPathActive ? 2.5 : 1}
                  strokeDasharray={isCatSelected ? '4 2' : 'none'}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Category to Diseases lines */}
            {selectedCategory && diseaseNodes.map(dis => {
              const parentCat = categoryNodes.find(c => c.id === selectedCategory);
              if (!parentCat) return null;
              const isDisSelected = selectedDisease?.id === dis.id;
              const isPathActive = gameMode && correctPath.includes(dis.id);

              return (
                <line
                  key={`line-cat-${dis.id}`}
                  x1={parentCat.x}
                  y1={parentCat.y}
                  x2={dis.x}
                  y2={dis.y}
                  stroke={isDisSelected ? '#a855f7' : isPathActive ? '#22c55e' : '#334155'}
                  strokeWidth={isDisSelected || isPathActive ? 3 : 1.5}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* 2. Central Hub Node */}
            <g className="node-element cursor-pointer" onClick={() => setSelectedCategory(null)} id="node-center-hub">
              <circle
                cx={centerX}
                cy={centerY}
                r={26}
                fill="#1e1b4b"
                stroke="#4f46e5"
                strokeWidth={3}
                className="hover:stroke-indigo-400 transition-colors"
                style={{ filter: 'drop-shadow(0 0 8px rgba(79, 70, 229, 0.4))' }}
              />
              <path
                d="M444 345c-2.5 0-5 1-6.5 3l-12.5 12.5-3.5-3.5a1 1 0 00-1.4 0l-4.5 4.5a1 1 0 000 1.4l9 9c.5.5 1 .5 1.5 0l18-18c.5-.5.5-1.5 0-2l-18-18"
                fill="none"
              />
              <Activity className="w-5 h-5 text-indigo-400" x={centerX - 10} y={centerY - 10} />
            </g>

            {/* 3. Category Nodes */}
            {categoryNodes.map(cat => {
              const IconComp = IconMap[cat.iconName] || Activity;
              const isSelected = selectedCategory === cat.id;
              
              // Color mapping for nodes
              const colorHex: Record<string, string> = {
                emerald: '#10b981',
                indigo: '#6366f1',
                rose: '#f43f5e',
                amber: '#f59e0b',
                violet: '#8b5cf6',
                cyan: '#06b6d4',
                red: '#ef4444',
                slate: '#64748b',
                orange: '#f97316',
                sky: '#0ea5e9',
                teal: '#14b8a6',
                fuchsia: '#d946ef'
              };
              const activeColor = colorHex[cat.color] || '#4f46e5';

              return (
                <g 
                  key={cat.id}
                  className="node-element cursor-pointer group"
                  transform={`translate(${cat.x}, ${cat.y})`}
                  onClick={() => handleCategoryClick(cat.id)}
                  id={`node-cat-${cat.id}`}
                >
                  {/* Glowing background ring on hover or selection */}
                  <circle
                    r={isSelected ? 26 : 22}
                    fill="transparent"
                    stroke={activeColor}
                    strokeWidth={isSelected ? 3 : 1}
                    className="group-hover:stroke-slate-100 group-hover:scale-110 transition-all duration-300"
                    style={{
                      filter: isSelected ? `drop-shadow(0 0 10px ${activeColor})` : 'none',
                      opacity: isSelected ? 1 : 0.4
                    }}
                  />
                  {/* Main solid circle */}
                  <circle
                    r={isSelected ? 22 : 18}
                    fill="#0f172a"
                    stroke={isSelected ? activeColor : '#334155'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className="transition-all duration-300"
                  />
                  {/* Icon */}
                  <g className="text-slate-400 group-hover:text-slate-100 transition-colors">
                    <IconComp 
                      className="w-4 h-4" 
                      x={-8} 
                      y={-8} 
                      style={{ color: isSelected ? activeColor : undefined }}
                    />
                  </g>
                  {/* Category Label (rendered below node, with smooth fade) */}
                  <foreignObject
                    x={-75}
                    y={22}
                    width={150}
                    height={40}
                    className="pointer-events-none"
                  >
                    <div className="text-center">
                      <span className={`text-[10px] font-sans font-semibold line-clamp-2 px-1 transition-colors ${
                        isSelected ? 'text-slate-100 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800' : 'text-slate-400 group-hover:text-slate-200'
                      }`}>
                        {cat.name}
                      </span>
                    </div>
                  </foreignObject>
                </g>
              );
            })}

            {/* 4. Disease Nodes (Rendered dynamically when category is expanded) */}
            <AnimatePresence>
              {selectedCategory && diseaseNodes.map(dis => {
                const isSelected = selectedDisease?.id === dis.id;
                const isPathActive = gameMode && correctPath.includes(dis.id);
                
                return (
                  <g
                    key={`disease-node-${dis.id}`}
                    className="node-element cursor-pointer group"
                    transform={`translate(${dis.x}, ${dis.y})`}
                    onClick={() => handleDiseaseClick(dis)}
                    id={`node-dis-${dis.id}`}
                  >
                    {/* Ring */}
                    <circle
                      r={15}
                      fill="#0f172a"
                      stroke={isSelected ? '#a855f7' : isPathActive ? '#22c55e' : '#475569'}
                      strokeWidth={isSelected || isPathActive ? 3 : 1.5}
                      style={{
                        filter: isSelected ? 'drop-shadow(0 0 8px #a855f7)' : isPathActive ? 'drop-shadow(0 0 8px #22c55e)' : 'none'
                      }}
                      className="group-hover:stroke-slate-300 transition-colors"
                    />
                    <BookOpen 
                      className="w-3.5 h-3.5" 
                      x={-7} 
                      y={-7} 
                      style={{ color: isSelected ? '#a855f7' : isPathActive ? '#22c55e' : '#94a3b8' }}
                    />
                    {/* Label */}
                    <foreignObject
                      x={-70}
                      y={18}
                      width={140}
                      height={45}
                      className="pointer-events-none"
                    >
                      <div className="text-center">
                        <span className={`text-[9px] font-medium leading-tight line-clamp-2 px-1.5 py-0.5 rounded transition-all ${
                          isSelected 
                            ? 'text-purple-300 font-bold bg-purple-950/80 border border-purple-900' 
                            : isPathActive
                            ? 'text-emerald-300 font-bold bg-emerald-950/80 border border-emerald-900'
                            : 'text-slate-300 bg-slate-900/60 group-hover:text-slate-100 group-hover:bg-slate-900 border border-transparent'
                        }`}>
                          {dis.name}
                        </span>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </AnimatePresence>

          </g>
        </svg>
      </div>

      {/* Disease Detail Panel (Sliding Sidebar Drawer) */}
      <AnimatePresence>
        {selectedDisease && (
          <motion.div
            initial={{ opacity: 0, x: 350 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 350 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-full lg:w-[420px] bg-slate-900/90 border-t lg:border-t-0 lg:border-l border-slate-800 backdrop-blur-md z-20 flex flex-col h-full overflow-hidden absolute lg:static right-0 shadow-2xl"
            id="disease-sidebar-drawer"
          >
            {/* Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 relative">
              <button
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 p-1 bg-slate-900 rounded-lg border border-slate-800 text-xs hover:border-slate-700 transition-colors"
                onClick={() => setSelectedDisease(null)}
                id="close-sidebar-btn"
              >
                Close
              </button>
              <div className="text-[10px] text-indigo-400 uppercase font-mono tracking-widest mb-1.5">
                {CATEGORIES.find(c => c.id === selectedDisease.category)?.name}
              </div>
              <h3 className="text-lg font-bold pr-12 text-slate-100 font-sans tracking-tight leading-snug">
                {selectedDisease.name}
              </h3>
              <p className="text-xs text-slate-400 mt-2 font-medium leading-relaxed">
                {selectedDisease.description}
              </p>
            </div>

            {/* High-Yield Ribbon */}
            <div className="p-3 bg-amber-950/20 border-b border-amber-500/20 flex gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block font-bold">High-Yield Fact</span>
                <p className="text-xs text-amber-200/90 font-medium mt-0.5 leading-relaxed">
                  {selectedDisease.highYieldFact}
                </p>
              </div>
            </div>

            {/* Clinical Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-950">
              {(['pathology', 'symptoms', 'diagnostics', 'treatment'] as const).map(tab => (
                <button
                  key={tab}
                  className={`flex-1 text-center py-2.5 text-[11px] font-semibold border-b-2 uppercase tracking-wider transition-all ${
                    activeTab === tab 
                      ? 'border-indigo-500 text-slate-100 bg-indigo-950/10' 
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                  onClick={() => setActiveTab(tab)}
                  id={`tab-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeTab === 'pathology' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-indigo-400" />
                    Pathology & Causes
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {selectedDisease.pathology.map((item, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="text-indigo-400 font-semibold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === 'symptoms' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                    Signs & Symptoms
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {selectedDisease.symptoms.map((item, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="text-rose-400 font-semibold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === 'diagnostics' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                    Diagnostic Evaluation
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {selectedDisease.diagnostics.map((item, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="text-sky-400 font-semibold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {activeTab === 'treatment' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Clinical Management
                    </h4>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {selectedDisease.treatment.map((item, idx) => (
                        <li key={idx} className="flex gap-2 leading-relaxed">
                          <span className="text-emerald-400 font-semibold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Diagnosis action button in Game Mode */}
                  {gameMode && onDiagnoseDisease && (
                    <button
                      onClick={() => onDiagnoseDisease(selectedDisease.id)}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 font-bold text-xs rounded-xl shadow-lg hover:shadow-emerald-900/20 text-slate-100 flex items-center justify-center gap-2 border border-emerald-500 hover:border-emerald-400 transition-all uppercase tracking-wider mt-4"
                      id="game-diagnose-btn"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Diagnose Patient with this Pathology
                    </button>
                  )}
                </motion.div>
              )}
            </div>

            {/* Footer with quick game shortcut */}
            {!gameMode && onDiagnoseDisease && (
              <div className="p-3 bg-slate-950 border-t border-slate-800 text-center">
                <button
                  onClick={() => onDiagnoseDisease(selectedDisease.id)}
                  className="w-full py-2 bg-indigo-600/80 hover:bg-indigo-600 border border-indigo-500 hover:border-indigo-400 text-xs font-semibold rounded-xl text-slate-200 hover:text-slate-100 transition-colors uppercase tracking-wider"
                  id="diagnose-shortcut-btn"
                >
                  Test Connection in Node Game
                </button>
              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
