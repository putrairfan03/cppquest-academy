import React, { useState } from 'react';
import { Award, BookOpen, Lock, Search, Sparkles, Trophy, X } from 'lucide-react';
import { CHEAT_SHEET } from '../data/cheatSheet';
import { ALL_MISSIONS, TOTAL_XP, getRankInfo } from '../data/curriculum';

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const sections = CHEAT_SHEET.map((sec) => ({
    ...sec,
    items: sec.items.filter(
      (i) =>
        !q ||
        i.syntax.toLowerCase().includes(q) ||
        i.meaning.toLowerCase().includes(q) ||
        sec.title.toLowerCase().includes(q)
    ),
  })).filter((sec) => sec.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="glass-panel flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-fuchsia-400/35">
        <div className="flex items-center justify-between border-b border-fuchsia-500/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-fuchsia-400" />
            <h2 className="font-display text-xl font-extrabold text-white">
              C++ Master Cheat Sheet (Ch 1–6)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-fuchsia-300/70 transition hover:bg-fuchsia-500/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-fuchsia-500/15 px-6 py-3">
          <div className="flex items-center gap-2 rounded-xl border border-fuchsia-500/25 bg-[#0d0516] px-3 py-2">
            <Search className="h-4 w-4 text-fuchsia-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search syntax, printf, virtual, ifstream, new/delete..."
              className="w-full bg-transparent text-xs text-white placeholder-fuchsia-300/40 outline-none"
            />
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {sections.map((sec) => (
            <div key={sec.chapter} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-fuchsia-500/25 px-2 py-0.5 font-mono text-[11px] font-bold text-fuchsia-200">
                  {sec.chapter}
                </span>
                <h3 className="font-display text-sm font-bold text-white">{sec.title}</h3>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {sec.items.map((item) => (
                  <div
                    key={item.syntax}
                    className="rounded-xl border border-fuchsia-500/15 bg-black/35 p-3"
                  >
                    <code className="block font-mono text-xs font-semibold text-pink-300">
                      {item.syntax}
                    </code>
                    <p className="mt-1 text-[11px] text-fuchsia-100/70">{item.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface BadgesModalProps {
  open: boolean;
  onClose: () => void;
  onOpenCertificate: () => void;
  completedIds: string[];
  xp: number;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  open,
  onClose,
  onOpenCertificate,
  completedIds,
  xp,
}) => {
  if (!open) return null;
  const rank = getRankInfo(xp);
  const allCleared = completedIds.length === ALL_MISSIONS.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="glass-panel flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-fuchsia-400/35">
        <div className="flex items-center justify-between border-b border-fuchsia-500/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-amber-300" />
            <div>
              <h2 className="font-display text-xl font-extrabold text-white">
                Trophy &amp; Badge Vault
              </h2>
              <p className="text-xs text-fuchsia-200/70">
                {completedIds.length} / {ALL_MISSIONS.length} Unlocked · Lv.{rank.level} {rank.title}{' '}
                ({xp} / {TOTAL_XP} XP)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-fuchsia-300/70 transition hover:bg-fuchsia-500/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Certificate Banner */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
              allCleared
                ? 'border-amber-400/50 bg-gradient-to-r from-fuchsia-900/60 via-pink-900/50 to-amber-900/40'
                : 'border-fuchsia-500/25 bg-black/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/20 text-amber-300">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-display text-base font-bold text-white">
                  <Sparkles className="h-4 w-4 text-fuchsia-400" />
                  <span>C++Quest Lead Numerical &amp; OOP Engineer Certificate</span>
                </div>
                <p className="text-xs text-fuchsia-200/70">
                  {allCleared
                    ? 'Congratulations! Your verified certificate is ready to download.'
                    : `Complete all ${ALL_MISSIONS.length} missions to verify, or preview & customize yours now.`}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenCertificate();
              }}
              className="btn-fuchsia rounded-xl px-4 py-2 text-xs font-bold text-white"
            >
              {allCleared ? 'Claim Certificate' : 'Preview Certificate'}
            </button>
          </div>

          {/* 24 Badges Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {ALL_MISSIONS.map((m) => {
              const unlocked = completedIds.includes(m.id);
              return (
                <div
                  key={m.id}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition ${
                    unlocked
                      ? 'border-fuchsia-400/45 bg-gradient-to-b from-fuchsia-500/20 to-pink-500/10 shadow-md shadow-fuchsia-950/50'
                      : 'border-fuchsia-500/10 bg-black/30 opacity-45'
                  }`}
                >
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-black/40 text-2xl">
                    {unlocked ? m.badgeIcon : <Lock className="h-4 w-4 text-fuchsia-300/50" />}
                  </div>
                  <div className="font-display text-xs font-bold text-white">{m.badgeName}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-fuchsia-300/70">
                    Ch.{m.chapterId} M{m.number} · +{m.xp} XP
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
