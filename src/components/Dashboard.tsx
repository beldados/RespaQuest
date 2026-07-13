import React from 'react';
import { 
  Activity, BookOpen, Layers, Wind, Sparkles, BrainCircuit, 
  GitCommit, Compass, HelpCircle, GraduationCap, ChevronRight,
  TrendingUp, Award, Thermometer, ShieldCheck
} from 'lucide-react';
import { CATEGORIES, DISEASES } from '../data';

interface DashboardProps {
  onSelectMode: (mode: 'explorer' | 'quest' | 'connector') => void;
}

export default function Dashboard({ onSelectMode }: DashboardProps) {
  
  // High yield list of major respiratory mnemonics from the notes
  const MNEMONICS = [
    {
      title: "Pink Puffer vs. Blue Bloater",
      code: "EmPhysema (P) vs. Bronchitis (B)",
      desc: "EmPhysema: Pink Puffer (thin, cachectic, barrel chest, pursed-lip breathing, late hypoxia). Chronic Bronchitis: Blue Bloater (overweight, cyanotic, early hypercapnia/hypoxia, product cough, cor pulmonale).",
      icon: Wind,
      color: "emerald"
    },
    {
      title: "Sarcoidosis Features",
      code: "S-A-R-C-O-I-D-O-S-I-S",
      desc: "Schaumann calcifications, Asteroid bodies, Rheumatoid arthritis, Calcium increase (hypercalcemia), Ocular lesions (anterior uveitis), Infiltration (bilateral hilar lymphadenopathy), Dyspnea, Osteopathy, Skin lesions (erythema nodosum), Interstitial fibrosis, Seventh cranial nerve palsy.",
      icon: Sparkles,
      color: "amber"
    },
    {
      title: "Horner has a MAP of the Coast",
      code: "PanCoast Syndrome",
      desc: "Apical lung tumors (Pancoast tumors) impinge cervical sympathetic nerves, causing Horner's syndrome: Miosis (pupil constriction), Anhidrosis (lack of sweating), and Ptosis (drooping eyelid).",
      icon: Activity,
      color: "rose"
    },
    {
      title: "Bacterial Epiglottitis Triad",
      code: "The 3 Ds",
      desc: "Dysphagia (difficulty swallowing), Drooling (due to severe pain), and Distress (inspiratory stridor, tripod posture). Emergency! Do not examine pharynx with tongue depressor due to spasm risk.",
      icon: ShieldCheck,
      color: "red"
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 text-slate-100 font-sans p-6" id="dashboard-landing">
      
      {/* Hero Banner Section */}
      <div className="max-w-6xl mx-auto mb-10 relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/40 p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
        {/* Subtle decorative medical cross flare */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 max-w-xl text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-950/40 border border-indigo-500/30 rounded-full text-xs font-mono text-indigo-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>High-Yield Clinical Reference</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-100 leading-none">
            RespaQuest <br />
            <span className="text-indigo-400">Pathology Game</span>
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed font-medium">
            Explore 12 anatomical categories, master 30+ complex pulmonary diseases, and test your diagnostic pathways in a high-yield residency case simulator.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-bold text-slate-200">12</span> Categories
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-bold text-slate-200">30+</span> Clinical Notes
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-bold text-slate-200">8</span> Resident Cases
            </div>
          </div>
        </div>

        <div className="relative shrink-0 w-36 h-36 md:w-44 md:h-44 flex items-center justify-center bg-indigo-500/5 rounded-full border border-indigo-500/20 shadow-inner">
          <Wind className="w-16 h-16 md:w-20 md:h-16 text-indigo-400/80 animate-pulse" />
          <Activity className="w-24 h-24 text-purple-400/20 absolute animate-spin" style={{ animationDuration: '30s' }} />
        </div>
      </div>

      {/* Core Game Modes Grid */}
      <div className="max-w-6xl mx-auto mb-12">
        <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-4">Choose Diagnostic Module</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Mode 1: Graph Explorer */}
          <div 
            onClick={() => onSelectMode('explorer')}
            className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 p-6 rounded-3xl cursor-pointer hover:-translate-y-1 transition-all flex flex-col justify-between min-h-[220px] shadow-lg hover:shadow-2xl"
            id="choose-explorer-card"
          >
            <div>
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-100 mb-1 group-hover:text-indigo-400 transition-colors">Concept Graph Explorer</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Free-explore the fully connected respiratory map. Expand lobes, categories, and disease nodes to review high-yield diagnostic, pathology, and treatment notes.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold pt-4">
              <span>Enter Map</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 2: Clinical Cases Quest */}
          <div 
            onClick={() => onSelectMode('quest')}
            className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 p-6 rounded-3xl cursor-pointer hover:-translate-y-1 transition-all flex flex-col justify-between min-h-[220px] shadow-lg hover:shadow-2xl"
            id="choose-quest-card"
          >
            <div>
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-105 transition-transform">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-100 mb-1 group-hover:text-emerald-400 transition-colors">Clinical Case Quest</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Review patient charts, histories, and vitals. Navigate the interactive system graph to diagnose etiologies and select correct interventions.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold pt-4">
              <span>Start Quest</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Mode 3: Pathology Connector */}
          <div 
            onClick={() => onSelectMode('connector')}
            className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 p-6 rounded-3xl cursor-pointer hover:-translate-y-1 transition-all flex flex-col justify-between min-h-[220px] shadow-lg hover:shadow-2xl"
            id="choose-connector-card"
          >
            <div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-105 transition-transform">
                <GitCommit className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-100 mb-1 group-hover:text-purple-400 transition-colors">Pathology Connector</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Connect orbiting symptom, cause, and therapeutic fact cards to their matching central disease hub. Weed out high-yield distractors to secure level scores.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold pt-4">
              <span>Play Connector</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

      {/* High-Yield Mnemonics Crib Section */}
      <div className="max-w-6xl mx-auto mb-10">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <h2 className="text-sm font-bold text-slate-100 uppercase font-mono tracking-wider">High-Yield Mnemonics Crib</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MNEMONICS.map((m, idx) => {
            const Icon = m.icon;
            
            // color themes
            const borderColors: Record<string, string> = {
              emerald: "border-emerald-500/20 hover:border-emerald-500/40 bg-emerald-950/5",
              amber: "border-amber-500/20 hover:border-amber-500/40 bg-amber-950/5",
              rose: "border-rose-500/20 hover:border-rose-500/40 bg-rose-950/5",
              red: "border-red-500/20 hover:border-red-500/40 bg-red-950/5",
            };
            const labelColors: Record<string, string> = {
              emerald: "text-emerald-400 bg-emerald-950/30 border-emerald-500/20",
              amber: "text-amber-400 bg-amber-950/30 border-amber-500/20",
              rose: "text-rose-400 bg-rose-950/30 border-rose-500/20",
              red: "text-red-400 bg-red-950/30 border-red-500/20",
            };

            const borderCls = borderColors[m.color] || "border-slate-800 bg-slate-900/10";
            const labelCls = labelColors[m.color] || "text-indigo-400 bg-indigo-950/30 border-indigo-500/20";

            return (
              <div 
                key={idx}
                className={`p-4 border rounded-2xl backdrop-blur-sm transition-colors ${borderCls}`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`p-2 rounded-xl shrink-0 mt-0.5 border ${labelCls}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h4 className="text-xs font-bold text-slate-100">{m.title}</h4>
                      <span className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded-full border ${labelCls}`}>
                        {m.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
