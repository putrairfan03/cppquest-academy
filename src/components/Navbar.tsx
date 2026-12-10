import React from 'react';
import { Award, BookOpen, Code2, Cpu, Map, RotateCcw, Sparkles, Trophy, Archive } from 'lucide-react';
import { ALL_MISSIONS, TOTAL_XP, getRankInfo } from '../data/curriculum';

export type ActiveTab = 'roadmap' | 'lab' | 'vault';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  completedIds: string[];
  xp: number;
  onOpenCheatSheet: () => void;
  onOpenBadges: () => void;
  onOpenCertificate: () => void;
  onResetProgress: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  completedIds,
  xp,
  onOpenCheatSheet,
  onOpenBadges,
  onOpenCertificate,
  onResetProgress,
}) => {
  const rank = getRankInfo(xp);
  const progressPct = Math.min(100, Math.round((xp / TOTAL_XP) * 100));

  return (
    <header className="sticky top-0 z-40 border-b border-fuchsia-500/20 bg-[#0b0412]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {/* Top Row: Brand + Nav Tabs + Utility Pills (wraps cleanly on small screens) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => onTabChange('roadmap')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-pink-500 to-rose-500 shadow-lg shadow-fuchsia-500/35 transition-transform group-hover:scale-105">
              <Cpu className="h-5 w-5 text-white" />
              <span className="absolute -right-1 -top-1 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-300 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-fuchsia-200" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-display text-lg font-extrabold tracking-tight text-white">
                <span>C++Quest</span>
                <span className="rounded-md bg-fuchsia-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-fuchsia-300 ring-1 ring-fuchsia-400/30">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-fuchsia-200/60">
                Numerical &amp; OOP Academy
              </p>
            </div>
          </button>

          {/* Center Navigation Pills */}
          <nav className="flex items-center gap-1 rounded-2xl border border-fuchsia-500/20 bg-[#160824]/90 p-1">
            {(
              [
                { id: 'roadmap', label: 'Roadmap', icon: Map },
                { id: 'lab', label: 'Mission Lab', icon: Code2 },
                { id: 'vault', label: 'Code Vault', icon: Archive },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white shadow-md shadow-fuchsia-500/35'
                      : 'text-fuchsia-200/70 hover:bg-fuchsia-500/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenCheatSheet}
              className="flex items-center gap-1.5 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:border-fuchsia-400/50 hover:bg-fuchsia-500/20 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 text-fuchsia-400" />
              <span>Cheat Sheet</span>
            </button>

            <button
              onClick={onOpenBadges}
              className="flex items-center gap-1.5 rounded-xl border border-pink-400/25 bg-pink-500/10 px-3 py-1.5 text-xs font-semibold text-pink-200 transition hover:border-pink-400/50 hover:bg-pink-500/20 hover:text-white"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-mono">
                {completedIds.length}/{ALL_MISSIONS.length}
              </span>
            </button>

            <button
              onClick={onOpenCertificate}
              className="flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:border-amber-300/60 hover:bg-amber-500/20 hover:text-white"
            >
              <Award className="h-3.5 w-3.5 text-amber-300" />
              <span>Certificate</span>
            </button>

            <div className="hidden items-center gap-1.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>C++ Engine Ready</span>
            </div>

            <button
              onClick={onResetProgress}
              title="Reset Academy Progress"
              className="flex items-center justify-center rounded-xl border border-fuchsia-500/20 bg-white/5 p-1.5 text-fuchsia-300/60 transition hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Slim XP Bar */}
        <div className="mt-2.5 flex flex-wrap items-center gap-3 rounded-xl border border-fuchsia-500/15 bg-[#150723]/80 px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-fuchsia-500/25 to-pink-500/25 px-2 py-0.5 font-mono text-[11px] font-bold text-fuchsia-200 ring-1 ring-fuchsia-400/30">
              <Sparkles className="h-3 w-3 text-fuchsia-400" />
              LV.{rank.level}
            </span>
            <span className="text-xs font-semibold text-fuchsia-100">{rank.title}</span>
          </div>

          <div className="relative h-2 flex-1 min-w-[120px] overflow-hidden rounded-full bg-fuchsia-950/90 ring-1 ring-fuchsia-500/20">
            <div
              className="shimmer-bar relative h-full rounded-full bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-400 transition-all duration-700"
              style={{ width: `${Math.max(progressPct, xp > 0 ? 4 : 0)}%` }}
            />
          </div>

          <div className="font-mono text-[11px] font-semibold text-fuchsia-200/80">
            {xp} <span className="text-fuchsia-400/60">/ {TOTAL_XP} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};
