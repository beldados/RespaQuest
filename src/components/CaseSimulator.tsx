import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Activity, Thermometer, ShieldAlert, Award, 
  CheckCircle2, AlertCircle, ArrowRight, Play, RefreshCw, 
  User, Check, X, FileText, Sparkles, BookOpen, BrainCircuit
} from 'lucide-react';
import { CLINICAL_CASES, DISEASES, CATEGORIES } from '../data';
import { ClinicalCase, Disease } from '../types';
import GraphExplorer from './GraphExplorer';

interface CaseSimulatorProps {
  onBackToDashboard: () => void;
}

export default function CaseSimulator({ onBackToDashboard }: CaseSimulatorProps) {
  const [currentCaseIndex, setCurrentCaseIndex] = useState<number>(0);
  const [gameState, setGameState] = useState<'briefing' | 'diagnosing' | 'treatment' | 'complete'>('briefing');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  
  // Scoring & Stats
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [history, setHistory] = useState<{ caseId: string; wasCorrect: boolean; points: number }[]>([]);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);

  // Active Case
  const currentCase = CLINICAL_CASES[currentCaseIndex];

  // Helper values
  const totalCases = CLINICAL_CASES.length;
  const currentCategoryObj = CATEGORIES.find(c => c.id === selectedCategory);

  // Handlers for graph-based node selection during game
  const handleSelectNodeInGame = (type: 'category' | 'disease', id: string) => {
    setErrorFeedback(null);

    if (type === 'category') {
      setSelectedCategory(id);
      setSelectedDisease(null);
      setSelectedTreatment(null);
    } else if (type === 'disease') {
      const disease = DISEASES.find(d => d.id === id);
      if (disease) {
        setSelectedDisease(disease);
      }
    }
  };

  // Submit Category Selection
  const handleSubmitCategory = () => {
    if (selectedCategory === currentCase.correctDiseaseId || 
        DISEASES.find(d => d.id === currentCase.correctDiseaseId)?.category === selectedCategory) {
      // Correct Category Node!
      setGameState('diagnosing');
      setScore(prev => prev + 10);
    } else {
      // Incorrect Category
      const correctCategory = CATEGORIES.find(c => c.id === DISEASES.find(d => d.id === currentCase.correctDiseaseId)?.category);
      setErrorFeedback(`Incorrect anatomical connection! The presentation points to the "${correctCategory?.name}" category. Read the clues and try again.`);
      setStreak(0);
    }
  };

  // Submit Disease Selection
  const handleDiagnoseDisease = (diseaseId: string) => {
    if (diseaseId === currentCase.correctDiseaseId) {
      // Correct Disease Node!
      setGameState('treatment');
      setScore(prev => prev + 25);
    } else {
      // Incorrect Disease
      const chosenDisease = DISEASES.find(d => d.id === diseaseId);
      setErrorFeedback(`Diagnostic mismatch! "${chosenDisease?.name}" is not the correct etiology. Check the patient vitals or the X-ray results.`);
      setStreak(0);
    }
  };

  // Submit Treatment Selection
  const handleSelectTreatment = (treatmentText: string) => {
    const isCorrect = treatmentText.toLowerCase().includes(currentCase.correctTreatmentNodeId.split('_').pop()?.toLowerCase() || 'undefined') ||
                      currentCase.explanation.toLowerCase().includes(treatmentText.toLowerCase().substring(0, 15));

    if (isCorrect) {
      // Fully complete!
      setGameState('complete');
      setScore(prev => prev + 50);
      setStreak(prev => prev + 1);
      setHistory(prev => [...prev, { caseId: currentCase.id, wasCorrect: true, points: 85 }]);
    } else {
      setErrorFeedback(`Clinical warning! That intervention could worsen the patient's acute respiratory distress. Select the standard of care intervention.`);
    }
  };

  // Skip / Retry Case
  const handleNextCase = () => {
    setErrorFeedback(null);
    setSelectedCategory(null);
    setSelectedDisease(null);
    setSelectedTreatment(null);
    
    if (currentCaseIndex < totalCases - 1) {
      setCurrentCaseIndex(prev => prev + 1);
      setGameState('briefing');
    } else {
      // Game ended
      onBackToDashboard();
    }
  };

  const handleRestart = () => {
    setCurrentCaseIndex(0);
    setGameState('briefing');
    setScore(0);
    setStreak(0);
    setHistory([]);
    setSelectedCategory(null);
    setSelectedDisease(null);
    setSelectedTreatment(null);
    setErrorFeedback(null);
  };

  // Active Connections Path
  const correctPath = [];
  if (selectedCategory) correctPath.push(selectedCategory);
  if (selectedDisease && selectedDisease.id === currentCase.correctDiseaseId) correctPath.push(selectedDisease.id);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-sans" id="case-simulator-game">
      
      {/* Top Game Bar */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <BrainCircuit className="w-6 h-6 text-indigo-400" />
          <div>
            <h1 className="text-base font-bold tracking-tight">Diagnosis Quest</h1>
            <p className="text-[10px] text-slate-400 font-mono">Case {currentCaseIndex + 1} of {totalCases} • Clinical Resident Simulation</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800/80 text-xs">
            <Award className="w-4 h-4 text-indigo-400" />
            <span className="text-slate-400">Score:</span>
            <span className="font-bold text-slate-100 font-mono">{score}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800/80 text-xs">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-slate-400">Streak:</span>
            <span className="font-bold text-amber-400 font-mono">{streak}🔥</span>
          </div>
          <button 
            onClick={onBackToDashboard}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs rounded-xl font-semibold border border-slate-700 transition-colors"
            id="back-to-dash-btn"
          >
            Dashboard
          </button>
        </div>
      </div>

      {/* Main Game Screen */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Side: Clinical Chart / Briefing (Always visible) */}
        <div className="w-full md:w-[450px] bg-slate-900/40 border-r border-slate-800 backdrop-blur-md flex flex-col h-full overflow-y-auto z-10 p-5 shrink-0" id="clinical-chart-panel">
          
          {/* Patient Card */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 mb-4 shadow-xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3 mb-3">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">{currentCase.patientName}</h3>
                <span className="text-[10px] text-slate-400 uppercase font-mono">Age: {currentCase.age} • Gender: {currentCase.gender}</span>
              </div>
            </div>

            {/* Vitals Monitors */}
            <div className="grid grid-cols-3 gap-2">
              {currentCase.vitals.temp && (
                <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                  <span className="text-[9px] font-mono text-slate-500 block">TEMP</span>
                  <span className="text-xs font-bold text-rose-400 font-mono">{currentCase.vitals.temp}</span>
                </div>
              )}
              {currentCase.vitals.hr && (
                <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                  <span className="text-[9px] font-mono text-slate-500 block">HEART RATE</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">{currentCase.vitals.hr}</span>
                </div>
              )}
              {currentCase.vitals.rr && (
                <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-800 text-center flex flex-col justify-center">
                  <span className="text-[9px] font-mono text-slate-500 block">RESP RATE</span>
                  <span className="text-xs font-bold text-sky-400 font-mono animate-pulse">{currentCase.vitals.rr}</span>
                </div>
              )}
              {currentCase.vitals.bp && (
                <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                  <span className="text-[9px] font-mono text-slate-500 block">BLOOD PRES</span>
                  <span className="text-xs font-bold text-indigo-400 font-mono">{currentCase.vitals.bp}</span>
                </div>
              )}
              {currentCase.vitals.spO2 && (
                <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-800 text-center col-span-2 flex items-center justify-around">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block">OXYGEN SAT (SpO2)</span>
                    <span className={`text-sm font-bold font-mono ${parseInt(currentCase.vitals.spO2) < 90 ? 'text-red-500 animate-pulse' : 'text-sky-400'}`}>
                      {currentCase.vitals.spO2}
                    </span>
                  </div>
                  <Activity className="w-6 h-6 text-sky-400 animate-pulse" />
                </div>
              )}
            </div>
          </div>

          {/* Presentation Notes */}
          <div className="space-y-4 flex-1">
            
            <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-1.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                Clinical Presentation
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                {currentCase.presentation}
              </p>
            </div>

            <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                Anamnesis & Medical History
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed italic">
                "{currentCase.history}"
              </p>
            </div>

            {/* Diagnostic Clues Checklist */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Physical Findings & Lab Chest Findings</h4>
              {currentCase.clues.map((clue, idx) => (
                <div key={idx} className="flex gap-2.5 items-start p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-medium">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{clue}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Action Alerts & Feedback */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <AnimatePresence mode="wait">
              {errorFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-red-950/20 border border-red-500/30 text-xs rounded-xl flex gap-2"
                  id="error-feedback-alert"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-red-300 block">Clinical Connection Refused</span>
                    <p className="text-red-400/90 font-medium mt-0.5 leading-relaxed">{errorFeedback}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Side: Graph Interface (Stages) */}
        <div className="flex-1 flex flex-col relative h-full bg-slate-950" id="gameplay-canvas-pane">
          
          <AnimatePresence mode="wait">
            
            {/* Briefing Stage overlay */}
            {gameState === 'briefing' && (
              <motion.div 
                key="briefing-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 text-center z-20 backdrop-blur-md"
                id="case-briefing-screen"
              >
                <div className="max-w-md space-y-4">
                  <div className="mx-auto w-16 h-16 bg-indigo-500/10 rounded-full border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-2">
                    <Activity className="w-8 h-8 animate-pulse" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-indigo-400 px-3 py-1 bg-indigo-950/40 border border-indigo-500/30 rounded-full">New Admission</span>
                  <h2 className="text-2xl font-black font-sans tracking-tight">Inspect Clinical Case File</h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Review the patient's vitals, presentation clues, and medical chest notes on the left. Once ready, click start to diagnose on the anatomical system graph map.
                  </p>
                  <button
                    onClick={() => setGameState('diagnosing')}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 flex items-center gap-2 mx-auto border border-indigo-500 hover:border-indigo-400"
                    id="start-diagnosis-btn"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Enter Diagnostic Map
                  </button>
                </div>
              </motion.div>
            )}

            {/* Stage 1 & 2: Category & Disease Selection on the Graph */}
            {(gameState === 'diagnosing') && (
              <motion.div 
                key="diagnosing-canvas"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full overflow-hidden"
              >
                {/* Node selection indicator */}
                <div className="p-3.5 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between text-xs px-4">
                  <div className="flex items-center gap-2 font-medium">
                    <span className="text-slate-400">Selected Category Node:</span>
                    <span className={`font-bold font-mono ${selectedCategory ? 'text-indigo-400' : 'text-slate-600'}`}>
                      {currentCategoryObj ? currentCategoryObj.name : 'None (Click a glowing system circle)'}
                    </span>
                  </div>

                  {selectedCategory && (
                    <button
                      onClick={handleSubmitCategory}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 font-bold rounded-lg transition-colors text-slate-100 flex items-center gap-1 border border-indigo-500"
                      id="submit-category-btn"
                    >
                      <span>Connect Category Path</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-hidden relative">
                  <GraphExplorer
                    gameMode={true}
                    targetDiseaseId={currentCase.correctDiseaseId}
                    onSelectNodeInGame={handleSelectNodeInGame}
                    onDiagnoseDisease={handleDiagnoseDisease}
                    correctPath={correctPath}
                  />
                </div>
              </motion.div>
            )}

            {/* Stage 3: Treatment Selection on the Graph */}
            {gameState === 'treatment' && selectedDisease && (
              <motion.div 
                key="treatment-panel"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 text-center z-15 overflow-y-auto"
                id="treatment-selection-screen"
              >
                <div className="max-w-xl bg-slate-900/60 p-6 rounded-2xl border border-slate-800 backdrop-blur-md space-y-5 text-left w-full shadow-2xl">
                  
                  <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                    <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest block font-bold">Pathology Correctly Linked</span>
                      <h3 className="text-lg font-bold text-slate-200">Etiology Confirmed: {selectedDisease.name}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    Excellent diagnostics, doctor! The pathology matches perfectly. Now, select the **correct standard of care intervention or pharmacotherapy** to treat this patient:
                  </p>

                  {/* Multiple choice treatment options */}
                  <div className="space-y-2.5">
                    {selectedDisease.treatment.map((t, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectTreatment(t)}
                        className="w-full text-left p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-emerald-500/40 rounded-xl text-xs font-semibold text-slate-300 leading-relaxed flex items-center justify-between transition-all"
                        id={`treatment-option-${idx}`}
                      >
                        <span className="max-w-[85%]">{t}</span>
                        <div className="p-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-500">
                          Intervention {idx + 1}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Back-track warning */}
                  <div className="text-center pt-2">
                    <button
                      onClick={() => setGameState('diagnosing')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline font-semibold"
                      id="change-diagnosis-btn"
                    >
                      No wait, let me review my pathology diagnostic choice
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

            {/* Stage 4: Case Complete / Learning summary */}
            {gameState === 'complete' && (
              <motion.div 
                key="complete-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 text-center z-25 overflow-y-auto"
                id="case-complete-screen"
              >
                <div className="max-w-lg bg-slate-900/40 p-6 rounded-3xl border border-emerald-500/20 backdrop-blur-md space-y-5 text-left w-full shadow-2xl relative overflow-hidden">
                  
                  {/* Glowing background success flare */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center gap-3.5 border-b border-slate-800/80 pb-4">
                    <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400">
                      <Award className="w-8 h-8 animate-bounce" />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest block font-bold">Patient Treated Successfully</span>
                      <h2 className="text-2xl font-black font-sans text-slate-100 tracking-tight leading-snug">Case Solved: +85 Points</h2>
                    </div>
                  </div>

                  {/* High-Yield Pathology Synthesis */}
                  <div className="space-y-3">
                    <div className="p-3.5 bg-emerald-950/20 border border-emerald-500/20 rounded-2xl">
                      <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest block font-bold mb-1">Clinical Solution Review</span>
                      <p className="text-xs text-emerald-200/90 font-medium leading-relaxed">
                        {currentCase.explanation}
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5 text-xs text-slate-400">
                      <span className="text-[9px] font-mono uppercase tracking-wider block text-slate-500">Key Pathophysiological Milestones Checked</span>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>System Category Connected: {CATEGORIES.find(c => c.id === DISEASES.find(d => d.id === currentCase.correctDiseaseId)?.category)?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Pathology Etiology Isolated: {DISEASES.find(d => d.id === currentCase.correctDiseaseId)?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Correct Medical Standard of Care Selected</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleRestart}
                      className="flex-1 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold rounded-xl text-slate-400 hover:text-slate-200 transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
                      id="restart-cases-btn"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Restart Quest
                    </button>
                    <button
                      onClick={handleNextCase}
                      className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 font-bold text-xs rounded-xl shadow-lg hover:shadow-emerald-900/20 text-slate-100 flex items-center justify-center gap-2 border border-emerald-500 hover:border-emerald-400 transition-all uppercase tracking-wider"
                      id="next-case-btn"
                    >
                      <span>
                        {currentCaseIndex < totalCases - 1 ? 'Next Patient Case' : 'Complete Quest'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
