import React, { useState } from "react";
import { FUNCTIONS_EXPLANATION } from "../data/hangmanData";
import { BookOpen, Code2, CheckCircle2, ChevronRight, Layers, Lightbulb } from "lucide-react";

export const ExplanationSection: React.FC = () => {
  const [selectedFunc, setSelectedFunc] = useState<number>(0);

  const activeFunc = FUNCTIONS_EXPLANATION[selectedFunc];

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl p-6 shadow-2xl">
        <h3 className="text-xl font-black uppercase text-white flex items-center gap-2 mb-3 tracking-tight">
          <BookOpen className="w-5 h-5 text-[#4ADE80]" />
          Step-by-Step Code Walkthrough & Architecture
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          The Hangman application is structured into modular functions following standard Python best practices (PEP 8). Each function has a single, well-defined responsibility, ensuring clean code separation, readability, and easy testing.
        </p>

        {/* Required Concepts Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-[#262626]">
          {[
            { title: "random module", desc: "For unbiased word selection" },
            { title: "while loops", desc: "For input trapping & game round" },
            { title: "if-else logic", desc: "For state evaluation & win check" },
            { title: "strings & sets", desc: "For representation & O(1) lookups" },
          ].map((c, i) => (
            <div key={i} className="bg-[#0A0A0A] p-3 rounded border border-[#262626]">
              <div className="font-mono text-xs font-black text-[#4ADE80] uppercase mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
                {c.title}
              </div>
              <div className="text-[11px] text-slate-400 font-mono">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Function Breakdown Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Function Picker List */}
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4ADE80] px-1">
            Required Functions
          </span>
          {FUNCTIONS_EXPLANATION.map((fn, idx) => (
            <button
              key={fn.name}
              onClick={() => setSelectedFunc(idx)}
              className={`w-full text-left p-3.5 rounded border transition flex items-center justify-between font-mono ${
                selectedFunc === idx
                  ? "bg-[#1A1A1A] border-l-4 border-l-[#4ADE80] border-[#333] text-white shadow-xl"
                  : "bg-[#111] border-[#262626] text-slate-400 hover:bg-[#161616] hover:text-white"
              }`}
            >
              <div>
                <div className="font-mono text-sm font-black">{fn.name}</div>
                <div className="text-xs text-slate-400 truncate mt-0.5">{fn.purpose}</div>
              </div>
              <ChevronRight
                className={`w-4 h-4 transition-transform ${
                  selectedFunc === idx ? "text-[#4ADE80] translate-x-1" : "text-slate-600"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Right Function Detail Panel */}
        <div className="md:col-span-2 bg-[#111] border-[3px] border-[#262626] rounded-xl p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <span className="font-mono font-black text-lg text-[#4ADE80] uppercase">
                {activeFunc.name}
              </span>
              <span className="text-xs font-mono bg-[#0A0A0A] text-slate-300 border border-[#262626] px-2.5 py-1 rounded">
                {activeFunc.signature}
              </span>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-slate-400 mb-1">
                  Purpose & Behavior
                </h4>
                <p className="text-slate-200 text-sm leading-relaxed">{activeFunc.explanation}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono font-bold tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#4ADE80]" />
                  Key Python Mechanics Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeFunc.keyConcepts.map((concept, i) => (
                    <span
                      key={i}
                      className="bg-[#0A0A0A] text-[#4ADE80] border border-[#262626] px-2.5 py-1 rounded font-mono text-xs font-bold"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#262626] bg-[#0A0A0A] p-3 rounded border border-[#262626]">
            <div className="flex items-start gap-2 text-xs text-slate-300 font-mono">
              <Lightbulb className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
              <span>
                <strong>PEP 8 Standard:</strong> Functions return explicitly typed values (`str`, `bool`, `None`) and follow PEP 8 snake_case conventions with docstrings.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
