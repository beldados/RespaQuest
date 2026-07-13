import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GitCommit, Activity, RefreshCw, CheckCircle2, AlertCircle, 
  HelpCircle, Sparkles, Award, ArrowRight, CornerDownRight,
  TrendingUp, Play
} from 'lucide-react';
import { DISEASES, CATEGORIES } from '../data';
import { Disease, Node, Link } from '../types';

interface NodeConnectorProps {
  onBackToDashboard: () => void;
}

export default function NodeConnector({ onBackToDashboard }: NodeConnectorProps) {
  // Level State
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('asthma');
  const [isLevelActive, setIsLevelActive] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  // Connection Game State
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const [mismatchAlert, setMismatchAlert] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Get active disease
  const activeDisease = useMemo(() => {
    return DISEASES.find(d => d.id === selectedDiseaseId) || DISEASES[0];
  }, [selectedDiseaseId]);

  // Generate game nodes and connections
  const startConnectionGame = () => {
    setMismatchAlert(null);
    setIsCompleted(false);
    setLinks([]);

    const disease = activeDisease;

    // 1. Core items that are CORRECT
    const correctItems: { label: string; type: Node['type'] }[] = [
      { label: disease.pathology[0] || 'Pathology core', type: 'cause' },
      { label: disease.symptoms[0] || 'Symptom core', type: 'symptom' },
      { label: disease.symptoms[1] || 'Symptom alternate', type: 'symptom' },
      { label: disease.diagnostics[0] || 'Diagnostic test', type: 'diagnostic' },
      { label: disease.treatment[0] || 'Clinical treatment', type: 'treatment' }
    ];

    // 2. Distractor items from OTHER diseases
    const otherDiseases = DISEASES.filter(d => d.id !== disease.id);
    const distractors: { label: string; type: Node['type']; originalDiseaseName: string }[] = [];
    
    // Pick 4 unique distractors
    const types: Node['type'][] = ['symptom', 'cause', 'diagnostic', 'treatment'];
    for (let i = 0; i < 4; i++) {
      const randomDis = otherDiseases[Math.floor(Math.random() * otherDiseases.length)];
      if (randomDis) {
        let label = '';
        const type = types[i % types.length];
        
        if (type === 'symptom') label = randomDis.symptoms[0];
        else if (type === 'cause') label = randomDis.pathology[0];
        else if (type === 'diagnostic') label = randomDis.diagnostics[0];
        else if (type === 'treatment') label = randomDis.treatment[0];

        distractors.push({
          label,
          type,
          originalDiseaseName: randomDis.name
        });
      }
    }

    // 3. Assemble full nodes list
    // Central Node is the Disease itself (at coordinates 400, 300)
    const centralNode: Node = {
      id: 'center_disease',
      label: disease.name,
      type: 'disease',
      x: 400,
      y: 300,
      isLocked: true
    };

    const surroundingNodes: Node[] = [];
    const allItems = [
      ...correctItems.map(item => ({ ...item, isCorrect: true, origin: '' })),
      ...distractors.map(item => ({ ...item, isCorrect: false, origin: item.originalDiseaseName }))
    ];

    // Shuffle items
    const shuffledItems = allItems.sort(() => Math.random() - 0.5);

    // Position surrounding nodes in a circle around center
    shuffledItems.forEach((item, index) => {
      const angle = (index * 2 * Math.PI) / shuffledItems.length;
      const radius = 200; // Radius of orbit
      surroundingNodes.push({
        id: `node_${index}`,
        label: item.label,
        type: item.type,
        x: 400 + radius * Math.cos(angle),
        y: 300 + radius * Math.sin(angle),
        color: item.isCorrect ? 'correct' : 'distractor',
        isLocked: false,
        diseaseId: item.isCorrect ? disease.id : item.origin // store origin for feedback
      });
    });

    setNodes([centralNode, ...surroundingNodes]);
    setIsLevelActive(true);
  };

  // Re-start game whenever active disease or stage changes
  useEffect(() => {
    if (isLevelActive) {
      startConnectionGame();
    }
  }, [selectedDiseaseId]);

  // Handle clicking a surrounding node to connect
  const handleNodeClick = (node: Node) => {
    if (node.id === 'center_disease' || node.isLocked || isCompleted) return;

    // Clear alert
    setMismatchAlert(null);

    // Check if correct
    if (node.color === 'correct') {
      // Correct connection! Add connection link
      setLinks(prev => [...prev, { source: 'center_disease', target: node.id, isCorrect: true }]);
      
      // Lock the node
      setNodes(prev => prev.map(n => n.id === node.id ? { ...n, isLocked: true } : n));
      setScore(prev => prev + 15);
      
      // Play brief success visual check
      // Check if all correct connections are made (there are 5 correct surrounding nodes)
      const correctSurrounding = nodes.filter(n => n.color === 'correct');
      const currentlyConnectedCount = links.length + 1; // including this one
      
      if (currentlyConnectedCount === correctSurrounding.length) {
        setIsCompleted(true);
        setScore(prev => prev + 50);
        setStreak(prev => prev + 1);
      }
    } else {
      // Incorrect! Trigger alert explaining which disease this node ACTUALLY belongs to
      setStreak(0);
      const originName = node.diseaseId || 'another respiratory disease';
      setMismatchAlert(
        `Etiology Mismatch! That fact/symptom actually belongs to "${originName}". Review your high-yield notes and try again.`
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden" id="node-connector-game">
      
      {/* Game bar */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <GitCommit className="w-6 h-6 text-purple-400" />
          <div>
            <h1 className="text-base font-bold tracking-tight">Pathology Connector</h1>
            <p className="text-[10px] text-slate-400 font-mono">Connect clinical facts, symptoms, and treatments to the correct pathology hub.</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800/80 text-xs">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-slate-400">Score:</span>
            <span className="font-bold text-slate-100 font-mono">{score}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800/80 text-xs">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400">Streak:</span>
            <span className="font-bold text-amber-400 font-mono">{streak}🔥</span>
          </div>
          <button 
            onClick={onBackToDashboard}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-xl font-semibold border border-slate-700 transition-colors"
            id="connector-back-btn"
          >
            Dashboard
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Drawer: Disease selector */}
        <div className="w-full md:w-80 bg-slate-900/60 border-b md:border-b-0 md:border-r border-slate-800 backdrop-blur-md p-4 flex flex-col h-full overflow-y-auto shrink-0 z-10" id="level-selection-panel">
          
          <h2 className="text-sm font-bold text-slate-100 mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            Select pathology level
          </h2>

          <div className="space-y-1.5 flex-1">
            {DISEASES.slice(0, 15).map(dis => {
              const isSelected = selectedDiseaseId === dis.id;
              const cat = CATEGORIES.find(c => c.id === dis.category);
              
              return (
                <button
                  key={dis.id}
                  onClick={() => {
                    setSelectedDiseaseId(dis.id);
                    setIsLevelActive(true);
                  }}
                  className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all flex flex-col gap-0.5 ${
                    isSelected 
                      ? 'bg-purple-950/20 border-purple-500/80 text-purple-200' 
                      : 'bg-slate-950/30 border-slate-900/85 text-slate-400 hover:border-slate-800 hover:text-slate-200'
                  }`}
                  id={`select-dis-level-${dis.id}`}
                >
                  <span className="font-bold truncate">{dis.name}</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">{cat?.name}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[10px] text-slate-500 mt-4 leading-relaxed italic text-center">
            Level challenges update automatically with high-yield distractors.
          </p>
        </div>

        {/* Right side: Graph canvas */}
        <div className="flex-1 relative bg-slate-950 overflow-hidden" id="connector-canvas-area">
          
          {/* Background grid */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
            backgroundImage: 'radial-gradient(circle, #a855f7 1px, transparent 1.5px)',
            backgroundSize: '24px 24px',
          }} />

          <AnimatePresence mode="wait">
            {!isLevelActive ? (
              /* Instructions overlay prior to starting first level */
              <motion.div
                key="welcome-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-950/90 backdrop-blur-md z-15"
                id="connector-welcome"
              >
                <div className="max-w-md space-y-4">
                  <div className="mx-auto w-16 h-16 bg-purple-500/10 rounded-full border border-purple-500/20 flex items-center justify-center text-purple-400 mb-2">
                    <GitCommit className="w-8 h-8 animate-pulse" />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">Connect High-Yield Pathology Nodes</h2>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    A clinical disease is anchored in the center. Multiple diagnostic, cause, symptom, and treatment nodes orbit it, along with several distractors. Connect the correct nodes to secure the etiology!
                  </p>
                  <button
                    onClick={() => setIsLevelActive(true)}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-purple-500/20 flex items-center gap-2 mx-auto border border-purple-500"
                    id="start-connector-btn"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Begin Challenge
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Active node game layout */
              <div className="absolute inset-0 flex flex-col" id="active-connector-layout">
                
                {/* SVG Graph connections */}
                <div className="flex-1 relative overflow-hidden">
                  <svg className="w-full h-full absolute inset-0 pointer-events-none">
                    
                    {/* Render active links */}
                    {links.map((link, idx) => {
                      const srcNode = nodes.find(n => n.id === link.source);
                      const tarNode = nodes.find(n => n.id === link.target);
                      if (!srcNode || !tarNode) return null;

                      return (
                        <line
                          key={idx}
                          x1={srcNode.x}
                          y1={srcNode.y}
                          x2={tarNode.x}
                          y2={tarNode.y}
                          stroke="#22c55e"
                          strokeWidth={3}
                          className="animate-pulse"
                          strokeDasharray="4 2"
                        />
                      );
                    })}

                  </svg>

                  {/* Nodes rendered as absolute positioned absolute elements */}
                  <div className="w-full h-full relative" style={{ minWidth: '800px', minHeight: '600px' }}>
                    
                    {nodes.map(node => {
                      const isCenter = node.id === 'center_disease';
                      const isConnected = links.some(l => l.target === node.id);
                      
                      // Node style classes based on state
                      let cardStyle = '';
                      if (isCenter) {
                        cardStyle = 'bg-slate-900 border-purple-500 border-2 shadow-2xl text-purple-200 z-10 w-44';
                      } else if (isConnected) {
                        cardStyle = 'bg-emerald-950/40 border-emerald-500 border text-emerald-300 pointer-events-none cursor-default opacity-80';
                      } else {
                        cardStyle = 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900 cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all';
                      }

                      // Badge color mapping based on item node type
                      const typeBadges: Record<string, { label: string; color: string }> = {
                        symptom: { label: 'Symptom', color: 'rose' },
                        cause: { label: 'Pathophysiology', color: 'indigo' },
                        diagnostic: { label: 'Diagnostic', color: 'sky' },
                        treatment: { label: 'Treatment', color: 'emerald' }
                      };
                      const badge = typeBadges[node.type];

                      return (
                        <motion.button
                          key={node.id}
                          className={`absolute p-3 rounded-2xl flex flex-col justify-center text-center items-center text-xs leading-relaxed font-semibold transition-all select-none ${cardStyle}`}
                          style={{
                            left: node.x - (isCenter ? 88 : 75), // offset centers
                            top: node.y - (isCenter ? 40 : 35),
                            width: isCenter ? '176px' : '150px',
                            minHeight: '70px',
                            filter: isCenter ? 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.25))' : isConnected ? 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.15))' : 'none'
                          }}
                          onClick={() => handleNodeClick(node)}
                          id={`connector-node-${node.id}`}
                        >
                          {/* Top type badge */}
                          {badge && !isCenter && (
                            <span className={`text-[8px] font-bold uppercase tracking-widest text-${badge.color}-400 mb-1 px-1.5 py-0.5 bg-${badge.color}-950/20 border border-${badge.color}-500/20 rounded-md`}>
                              {badge.label}
                            </span>
                          )}
                          
                          {/* Node label */}
                          <span className={`${isCenter ? 'font-black text-sm tracking-tight text-purple-300' : 'text-[11px] line-clamp-3 text-slate-200'}`}>
                            {node.label}
                          </span>

                          {/* Connection check badge */}
                          {isConnected && (
                            <span className="text-[8px] font-mono text-emerald-400 mt-1 uppercase flex items-center gap-1 font-bold">
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              Linked
                            </span>
                          )}
                        </motion.button>
                      );
                    })}

                  </div>

                </div>

                {/* Bottom Alerts and Solution Overlay */}
                <div className="p-4 bg-slate-900 border-t border-slate-800 shrink-0 min-h-16 relative">
                  
                  {/* Danger Alert overlay */}
                  <AnimatePresence>
                    {mismatchAlert && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="p-3 bg-red-950/20 border border-red-500/20 text-xs rounded-xl flex gap-2.5 items-start absolute inset-x-4 top-4"
                        id="connector-mismatch-alert"
                      >
                        <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                        <div>
                          <span className="font-bold text-red-300">Connection Failed</span>
                          <p className="text-red-400/90 font-medium leading-relaxed mt-0.5">{mismatchAlert}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Level complete dialog */}
                  <AnimatePresence>
                    {isCompleted && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/95 flex items-center justify-between p-4 px-6 z-20 border-t border-emerald-500/20 shadow-2xl"
                        id="level-complete-alert"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                            <Award className="w-6 h-6 animate-bounce" />
                          </div>
                          <div>
                            <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest font-bold block">Level Complete (+100 XP)</span>
                            <h3 className="text-sm font-bold text-slate-100">Linked: {activeDisease.name}</h3>
                          </div>
                        </div>

                        {/* Summary detail */}
                        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 max-w-sm mr-4 bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                          <CornerDownRight className="w-4 h-4 text-purple-400 shrink-0" />
                          <span className="line-clamp-2 leading-relaxed italic">"{activeDisease.highYieldFact}"</span>
                        </div>

                        <button
                          onClick={() => {
                            // Go to next level
                            const idx = DISEASES.findIndex(d => d.id === selectedDiseaseId);
                            if (idx < DISEASES.length - 1) {
                              setSelectedDiseaseId(DISEASES[idx + 1].id);
                            } else {
                              setSelectedDiseaseId(DISEASES[0].id);
                            }
                          }}
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500 text-xs font-bold uppercase rounded-xl transition-all shadow-md hover:shadow-emerald-950/20 text-slate-100 flex items-center gap-1.5"
                          id="next-level-btn"
                        >
                          <span>Load Next Disease Level</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Standard instruction if no active alert */}
                  {!mismatchAlert && !isCompleted && (
                    <div className="flex items-center justify-between text-xs text-slate-400 w-full font-medium">
                      <div className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-purple-400" />
                        <span>Link the 5 active fact cards (Symptom, Pathology, Diagnostic, Treatment) to secure the central hub. Avoid distractors.</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">Connections: {links.length}/5</span>
                    </div>
                  )}

                </div>

              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
