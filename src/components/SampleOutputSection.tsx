import React, { useState } from "react";
import { SAMPLE_RUNS } from "../data/hangmanData";
import { Terminal, Trophy, XCircle, Copy, Check } from "lucide-react";

export const SampleOutputSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"winning" | "losing">("winning");
  const [copied, setCopied] = useState(false);

  const activeContent =
    activeTab === "winning" ? SAMPLE_RUNS.winningRun : SAMPLE_RUNS.losingRun;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl overflow-hidden shadow-2xl">
      {/* Tab Selector Header */}
      <div className="bg-[#0A0A0A] px-4 py-3 border-b border-[#262626] flex flex-wrap items-center justify-between gap-3 font-mono">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("winning")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold uppercase transition ${
              activeTab === "winning"
                ? "bg-[#4ADE80]/20 text-[#4ADE80] border border-[#4ADE80]/40"
                : "text-slate-400 hover:text-white hover:bg-[#1A1A1A]"
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-[#4ADE80]" />
            Winning Scenario (Victory)
          </button>

          <button
            onClick={() => setActiveTab("losing")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold uppercase transition ${
              activeTab === "losing"
                ? "bg-[#FF4545]/20 text-[#FF4545] border border-[#FF4545]/40"
                : "text-slate-400 hover:text-white hover:bg-[#1A1A1A]"
            }`}
          >
            <XCircle className="w-3.5 h-3.5 text-[#FF4545]" />
            Losing Scenario (Game Over)
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 bg-[#1A1A1A] hover:bg-[#222] text-slate-200 px-3 py-1 rounded border border-[#333] text-xs font-mono font-bold uppercase transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
              <span className="text-[#4ADE80]">Copied Log</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copy Log</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal Display Canvas */}
      <div className="p-4 sm:p-6 bg-[#050505] font-mono text-xs sm:text-sm text-slate-200 leading-relaxed overflow-x-auto max-h-[500px]">
        <pre className="whitespace-pre">{activeContent}</pre>
      </div>
    </div>
  );
};
