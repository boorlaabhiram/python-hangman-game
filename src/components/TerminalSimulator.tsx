import React, { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, Terminal as TerminalIcon, Sparkles, Check, AlertCircle } from "lucide-react";

const WORDS = ["APPLE", "BANANA", "CHERRY", "ORANGE", "GRAPES"];
const MAX_ATTEMPTS = 6;

interface LogEntry {
  id: string;
  type: "header" | "output" | "input" | "success" | "error" | "status";
  text: string;
}

export const TerminalSimulator: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [gameState, setGameState] = useState<"IDLE" | "PLAYING" | "ASK_REPLAY">("IDLE");
  const [secretWord, setSecretWord] = useState("");
  const [correctLetters, setCorrectLetters] = useState<Set<string>>(new Set());
  const [wrongLetters, setWrongLetters] = useState<Set<string>>(new Set());
  const [remainingAttempts, setRemainingAttempts] = useState(MAX_ATTEMPTS);
  const [stats, setStats] = useState({ wins: 0, losses: 0, gamesPlayed: 0 });
  const [autoScroll, setAutoScroll] = useState(true);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoScroll) {
      terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, autoScroll]);

  // Start initial game on mount
  useEffect(() => {
    startNewGame();
  }, []);

  const addLog = (text: string, type: LogEntry["type"] = "output") => {
    setLogs((prev) => [...prev, { id: Math.random().toString(36).slice(2), type, text }]);
  };

  const startNewGame = () => {
    const chosen = WORDS[Math.floor(Math.random() * WORDS.length)];
    setSecretWord(chosen);
    setCorrectLetters(new Set());
    setWrongLetters(new Set());
    setRemainingAttempts(MAX_ATTEMPTS);
    setGameState("PLAYING");

    const newLogs: LogEntry[] = [
      { id: "h1", type: "header", text: "==========================================" },
      { id: "h2", type: "header", text: "        PYTHON HANGMAN GAME" },
      { id: "h3", type: "header", text: "==========================================" },
      { id: "h4", type: "status", text: "Guess the hidden word!" },
    ];

    const initialDisplay = "_ ".repeat(chosen.length).trim();
    newLogs.push(
      { id: "s1", type: "output", text: `Word: ${initialDisplay}` },
      { id: "s2", type: "output", text: "Wrong Letters: None" },
      { id: "s3", type: "output", text: `Remaining Attempts: ${MAX_ATTEMPTS}` }
    );

    setLogs(newLogs);
    setInputValue("");
    setTimeout(() => inputInputRef.current?.focus(), 50);
  };

  const printCurrentStatus = (word: string, correct: Set<string>, wrong: Set<string>, attempts: number) => {
    const hiddenDisplay = word
      .split("")
      .map((char) => (correct.has(char) ? char : "_"))
      .join(" ");

    const wrongList = Array.from(wrong).sort().join(", ");
    const wrongDisplay = wrongList.length > 0 ? wrongList : "None";

    addLog(`Word: ${hiddenDisplay}`, "output");
    addLog(`Wrong Letters: ${wrongDisplay}`, "output");
    addLog(`Remaining Attempts: ${attempts}`, "output");
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawVal = inputValue;
    const trimmedVal = rawVal.trim().toUpperCase();
    setInputValue("");

    if (gameState === "IDLE") {
      startNewGame();
      return;
    }

    if (gameState === "ASK_REPLAY") {
      addLog(`Play Again? (Y/N): ${rawVal}`, "input");

      if (trimmedVal === "Y" || trimmedVal === "YES") {
        startNewGame();
      } else if (trimmedVal === "N" || trimmedVal === "NO") {
        addLog("Thanks for playing Python Hangman! Goodbye! 👋", "status");
        setGameState("IDLE");
      } else {
        addLog("⚠️  Invalid response! Please enter 'Y' for Yes or 'N' for No.", "error");
      }
      return;
    }

    // GAMESTATE === PLAYING
    addLog(`Enter a letter: ${rawVal}`, "input");

    // 1. Length validation
    if (trimmedVal.length !== 1) {
      addLog("⚠️  Invalid input! Please enter exactly one character.", "error");
      return;
    }

    // 2. Alphabetic validation
    if (!/^[A-Z]$/.test(trimmedVal)) {
      addLog("⚠️  Invalid input! Please enter an alphabetic letter (A-Z).", "error");
      return;
    }

    // 3. Duplicate check
    if (correctLetters.has(trimmedVal) || wrongLetters.has(trimmedVal)) {
      addLog(`⚠️  You already guessed '${trimmedVal}'. Try a different letter!`, "error");
      return;
    }

    // Evaluate guess
    if (secretWord.includes(trimmedVal)) {
      const nextCorrect = new Set<string>(correctLetters);
      nextCorrect.add(trimmedVal);
      setCorrectLetters(nextCorrect);
      addLog(`✅ Good guess! '${trimmedVal}' is in the word.`, "success");

      // Check win condition
      const secretSet = new Set<string>(secretWord.split(""));
      const isWin = Array.from(secretSet).every((char) => nextCorrect.has(char));

      if (isWin) {
        const fullDisplay = secretWord.split("").join(" ");
        addLog(`Word: ${fullDisplay}`, "output");
        addLog("🎉 Congratulations!", "success");
        addLog(`You guessed the word: ${secretWord}`, "success");
        setStats((prev) => ({ ...prev, wins: prev.wins + 1, gamesPlayed: prev.gamesPlayed + 1 }));
        setGameState("ASK_REPLAY");
      } else {
        printCurrentStatus(secretWord, nextCorrect, wrongLetters, remainingAttempts);
      }
    } else {
      const nextWrong = new Set<string>(wrongLetters);
      nextWrong.add(trimmedVal);
      const nextAttempts = remainingAttempts - 1;
      setWrongLetters(nextWrong);
      setRemainingAttempts(nextAttempts);

      addLog(`❌ Wrong guess! '${trimmedVal}' is not in the word.`, "error");

      if (nextAttempts <= 0) {
        addLog("❌ Game Over!", "error");
        addLog(`The correct word was: ${secretWord}`, "error");
        setStats((prev) => ({ ...prev, losses: prev.losses + 1, gamesPlayed: prev.gamesPlayed + 1 }));
        setGameState("ASK_REPLAY");
      } else {
        printCurrentStatus(secretWord, correctLetters, nextWrong, nextAttempts);
      }
    }
  };

  const handleVirtualKeyPress = (char: string) => {
    setInputValue(char);
    if (inputInputRef.current) {
      inputInputRef.current.focus();
    }
  };

  return (
    <div className="bg-[#111] border-[3px] border-[#262626] rounded-xl shadow-2xl overflow-hidden font-mono text-sm">
      {/* Visual Game Dashboard: Bold Typography Display */}
      <div className="bg-[#0A0A0A] p-6 border-b border-[#262626]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Secret Word Large Underscores with Revealed Letters */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#4ADE80] font-bold">
              Secret Word Memory Canvas
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center md:justify-start">
              {secretWord.split("").map((char, idx) => {
                const isRevealed = correctLetters.has(char) || remainingAttempts <= 0;
                const isWordGuessed = secretWord.split("").every((c) => correctLetters.has(c));
                
                return (
                  <div
                    key={idx}
                    className={`w-10 h-14 sm:w-14 sm:h-20 border-b-[6px] flex items-center justify-center transition-all ${
                      isRevealed
                        ? "border-[#4ADE80] bg-[#4ADE80]/5"
                        : "border-[#333] bg-[#141414]"
                    }`}
                  >
                    <span
                      className={`text-2xl sm:text-4xl font-black tracking-tighter ${
                        correctLetters.has(char)
                          ? "text-white"
                          : remainingAttempts <= 0
                          ? "text-[#FF4545]"
                          : "text-transparent opacity-0"
                      }`}
                    >
                      {char}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Invalid Letters & Remaining Gauge */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-4 w-full md:w-auto justify-between md:items-end">
            {/* Wrong Guesses */}
            <div className="bg-[#141414] p-3 rounded border border-[#262626] min-w-[180px]">
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#FF4545] font-bold mb-1.5">
                Invalid Memory Blocks ({wrongLetters.size})
              </h4>
              <div className="flex flex-wrap gap-2 min-h-[28px] items-center">
                {wrongLetters.size === 0 ? (
                  <span className="text-xs text-slate-600 italic">None</span>
                ) : (
                  Array.from(wrongLetters)
                    .sort()
                    .map((char) => (
                      <span
                        key={char}
                        className="text-lg font-black text-[#FF4545] line-through bg-[#FF4545]/10 px-1.5 py-0.5 rounded border border-[#FF4545]/20"
                      >
                        {char}
                      </span>
                    ))
                )}
              </div>
            </div>

            {/* Remaining Gauge */}
            <div className="bg-[#141414] p-3 rounded border border-[#262626] min-w-[180px]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  Attempts Left
                </span>
                <span className="text-sm font-black text-white font-mono">
                  0{remainingAttempts} / 0{MAX_ATTEMPTS}
                </span>
              </div>
              <div className="flex gap-1 h-2 w-full">
                {Array.from({ length: MAX_ATTEMPTS }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 transition-all ${
                      i < remainingAttempts ? "bg-[#4ADE80]" : "bg-[#262626]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Header Bar */}
      <div className="bg-[#050505] px-4 py-3 border-b border-[#262626] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#FF4545]/90"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/90"></div>
          <div className="w-3 h-3 rounded-full bg-[#4ADE80]/90"></div>
          <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1.5 font-bold uppercase tracking-wider">
            <TerminalIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
            hangman.py — Python Console Shell
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2 bg-[#111] px-2.5 py-1 rounded border border-[#262626]">
            <span className="text-[#4ADE80] font-black">WINS: {stats.wins}</span>
            <span className="text-slate-700">|</span>
            <span className="text-[#FF4545] font-black">LOSSES: {stats.losses}</span>
          </div>

          <button
            onClick={startNewGame}
            className="flex items-center gap-1 bg-[#1A1A1A] hover:bg-[#222] text-slate-200 px-2.5 py-1 rounded border border-[#333] transition text-xs font-bold uppercase"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#4ADE80]" />
            Restart
          </button>
        </div>
      </div>

      {/* Terminal Output Canvas */}
      <div className="p-4 sm:p-6 h-72 sm:h-80 overflow-y-auto space-y-2 text-slate-200 leading-relaxed bg-[#050505] font-mono text-xs sm:text-sm">
        {logs.map((log) => {
          if (log.type === "header") {
            return (
              <div key={log.id} className="text-[#4ADE80] font-black tracking-widest">
                {log.text}
              </div>
            );
          }
          if (log.type === "input") {
            return (
              <div key={log.id} className="text-sky-400 font-bold flex items-center gap-1.5">
                <span className="text-slate-600">&gt;</span> {log.text}
              </div>
            );
          }
          if (log.type === "success") {
            return (
              <div key={log.id} className="text-[#4ADE80] font-bold">
                {log.text}
              </div>
            );
          }
          if (log.type === "error") {
            return (
              <div key={log.id} className="text-[#FF4545] font-bold">
                {log.text}
              </div>
            );
          }
          if (log.type === "status") {
            return (
              <div key={log.id} className="text-white font-black my-1 uppercase tracking-wider">
                {log.text}
              </div>
            );
          }
          return (
            <div key={log.id} className="text-slate-300">
              {log.text}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Prompt Container with Glowing Accent */}
      <div className="bg-[#0A0A0A] p-4 border-t border-[#262626] space-y-3">
        {/* Input Form */}
        <form onSubmit={handleInputSubmit} className="flex items-center gap-3 bg-[#111] p-3 border border-[#4ADE80]/50 rounded-lg shadow-[0_0_15px_rgba(74,222,128,0.15)]">
          <span className="text-[#4ADE80] font-black text-lg select-none animate-pulse">&gt;</span>
          <span className="text-slate-300 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap">
            {gameState === "ASK_REPLAY" ? "Play Again? (Y/N):" : "Enter Letter:"}
          </span>
          <input
            ref={inputInputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={gameState === "ASK_REPLAY" ? "Y / N" : "e.g. A"}
            maxLength={gameState === "ASK_REPLAY" ? 3 : 1}
            className="flex-1 bg-transparent border-none text-white font-mono text-base font-black focus:outline-none uppercase tracking-widest"
          />
          <button
            type="submit"
            className="bg-[#4ADE80] hover:bg-[#3be073] text-black font-black px-5 py-2 rounded transition text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_10px_rgba(74,222,128,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Submit
          </button>
        </form>

        {/* Quick Letter Palette (A-Z) */}
        {gameState === "PLAYING" && (
          <div className="pt-2 border-t border-[#1C1C1C]">
            <div className="text-[10px] text-slate-500 mb-1.5 font-mono uppercase tracking-widest flex items-center justify-between">
              <span>Quick Alphabet Picker</span>
              <span>Guessed: {correctLetters.size + wrongLetters.size} / 26</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => {
                const isCorrect = correctLetters.has(letter);
                const isWrong = wrongLetters.has(letter);
                const isUsed = isCorrect || isWrong;

                let btnStyle = "bg-[#141414] hover:bg-[#1f1f1f] text-slate-200 border-[#262626]";
                if (isCorrect) {
                  btnStyle = "bg-[#4ADE80]/20 text-[#4ADE80] border-[#4ADE80]/50 font-black cursor-not-allowed";
                } else if (isWrong) {
                  btnStyle = "bg-[#FF4545]/20 text-[#FF4545] border-[#FF4545]/40 line-through cursor-not-allowed";
                }

                return (
                  <button
                    key={letter}
                    disabled={isUsed}
                    onClick={() => handleVirtualKeyPress(letter)}
                    className={`w-7 h-7 text-xs font-mono font-black rounded border transition ${btnStyle}`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
