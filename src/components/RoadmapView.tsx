import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Flame,
  Lock,
  Play,
  Sparkles,
  Terminal,
  Trophy,
  Unlock,
  Zap,
} from 'lucide-react';
import { ALL_MISSIONS, CHAPTERS, TOTAL_XP, getRankInfo } from '../data/curriculum';
import { Mission } from '../types';

interface RoadmapViewProps {
  completedIds: string[];
  xp: number;
  freeExplore: boolean;
  onToggleFreeExplore: () => void;
  onSelectMission: (mission: Mission) => void;
  onOpenBadges: () => void;
  onOpenVault: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  completedIds,
  xp,
  freeExplore,
  onToggleFreeExplore,
  onSelectMission,
  onOpenBadges,
  onOpenVault,
}) => {
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<number | 'all'>('all');
  const rank = getRankInfo(xp);

  const nextMission =
    ALL_MISSIONS.find((m) => !completedIds.includes(m.id)) ?? ALL_MISSIONS[0];

  const isMissionUnlocked = (mission: Mission): boolean => {
    if (freeExplore) return true;
    const globalIdx = ALL_MISSIONS.findIndex((m) => m.id === mission.id);
    if (globalIdx <= 0) return true;
    return completedIds.includes(ALL_MISSIONS[globalIdx - 1].id);
  };

  const visibleChapters =
    selectedChapterFilter === 'all'
      ? CHAPTERS
      : CHAPTERS.filter((c) => c.id === selectedChapterFilter);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:py-10">
      {/* WOW BENTO HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-fuchsia-400/25 bg-gradient-to-br from-[#230936]/90 via-[#140620]/95 to-[#1f0629]/90 p-6 shadow-2xl shadow-fuchsia-950/60 sm:p-10">
        {/* Ambient Decorative Glows */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-500/25 blur-3xl animate-pulse-glow" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-pink-600/20 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Copy */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-3.5 py-1.5 text-xs font-semibold text-fuchsia-200">
              <span className="h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
              <span>Complete 6-Chapter C++ Track</span>
              <span className="text-fuchsia-400/60">•</span>
              <span className="text-pink-200">Numerical Computing &amp; OOP</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Master{' '}
              <span className="text-gradient-fuchsia">C++, Numerical Arrays</span>{' '}
              &amp; Object-Oriented Design
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-fuchsia-100/75 sm:text-base">
              Turn your 6 lecture chapters into interactive C++ missions right in your browser.
              Compile <code className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-200">cout</code>{' '}
              streams, master <code className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-200">new/delete</code>{' '}
              heap pointers, solve the Bisection Root-Finder, and unlock{' '}
              <code className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-200">virtual</code>{' '}
              polymorphism.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onSelectMission(nextMission)}
                className="btn-fuchsia inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>
                  {completedIds.length === 0
                    ? 'Start Chapter 1 • Mission 1'
                    : `Continue: Ch ${nextMission.chapterId} • M${nextMission.number}`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onOpenBadges}
                className="inline-flex items-center gap-2 rounded-2xl border border-fuchsia-400/30 bg-fuchsia-500/10 px-5 py-3 text-sm font-semibold text-fuchsia-100 transition hover:border-fuchsia-400/60 hover:bg-fuchsia-500/20"
              >
                <Trophy className="h-4 w-4 text-amber-300" />
                <span>Earned Badges</span>
              </button>

              <button
                onClick={onOpenVault}
                className="inline-flex items-center gap-2 rounded-2xl border border-pink-400/25 bg-white/5 px-5 py-3 text-sm font-semibold text-pink-100 transition hover:border-pink-400/50 hover:bg-pink-500/15"
              >
                <Code2 className="h-4 w-4 text-pink-400" />
                <span>Lecture Code Vault</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Visual: Chapter 1.2 Compile-Link-Go Neon Pipeline */}
          <div className="lg:col-span-5">
            <div className="glass-panel animate-float relative rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between border-b border-fuchsia-500/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-fuchsia-400" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-fuchsia-200">
                    Compile · Link · Go Pipeline
                  </span>
                </div>
                <span className="rounded-full bg-fuchsia-500/20 px-2 py-0.5 font-mono text-[10px] text-fuchsia-300">
                  Ch 1.2 Live
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    file: 'MyCode.cpp',
                    sub: '+ <iostream>, <fstream>, #define',
                    badge: 'SOURCE',
                    color: 'from-fuchsia-500/25 to-pink-500/10 border-fuchsia-400/35',
                  },
                  {
                    file: 'MyCode.obj',
                    sub: 'Compiled machine object + structs/classes',
                    badge: 'COMPILER',
                    color: 'from-pink-500/25 to-rose-500/10 border-pink-400/35',
                  },
                  {
                    file: 'MyCode.exe',
                    sub: 'Linked with math & virtual FS runtime',
                    badge: 'LINKER',
                    color: 'from-rose-500/25 to-fuchsia-500/15 border-rose-400/40',
                  },
                ].map((stage, i) => (
                  <div key={stage.file}>
                    <div
                      className={`flex items-center justify-between rounded-xl border bg-gradient-to-r p-3 ${stage.color}`}
                    >
                      <div>
                        <div className="font-mono text-sm font-bold text-white">
                          {stage.file}
                        </div>
                        <div className="text-[11px] text-fuchsia-100/70">{stage.sub}</div>
                      </div>
                      <span className="rounded-lg bg-black/40 px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-fuchsia-300 ring-1 ring-fuchsia-400/30">
                        {stage.badge}
                      </span>
                    </div>
                    {i < 2 && (
                      <div className="my-1 flex justify-center">
                        <div className="h-3 w-0.5 bg-gradient-to-b from-fuchsia-400 to-pink-500" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Summary KPI Tiles */}
        <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Current Rank', value: `Lv.${rank.level} ${rank.title}`, icon: Sparkles, accent: 'text-fuchsia-400' },
            { label: 'Total XP Earned', value: `${xp} / ${TOTAL_XP} XP`, icon: Zap, accent: 'text-pink-400' },
            { label: 'Missions Cleared', value: `${completedIds.length} / ${ALL_MISSIONS.length}`, icon: Cpu, accent: 'text-rose-400' },
            { label: 'Badges Unlocked', value: `${completedIds.length} / ${ALL_MISSIONS.length}`, icon: Award, accent: 'text-amber-300' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-fuchsia-500/20 bg-black/30 p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-fuchsia-200/60">
                  <Icon className={`h-3.5 w-3.5 ${stat.accent}`} />
                  <span>{stat.label}</span>
                </div>
                <div className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ROADMAP CONTROLS & CHAPTER FILTER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Academy Course Roadmap
          </h2>
          <p className="text-sm text-fuchsia-200/65">
            6 lecture chapters · 24 hands-on C++ coding missions &amp; boss fights
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Free Explore Toggle */}
          <button
            onClick={onToggleFreeExplore}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              freeExplore
                ? 'border-fuchsia-400/60 bg-fuchsia-500/25 text-fuchsia-100 shadow-sm shadow-fuchsia-500/30'
                : 'border-fuchsia-500/20 bg-white/5 text-fuchsia-200/70 hover:bg-fuchsia-500/10'
            }`}
            title="Unlock all 24 missions immediately to jump to any chapter"
          >
            {freeExplore ? (
              <Unlock className="h-3.5 w-3.5 text-fuchsia-300" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-fuchsia-300/70" />
            )}
            <span>{freeExplore ? 'Free Explore: ON' : 'Unlock All Chapters'}</span>
          </button>

          {/* Chapter Filter Pills */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-fuchsia-500/20 bg-[#140720]/90 p-1">
            <button
              onClick={() => setSelectedChapterFilter('all')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                selectedChapterFilter === 'all'
                  ? 'bg-fuchsia-500 text-white'
                  : 'text-fuchsia-200/70 hover:text-white'
              }`}
            >
              All
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setSelectedChapterFilter(ch.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  selectedChapterFilter === ch.id
                    ? 'bg-fuchsia-500 text-white'
                    : 'text-fuchsia-200/70 hover:text-white'
                }`}
              >
                Ch.{ch.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 6 CHAPTER SECTIONS */}
      <div className="space-y-7">
        {visibleChapters.map((chapter) => {
          const doneCount = chapter.missions.filter((m) => completedIds.includes(m.id)).length;
          const pct = Math.round((doneCount / chapter.missions.length) * 100);

          return (
            <section
              key={chapter.id}
              className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-7"
            >
              {/* Subtle left accent bar */}
              <div
                className="absolute inset-y-0 left-0 w-1.5"
                style={{
                  background: `linear-gradient(180deg, ${chapter.accentFrom}, ${chapter.accentTo})`,
                }}
              />

              {/* Chapter Header */}
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4 pl-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-lg px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-white"
                      style={{
                        background: `linear-gradient(135deg, ${chapter.accentFrom}, ${chapter.accentTo})`,
                      }}
                    >
                      {chapter.tag}
                    </span>
                    <span className="text-xs font-semibold text-fuchsia-300/80">
                      {chapter.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="max-w-3xl text-xs leading-relaxed text-fuchsia-100/65 sm:text-sm">
                    {chapter.description}
                  </p>
                </div>

                {/* Chapter Progress Pill */}
                <div className="flex flex-col items-end gap-1.5">
                  <span className="font-mono text-xs font-bold text-fuchsia-200">
                    {doneCount} / {chapter.missions.length} Completed
                  </span>
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-fuchsia-950/90 ring-1 ring-fuchsia-500/25">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${chapter.accentFrom}, ${chapter.accentTo})`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 4 Missions Grid */}
              <div className="grid gap-3.5 pl-2 sm:grid-cols-2 lg:grid-cols-4">
                {chapter.missions.map((mission) => {
                  const completed = completedIds.includes(mission.id);
                  const unlocked = isMissionUnlocked(mission);

                  return (
                    <button
                      key={mission.id}
                      disabled={!unlocked}
                      onClick={() => onSelectMission(mission)}
                      className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        completed
                          ? 'border-emerald-400/40 bg-emerald-950/20 hover:border-emerald-400/70'
                          : mission.isBoss && unlocked
                          ? 'glass-panel-hover border-rose-400/45 bg-gradient-to-br from-fuchsia-950/70 via-[#1f082b] to-rose-950/50'
                          : unlocked
                          ? 'glass-panel-hover border-fuchsia-400/30 bg-[#1a0929]/85'
                          : 'cursor-not-allowed border-fuchsia-500/10 bg-[#100519]/60 opacity-55'
                      }`}
                    >
                      <div>
                        {/* Card Top Row */}
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                              mission.isBoss
                                ? 'bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white shadow-sm shadow-rose-500/40'
                                : 'bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/25'
                            }`}
                          >
                            {mission.isBoss && <Flame className="h-3 w-3" />}
                            {mission.isBoss ? 'BOSS FIGHT' : `M${mission.number}`}
                          </span>

                          <span className="font-mono text-xs font-bold text-pink-300">
                            +{mission.xp} XP
                          </span>
                        </div>

                        <h4 className="font-display text-base font-bold text-white group-hover:text-fuchsia-200">
                          {mission.title}
                        </h4>
                        <p className="mt-1 text-xs text-fuchsia-200/65">{mission.subtitle}</p>
                        <div className="mt-2 font-mono text-[10px] text-fuchsia-300/50">
                          {mission.lectureRef}
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="mt-4 flex items-center justify-between border-t border-fuchsia-500/15 pt-3 text-xs font-semibold">
                        {completed ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-300">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Cleared • Replay</span>
                          </span>
                        ) : unlocked ? (
                          <span className="inline-flex items-center gap-1.5 text-fuchsia-300 group-hover:text-white">
                            <span>Launch Mission</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-fuchsia-300/45">
                            <Lock className="h-3.5 w-3.5" />
                            <span>Locked</span>
                          </span>
                        )}
                        <span className="text-base" title={mission.badgeName}>
                          {mission.badgeIcon}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
