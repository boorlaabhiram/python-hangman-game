import React, { useState } from "react";
import { IMPROVEMENTS } from "../data/hangmanData";
import { TrendingUp, Sparkles, Rocket, Code2, Copy, Check } from "lucide-react";

export const ImprovementsSection: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8 font-mono">
      {IMPROVEMENTS.map((group, groupIdx) => (
        <div key={groupIdx} className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#262626]">
            {groupIdx === 0 ? (
              <TrendingUp className="w-5 h-5 text-[#4ADE80]" />
            ) : (
              <Rocket className="w-5 h-5 text-[#4ADE80]" />
            )}
            <h3 className="font-black text-xl text-white uppercase italic tracking-tight">{group.level}</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {group.features.map((feature, featureIdx) => {
              const codeId = `${groupIdx}-${featureIdx}`;

              return (
                <div
                  key={featureIdx}
                  className="bg-[#111] border-[3px] border-[#262626] rounded-xl p-5 flex flex-col justify-between hover:border-[#333] transition shadow-2xl"
                >
                  <div>
                    <h4 className="font-black text-sm text-white flex items-center gap-2 mb-2 uppercase tracking-wide">
                      <Sparkles className="w-4 h-4 text-[#4ADE80] shrink-0" />
                      {feature.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4">
                      {feature.description}
                    </p>
                  </div>

                  <div className="bg-[#050505] border border-[#262626] rounded overflow-hidden">
                    <div className="px-3 py-2 bg-[#0A0A0A] border-b border-[#262626] flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-[#4ADE80] uppercase tracking-widest">
                        Python Implementation
                      </span>
                      <button
                        onClick={() => handleCopyCode(feature.codeSnippet, codeId)}
                        className="text-slate-400 hover:text-white p-1 rounded transition"
                        title="Copy Code"
                      >
                        {copiedIndex === codeId ? (
                          <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="p-3 font-mono text-xs text-[#4ADE80] overflow-x-auto max-h-48 scrollbar-thin scrollbar-thumb-[#262626]">
                      <pre>{feature.codeSnippet}</pre>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
