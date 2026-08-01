import React, { useState } from "react";
import { PYTHON_CODE } from "../data/hangmanData";
import { Copy, Check, Download, FileCode, Search, Code } from "lucide-react";

export const CodeViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleCopy = () => {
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

  const lines = PYTHON_CODE.split("\n");

  return (
    <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl overflow-hidden shadow-2xl">
      {/* Code Header Bar */}
      <div className="bg-[#0A0A0A] px-4 py-3 border-b border-[#262626] flex flex-wrap items-center justify-between gap-3 font-mono">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#4ADE80]" />
          <span className="font-mono font-black text-sm text-white italic">hangman.py</span>
          <span className="text-[10px] bg-[#4ADE80]/10 text-[#4ADE80] border border-[#4ADE80]/30 px-2 py-0.5 rounded font-mono font-bold uppercase">
            Python 3.12 Standard
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Search box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#141414] border border-[#262626] rounded pl-8 pr-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#4ADE80] w-36 sm:w-48"
            />
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-[#1A1A1A] hover:bg-[#222] text-slate-200 px-3 py-1.5 rounded border border-[#333] text-xs font-mono font-bold uppercase transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span className="text-[#4ADE80]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 bg-[#4ADE80] hover:bg-[#3be073] text-black px-3.5 py-1.5 rounded text-xs font-mono font-black uppercase transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Code Display Canvas */}
      <div className="p-4 overflow-x-auto max-h-[580px] bg-[#050505] font-mono text-xs sm:text-sm text-slate-200 leading-relaxed scrollbar-thin scrollbar-thumb-[#262626]">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const matchesSearch =
                searchTerm.trim() !== "" &&
                line.toLowerCase().includes(searchTerm.toLowerCase());

              return (
                <div
                  key={idx}
                  className={`flex items-start hover:bg-[#141414] px-2 rounded ${
                    matchesSearch ? "bg-[#4ADE80]/20 text-[#4ADE80] font-bold" : ""
                  }`}
                >
                  <span className="select-none text-slate-600 w-10 text-right pr-4 shrink-0 font-mono">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre flex-1">{line}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};
