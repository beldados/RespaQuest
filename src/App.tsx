import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Compass, BrainCircuit, GitCommit, LayoutDashboard, 
  HelpCircle, Sparkles, GraduationCap, Award
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import GraphExplorer from './components/GraphExplorer';
import CaseSimulator from './components/CaseSimulator';
import NodeConnector from './components/NodeConnector';

export default function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'explorer' | 'quest' | 'connector'>('dashboard');

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* Universal Top Navigation Header */}
      <header className="bg-slate-900 border-b border-slate-800/80 px-5 py-3.5 flex items-center justify-between shrink-0 z-20 shadow-md">
        
        {/* Logo/Brand */}
        <div 
          onClick={() => setActiveView('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-header"
        >
          <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 group-hover:scale-105 transition-transform">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase font-bold">Pulmonary Pathology</span>
            <h1 className="text-sm font-black tracking-tight text-slate-100 font-sans">
              Respa<span className="text-indigo-400">Quest</span>
            </h1>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5" id="navigation-tabs">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
              activeView === 'dashboard'
                ? 'bg-slate-950 border-slate-800 text-slate-100 shadow-sm'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-nav-dashboard"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden md:inline">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveView('explorer')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
              activeView === 'explorer'
                ? 'bg-slate-950 border-slate-800 text-slate-100 shadow-sm'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-nav-explorer"
          >
            <Compass className="w-4 h-4" />
            <span className="hidden md:inline">Concept Graph</span>
          </button>

          <button
            onClick={() => setActiveView('quest')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
              activeView === 'quest'
                ? 'bg-slate-950 border-slate-800 text-slate-100 shadow-sm'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-nav-quest"
          >
            <BrainCircuit className="w-4 h-4" />
            <span className="hidden md:inline">Diagnosis Cases</span>
          </button>

          <button
            onClick={() => setActiveView('connector')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
              activeView === 'connector'
                ? 'bg-slate-950 border-slate-800 text-slate-100 shadow-sm'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-nav-connector"
          >
            <GitCommit className="w-4 h-4" />
            <span className="hidden md:inline">Node Connector</span>
          </button>
        </nav>

        {/* Quick Help / Education Badge */}
        <div className="hidden lg:flex items-center gap-2 text-xs bg-slate-950/80 px-3 py-1.5 rounded-full border border-slate-800/80 text-slate-400">
          <GraduationCap className="w-4 h-4 text-indigo-400" />
          <span className="font-medium">USMLE® High-Yield Companion</span>
        </div>

      </header>

      {/* Main Screen Content View */}
      <main className="flex-1 overflow-hidden relative w-full h-full" id="main-content-window">
        
        <AnimatePresence mode="wait">
          
          {activeView === 'dashboard' && (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col h-full w-full"
            >
              <Dashboard onSelectMode={(mode) => setActiveView(mode)} />
            </motion.div>
          )}

          {activeView === 'explorer' && (
            <motion.div
              key="explorer-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col h-full w-full"
            >
              <GraphExplorer onDiagnoseDisease={() => setActiveView('connector')} />
            </motion.div>
          )}

          {activeView === 'quest' && (
            <motion.div
              key="quest-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col h-full w-full"
            >
              <CaseSimulator onBackToDashboard={() => setActiveView('dashboard')} />
            </motion.div>
          )}

          {activeView === 'connector' && (
            <motion.div
              key="connector-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col h-full w-full"
            >
              <NodeConnector onBackToDashboard={() => setActiveView('dashboard')} />
            </motion.div>
          )}

        </AnimatePresence>

      </main>

    </div>
  );
}
