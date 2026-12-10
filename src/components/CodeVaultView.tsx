import React, { useState } from 'react';
import { Archive, Play, FileCode2, Sparkles } from 'lucide-react';
import { LECTURE_EXAMPLES } from '../data/lectureVault';
import { LectureExample } from '../types';

interface CodeVaultViewProps {
  onOpenExampleInLab: (example: LectureExample) => void;
}

export const CodeVaultView: React.FC<CodeVaultViewProps> = ({ onOpenExampleInLab }) => {
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');

  const filtered =
    chapterFilter === 'all'
      ? LECTURE_EXAMPLES
      : LECTURE_EXAMPLES.filter((e) => e.chapter === chapterFilter);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-500/15 px-3 py-1 text-xs font-semibold text-fuchsia-300 ring-1 ring-fuchsia-400/30">
              <Archive className="h-3.5 w-3.5" />
              <span>Original Lecture Source Archive</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              C++ Lecture Code Vault
            </h2>
            <p className="max-w-2xl text-sm text-fuchsia-100/70">
              Explore, study, and one-click execute the official textbook C++ source files (
              <code className="text-fuchsia-300">Code1A.cpp</code> through{' '}
              <code className="text-fuchsia-300">Code6L.cpp</code>) directly inside the interactive
              Mission Lab.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-xl border border-fuchsia-500/20 bg-[#140720]/90 p-1">
            {(['all', 1, 2, 3, 4, 5, 6] as const).map((ch) => (
              <button
                key={String(ch)}
                onClick={() => setChapterFilter(ch)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  chapterFilter === ch
                    ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white'
                    : 'text-fuchsia-200/70 hover:text-white'
                }`}
              >
                {ch === 'all' ? 'All' : `Ch.${ch}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ex) => (
          <div
            key={ex.id}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-fuchsia-500/15 px-2.5 py-1 font-mono text-xs font-bold text-fuchsia-300 ring-1 ring-fuchsia-400/30">
                  <FileCode2 className="h-3.5 w-3.5" />
                  {ex.filename}
                </span>
                <span className="font-mono text-[11px] font-semibold text-pink-300/80">
                  Chapter {ex.chapter}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white">{ex.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-fuchsia-100/65">{ex.description}</p>

              <pre className="mt-3 max-h-36 overflow-hidden rounded-xl border border-fuchsia-500/20 bg-[#0b0412] p-3 font-mono text-[11px] leading-5 text-fuchsia-200/80">
                {ex.code.split('\n').slice(0, 8).join('\n')}
                {ex.code.split('\n').length > 8 ? '\n...' : ''}
              </pre>
            </div>

            <button
              onClick={() => onOpenExampleInLab(ex)}
              className="btn-fuchsia mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Load &amp; Run in Lab</span>
              <Sparkles className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
