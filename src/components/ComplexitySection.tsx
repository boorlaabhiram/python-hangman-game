import React from "react";
import { COMPLEXITY_ANALYSIS } from "../data/hangmanData";
import { Gauge, Cpu, HardDrive, Zap } from "lucide-react";

export const ComplexitySection: React.FC = () => {
  return (
    <div className="space-y-6 font-mono">
      {/* Header Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl p-5 flex items-start gap-4 shadow-xl">
          <div className="p-3 bg-[#0A0A0A] border border-[#4ADE80]/40 rounded text-[#4ADE80]">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-[#4ADE80] font-bold">
              Overall Time Complexity
            </div>
            <div className="text-2xl font-black font-mono text-white mt-0.5">
              O(K × N) <span className="text-xs text-slate-400 font-mono font-normal">(Practically O(1))</span>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-sans">
              Where K is maximum guess attempts (≤ 26 unique English alphabet letters) and N is the secret word length (5-10 characters).
            </p>
          </div>
        </div>

        <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl p-5 flex items-start gap-4 shadow-xl">
          <div className="p-3 bg-[#0A0A0A] border border-[#4ADE80]/40 rounded text-[#4ADE80]">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-[#4ADE80] font-bold">
              Overall Space Complexity
            </div>
            <div className="text-2xl font-black font-mono text-white mt-0.5">
              O(N + U) <span className="text-xs text-slate-400 font-mono font-normal">(Bounded O(1))</span>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-sans">
              Where U is alphabet size (|U| ≤ 26) stored in sets, and N is word length for list representations.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Complexity Table */}
        <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl overflow-hidden shadow-2xl">
          <div className="bg-[#0A0A0A] px-5 py-3.5 border-b border-[#262626] flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#4ADE80]" />
            <h4 className="font-black text-sm uppercase text-white tracking-wider">Time Complexity Breakdown</h4>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#050505] text-[#4ADE80] font-mono uppercase text-[10px] tracking-widest border-b border-[#262626]">
                <tr>
                  <th className="p-2.5">Operation / Function</th>
                  <th className="p-2.5">Big-O</th>
                  <th className="p-2.5">Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262626]">
                {COMPLEXITY_ANALYSIS.timeComplexity.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#1A1A1A]">
                    <td className="p-2.5 font-bold text-white">{row.operation}</td>
                    <td className="p-2.5 font-mono font-black text-[#4ADE80]">{row.complexity}</td>
                    <td className="p-2.5 text-slate-400 font-sans leading-normal">{row.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Space Complexity Table */}
        <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl overflow-hidden shadow-2xl">
          <div className="bg-[#0A0A0A] px-5 py-3.5 border-b border-[#262626] flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-[#4ADE80]" />
            <h4 className="font-black text-sm uppercase text-white tracking-wider">Space Complexity Breakdown</h4>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#050505] text-[#4ADE80] font-mono uppercase text-[10px] tracking-widest border-b border-[#262626]">
                <tr>
                  <th className="p-2.5">Data Structure</th>
                  <th className="p-2.5">Big-O</th>
                  <th className="p-2.5">Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262626]">
                {COMPLEXITY_ANALYSIS.spaceComplexity.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#1A1A1A]">
                    <td className="p-2.5 font-bold text-white">{row.dataStructure}</td>
                    <td className="p-2.5 font-mono font-black text-[#4ADE80]">{row.complexity}</td>
                    <td className="p-2.5 text-slate-400 font-sans leading-normal">{row.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
