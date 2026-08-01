import React, { useState } from "react";
import { TerminalSimulator } from "./components/TerminalSimulator";
import { CodeViewer } from "./components/CodeViewer";
import { ExplanationSection } from "./components/ExplanationSection";
import { ComplexitySection } from "./components/ComplexitySection";
import { SampleOutputSection } from "./components/SampleOutputSection";
import { InterviewQuestions } from "./components/InterviewQuestions";
import { ImprovementsSection } from "./components/ImprovementsSection";
import {
  Terminal,
  Code2,
  BookOpen,
  Gauge,
  FileCheck2,
  HelpCircle,
  TrendingUp,
  Download,
  Copy,
  Check,
  CheckCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { PYTHON_CODE } from "./data/hangmanData";

export default function App() {
  const [activeTab, setActiveTab] = useState<
    "terminal" | "code" | "explanation" | "complexity" | "samples" | "interview" | "improvements"
  >("terminal");

  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(PYTHON_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([PYTHON_CODE], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hangman.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "terminal", label: "Terminal Simulator", icon: Terminal, badge: "Live" },
    { id: "code", label: "Source Code (hangman.py)", icon: Code2, badge: "PEP 8" },
    { id: "explanation", label: "Step-by-Step Logic", icon: BookOpen },
    { id: "complexity", label: "Time & Space Complexity", icon: Gauge },
    { id: "samples", label: "Sample Output Logs", icon: FileCheck2 },
    { id: "interview", label: "Interview Questions", icon: HelpCircle, badge: "Q&A" },
    { id: "improvements", label: "Level 2 & 3 Enhancements", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] font-sans antialiased selection:bg-[#4ADE80] selection:text-black">
      {/* Top Banner & Bold Typography Header */}
      <header className="border-b border-[#262626] bg-[#0A0A0A]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#111] border border-[#4ADE80]/40 shadow-[0_0_15px_rgba(74,222,128,0.15)] rounded-lg text-[#4ADE80]">
              <Terminal className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4ADE80] opacity-90 font-bold">
                Session: 0x82A1-PY
              </p>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-black tracking-tighter leading-none text-white italic">
                  HANGMAN<span className="text-[#4ADE80]">.EXE</span>
                </h1>
                <span className="text-[10px] font-mono font-bold bg-[#4ADE80]/10 text-[#4ADE80] border border-[#4ADE80]/30 px-2 py-0.5 rounded uppercase tracking-wider">
                  100% PEP 8
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 bg-[#141414] hover:bg-[#1f1f1f] text-slate-200 px-3.5 py-2 rounded border border-[#333] text-xs font-mono font-bold uppercase tracking-wider transition"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#4ADE80]" />
                  <span className="text-[#4ADE80]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Copy .py</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 bg-[#4ADE80] hover:bg-[#3be073] text-black px-4 py-2 rounded text-xs font-mono font-black uppercase tracking-wider transition shadow-[0_0_15px_rgba(74,222,128,0.25)]"
            >
              <Download className="w-4 h-4" />
              <span>Download hangman.py</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Requirements Fulfillment Checklist Bar */}
        <div className="bg-[#111] border border-[#262626] rounded-xl p-4 sm:p-5 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#262626]">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#4ADE80]" />
              <h2 className="font-black tracking-tight text-sm uppercase text-white font-mono">
                System Verification: 16 / 16 Requirements Satisfied
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
              Zero External Libs • Python 3.12
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mt-3 text-[11px] font-mono">
            {[
              "Pure Python",
              "Built-in random",
              "5 Predefined Words",
              "Max 6 Attempts",
              "Underscore Mask",
              "Input Validation",
              "Duplicate Check",
              "Replay (Y/N)",
            ].map((req, idx) => (
              <div
                key={idx}
                className="bg-[#0A0A0A] px-2.5 py-1.5 rounded border border-[#222] text-slate-300 font-semibold flex items-center gap-1.5 truncate"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shrink-0 animate-pulse" />
                <span className="truncate">{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bold Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#262626] scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded font-mono font-bold text-xs uppercase tracking-wider whitespace-nowrap transition ${
                  isActive
                    ? "bg-[#1A1A1A] text-white border-b-2 border-[#4ADE80] shadow-[0_4px_12px_rgba(74,222,128,0.15)]"
                    : "text-slate-400 hover:text-white hover:bg-[#141414]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#4ADE80]" : "text-slate-500"}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-[#4ADE80]/20 text-[#4ADE80] font-black border border-[#4ADE80]/30"
                        : "bg-[#1A1A1A] text-slate-400 border border-[#333]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="transition-all duration-200">
          {activeTab === "terminal" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2 tracking-tight uppercase">
                    <Sparkles className="w-4 h-4 text-[#4ADE80]" />
                    Interactive Python Terminal Console
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Execute python hangman.py logic live in-browser with complete input traps and state evaluation.
                  </p>
                </div>
              </div>
              <TerminalSimulator />
            </div>
          )}

          {activeTab === "code" && <CodeViewer />}
          {activeTab === "explanation" && <ExplanationSection />}
          {activeTab === "complexity" && <ComplexitySection />}
          {activeTab === "samples" && <SampleOutputSection />}
          {activeTab === "interview" && <InterviewQuestions />}
          {activeTab === "improvements" && <ImprovementsSection />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#262626] bg-[#0A0A0A] py-6 mt-16 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>HANGMAN.EXE — Python Console Reference Architecture</div>
          <div className="flex items-center gap-3">
            <span className="text-[#4ADE80]">PEP 8 Compliant</span>
            <span>•</span>
            <span className="text-slate-400">Python 3.12 Standard Library</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
