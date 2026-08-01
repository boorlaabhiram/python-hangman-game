import React, { useState } from "react";
import { INTERVIEW_QUESTIONS } from "../data/hangmanData";
import { HelpCircle, ChevronDown, ChevronUp, Code, Filter } from "lucide-react";

export const InterviewQuestions: React.FC = () => {
  const [openIds, setOpenIds] = useState<number[]>([1, 2]);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = ["ALL", "Data Structures", "Input & Validation", "Python Concepts"];

  const toggleQuestion = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredQuestions =
    selectedCategory === "ALL"
      ? INTERVIEW_QUESTIONS
      : INTERVIEW_QUESTIONS.filter((q) => q.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-2 font-mono">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 mr-2">
          <Filter className="w-3.5 h-3.5 text-[#4ADE80]" />
          Filter Topic:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded text-xs font-bold uppercase transition ${
              selectedCategory === cat
                ? "bg-[#4ADE80] text-black shadow-md shadow-[#4ADE80]/20"
                : "bg-[#111] text-slate-400 hover:text-white border border-[#262626]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Questions Accordion */}
      <div className="space-y-3 font-mono">
        {filteredQuestions.map((q) => {
          const isOpen = openIds.includes(q.id);

          return (
            <div
              key={q.id}
              className="bg-[#111] border-[3px] border-[#262626] rounded-xl overflow-hidden transition shadow-xl"
            >
              <button
                onClick={() => toggleQuestion(q.id)}
                className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[#161616] transition"
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-[#0A0A0A] border border-[#4ADE80]/40 text-[#4ADE80] rounded shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#4ADE80] uppercase bg-[#0A0A0A] px-2 py-0.5 rounded border border-[#262626] mr-2">
                      {q.category}
                    </span>
                    <h4 className="font-black text-white text-sm sm:text-base mt-2 tracking-tight">
                      {q.question}
                    </h4>
                  </div>
                </div>

                <div className="text-slate-500 hover:text-white p-1">
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[#4ADE80]" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 text-slate-300 text-xs sm:text-sm border-t border-[#262626] leading-relaxed space-y-3 bg-[#0A0A0A] font-sans">
                  <p className="whitespace-pre-line">{q.answer}</p>

                  {q.codeSnippet && (
                    <div className="mt-3 bg-[#050505] border border-[#262626] rounded p-3 font-mono text-xs text-[#4ADE80] overflow-x-auto">
                      <pre>{q.codeSnippet}</pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
