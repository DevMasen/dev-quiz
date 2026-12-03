import React from 'react';

export const Header = ({ phase, selectedLanguage, score, streak, onQuit }) => {
  return (
    <header className="w-full border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-3 sm:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={phase !== 'selection' ? onQuit : undefined}
          className={`flex items-center gap-3 ${phase !== 'selection' ? 'cursor-pointer hover:opacity-85 transition' : ''}`}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/20">
            ⚡
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-tight text-white">DevQuiz</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                PRO
              </span>
            </div>
            <p className="text-xs text-zinc-400">Battle-test your engineering knowledge</p>
          </div>
        </div>

        {/* Dynamic header status */}
        <div className="flex items-center gap-4">
          {phase === 'quiz' && (
            <>
              {streak > 1 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold animate-pulse">
                  <span>🔥</span>
                  <span>{streak} Streak!</span>
                </div>
              )}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-sm">
                <span className="text-zinc-400">Score:</span>
                <span className="font-bold text-indigo-400">{score}</span>
              </div>
              <button
                type="button"
                onClick={onQuit}
                className="text-xs text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-md hover:bg-zinc-800 transition"
              >
                Quit Quiz
              </button>
            </>
          )}

          {phase === 'results' && (
            <button
              type="button"
              onClick={onQuit}
              className="text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition"
            >
              Choose Topic
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
