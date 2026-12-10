import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Eye,
  FileText,
  Flame,
  FolderOpen,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import { ALL_MISSIONS, CHAPTERS } from '../data/curriculum';
import { runCppCode } from '../engine/cppRunner';
import { ExecutionResult, LectureExample, Mission } from '../types';
import { CodeEditor } from './CodeEditor';

interface MissionLabViewProps {
  mission: Mission;
  sandboxExample: LectureExample | null;
  completedIds: string[];
  virtualFiles: Record<string, string>;
  onUpdateVirtualFiles: (files: Record<string, string>) => void;
  onCompleteMission: (mission: Mission) => void;
  onSelectMission: (mission: Mission) => void;
  onBackToRoadmap: () => void;
}

export const MissionLabView: React.FC<MissionLabViewProps> = ({
  mission,
  sandboxExample,
  completedIds,
  virtualFiles,
  onUpdateVirtualFiles,
  onCompleteMission,
  onSelectMission,
  onBackToRoadmap,
}) => {
  const isSandbox = Boolean(sandboxExample);
  const [code, setCode] = useState(sandboxExample ? sandboxExample.code : mission.starterCode);
  const [stdinVal, setStdinVal] = useState(
    sandboxExample?.defaultInput ?? mission.defaultInput ?? ''
  );
  const [leftTab, setLeftTab] = useState<'briefing' | 'files'>('briefing');
  const [selectedFile, setSelectedFile] = useState<string>(Object.keys(virtualFiles)[0] ?? 'Code4H.txt');
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [testResults, setTestResults] = useState<{ description: string; passed: boolean }[]>([]);
  const [justPassed, setJustPassed] = useState(false);

  useEffect(() => {
    setCode(sandboxExample ? sandboxExample.code : mission.starterCode);
    setStdinVal(sandboxExample?.defaultInput ?? mission.defaultInput ?? '');
    setShowHint(false);
    setResult(null);
    setTestResults([]);
    setJustPassed(false);
  }, [mission.id, sandboxExample]);

  const chapter = CHAPTERS.find((c) => c.id === mission.chapterId);
  const missionIdx = ALL_MISSIONS.findIndex((m) => m.id === mission.id);
  const nextMission = missionIdx >= 0 && missionIdx + 1 < ALL_MISSIONS.length ? ALL_MISSIONS[missionIdx + 1] : null;
  const isCompleted = completedIds.includes(mission.id);

  const handleRun = () => {
    const res = runCppCode(code, stdinVal, virtualFiles);
    setResult(res);
    if (res.success) {
      onUpdateVirtualFiles(res.updatedFiles);
    }

    if (!isSandbox && res.success) {
      const evaluated = mission.tests.map((t) => ({
        description: t.description,
        passed: t.check(res.output, code, res.updatedFiles),
      }));
      setTestResults(evaluated);
      const allPassed = evaluated.every((e) => e.passed);
      if (allPassed) {
        setJustPassed(true);
        onCompleteMission(mission);
      } else {
        setJustPassed(false);
      }
    } else if (!isSandbox) {
      setTestResults(mission.tests.map((t) => ({ description: t.description, passed: false })));
      setJustPassed(false);
    }
  };

  const handleLoadSolution = () => {
    setCode(mission.solutionCode);
  };

  const handleReset = () => {
    setCode(sandboxExample ? sandboxExample.code : mission.starterCode);
    setStdinVal(sandboxExample?.defaultInput ?? mission.defaultInput ?? '');
    setResult(null);
    setTestResults([]);
    setJustPassed(false);
  };

  const fileNames = Object.keys(virtualFiles);

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onBackToRoadmap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/10 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Roadmap</span>
          </button>

          <ChevronRight className="h-4 w-4 text-fuchsia-400/40" />

          {isSandbox && sandboxExample ? (
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-pink-500/20 px-2.5 py-1 font-mono text-xs font-bold text-pink-200 ring-1 ring-pink-400/30">
                CODE VAULT SANDBOX
              </span>
              <span className="font-display text-sm font-bold text-white">
                {sandboxExample.filename} — {sandboxExample.title}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-fuchsia-500/20 px-2.5 py-1 font-mono text-xs font-bold text-fuchsia-200 ring-1 ring-fuchsia-400/30">
                {chapter?.tag} · M{mission.number}
              </span>
              <span className="font-display text-sm font-bold text-white sm:text-base">
                {mission.title}
              </span>
              {mission.isBoss && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-rose-500 to-fuchsia-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  <Flame className="h-3 w-3" /> BOSS
                </span>
              )}
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  <CheckCircle2 className="h-3 w-3" /> Cleared
                </span>
              )}
            </div>
          )}
        </div>

        {/* Mission Quick Switcher */}
        {!isSandbox && (
          <div className="flex items-center gap-2">
            <select
              aria-label="Jump to Mission"
              value={mission.id}
              onChange={(e) => {
                const target = ALL_MISSIONS.find((m) => m.id === e.target.value);
                if (target) onSelectMission(target);
              }}
              className="rounded-xl border border-fuchsia-500/25 bg-[#160824] px-3 py-1.5 text-xs font-semibold text-fuchsia-100 outline-none focus:border-fuchsia-400"
            >
              {CHAPTERS.map((ch) => (
                <optgroup key={ch.id} label={`Ch ${ch.id}: ${ch.title}`}>
                  {ch.missions.map((m) => (
                    <option key={m.id} value={m.id}>
                      {completedIds.includes(m.id) ? '✓ ' : ''}
                      Ch{ch.id}.M{m.number} — {m.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Split-Screen Workspace */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* LEFT PANE: Mission Briefing / Concepts / Tests / Virtual FS */}
        <div className="glass-panel flex flex-col rounded-3xl p-5 lg:col-span-5">
          {/* Left Pane Tabs */}
          <div className="mb-4 flex items-center gap-1.5 rounded-2xl border border-fuchsia-500/20 bg-black/30 p-1">
            <button
              onClick={() => setLeftTab('briefing')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                leftTab === 'briefing'
                  ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white shadow'
                  : 'text-fuchsia-200/70 hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{isSandbox ? 'Source Info' : 'Mission Brief'}</span>
            </button>
            <button
              onClick={() => setLeftTab('files')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                leftTab === 'files'
                  ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white shadow'
                  : 'text-fuchsia-200/70 hover:text-white'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              <span>Virtual Files ({fileNames.length})</span>
            </button>
          </div>

          {leftTab === 'briefing' ? (
            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {isSandbox && sandboxExample ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-pink-400/25 bg-pink-500/10 p-4">
                    <div className="font-mono text-xs font-bold text-pink-300">
                      Chapter {sandboxExample.chapter} · {sandboxExample.filename}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-white">
                      {sandboxExample.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fuchsia-100/80">
                      {sandboxExample.description}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-fuchsia-200/65">
                    You are in **Free Experiment Mode**. Edit any line of this textbook program,
                    tweak virtual files or <code className="text-fuchsia-300">cin</code> inputs,
                    and click <strong>Compile &amp; Run</strong> to see live results!
                  </p>
                </div>
              ) : (
                <>
                  {/* Briefing Box */}
                  <div className="rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-4">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-fuchsia-300">
                        {mission.lectureRef}
                      </span>
                      <span className="rounded-lg bg-fuchsia-500/25 px-2 py-0.5 font-mono text-xs font-bold text-pink-200">
                        +{mission.xp} XP · {mission.badgeIcon} {mission.badgeName}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-fuchsia-50/90">{mission.briefing}</p>
                  </div>

                  {/* Key Lecture Concepts */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-fuchsia-300/80">
                      Lecture Key Concepts
                    </h4>
                    {mission.concepts.map((c) => (
                      <div
                        key={c.title}
                        className="rounded-xl border border-fuchsia-500/15 bg-black/30 p-3"
                      >
                        <div className="font-mono text-xs font-bold text-pink-300">{c.title}</div>
                        <p className="mt-0.5 text-xs leading-relaxed text-fuchsia-100/70">
                          {c.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Expected Output Preview */}
                  <div>
                    <h4 className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-fuchsia-300/80">
                      Target Output Preview
                    </h4>
                    <pre className="overflow-x-auto rounded-xl border border-fuchsia-500/20 bg-[#0b0412] p-3 font-mono text-xs text-fuchsia-200/85">
                      {mission.expectedPreview}
                    </pre>
                  </div>

                  {/* Automated Verification Checklist */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-fuchsia-300/80">
                      Mission Verification Checks
                    </h4>
                    {mission.tests.map((t, idx) => {
                      const tr = testResults[idx];
                      return (
                        <div
                          key={t.description}
                          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                            tr
                              ? tr.passed
                                ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                                : 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                              : 'border-fuchsia-500/15 bg-white/5 text-fuchsia-100/75'
                          }`}
                        >
                          {tr ? (
                            tr.passed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                            )
                          ) : (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-fuchsia-400/60" />
                          )}
                          <span>{t.description}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Hint Drawer */}
                  <div>
                    <button
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                    </button>
                    {showHint && (
                      <div className="mt-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
                        {mission.hint}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : (
            /* VIRTUAL FILESYSTEM EDITOR */
            <div className="flex flex-1 flex-col space-y-3">
              <p className="text-xs text-fuchsia-200/70">
                Files used by <code className="text-fuchsia-300">ifstream</code> /{' '}
                <code className="text-fuchsia-300">ofstream</code> in Chapters 4–6. Edit any file
                live or inspect files created by your code!
              </p>
              <div className="flex flex-wrap gap-1.5">
                {fileNames.map((fname) => (
                  <button
                    key={fname}
                    onClick={() => setSelectedFile(fname)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                      selectedFile === fname
                        ? 'bg-fuchsia-500 text-white'
                        : 'border border-fuchsia-500/20 bg-white/5 text-fuchsia-200 hover:bg-fuchsia-500/15'
                    }`}
                  >
                    <FileText className="h-3 w-3" />
                    {fname}
                  </button>
                ))}
              </div>
              <textarea
                value={virtualFiles[selectedFile] ?? ''}
                onChange={(e) =>
                  onUpdateVirtualFiles({ ...virtualFiles, [selectedFile]: e.target.value })
                }
                aria-label="Virtual File Editor"
                className="min-h-[260px] flex-1 rounded-2xl border border-fuchsia-500/25 bg-[#0b0412] p-3.5 font-mono text-xs leading-6 text-fuchsia-100 outline-none focus:border-fuchsia-400"
              />
            </div>
          )}
        </div>

        {/* RIGHT PANE: C++ Code Editor, cin Input & Live Terminal */}
        <div className="flex flex-col space-y-4 lg:col-span-7">
          {/* Editor Card */}
          <div className="glass-panel rounded-3xl p-4 sm:p-5">
            {/* Toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="ml-1 font-mono text-xs font-semibold text-fuchsia-200/80">
                  {isSandbox && sandboxExample ? sandboxExample.filename : `mission_${mission.id}.cpp`}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isSandbox && (
                  <button
                    onClick={handleLoadSolution}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20 hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Solution</span>
                  </button>
                )}

                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-500/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-fuchsia-200/75 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>

                <button
                  onClick={handleRun}
                  className="btn-fuchsia inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isSandbox ? 'Compile & Run' : 'Compile & Verify'}</span>
                </button>
              </div>
            </div>

            {/* Code Editor */}
            <CodeEditor value={code} onChange={setCode} minHeight="330px" />

            {/* Interactive cin / _getche Input Row */}
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-fuchsia-500/20 bg-[#0d0516] px-3 py-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-fuchsia-400">
                cin / stdin:
              </span>
              <input
                type="text"
                value={stdinVal}
                onChange={(e) => setStdinVal(e.target.value)}
                placeholder="Space-separated inputs for cin >> or chars for _getche() (e.g. 3 4 2 6)"
                className="flex-1 bg-transparent font-mono text-xs text-fuchsia-100 placeholder-fuchsia-300/35 outline-none"
              />
            </div>
          </div>

          {/* Victory Banner */}
          {justPassed && !isSandbox && (
            <div className="relative overflow-hidden rounded-2xl border border-emerald-400/45 bg-gradient-to-r from-emerald-950/75 via-fuchsia-950/70 to-pink-950/75 p-4 shadow-lg shadow-fuchsia-900/40">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/25 text-xl ring-1 ring-emerald-400/40">
                    {mission.badgeIcon}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 font-display text-base font-extrabold text-white">
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      <span>Mission Accomplished! +{mission.xp} XP</span>
                    </div>
                    <p className="text-xs text-emerald-200/85">
                      Badge Unlocked: <strong>{mission.badgeName}</strong>
                    </p>
                  </div>
                </div>

                {nextMission && (
                  <button
                    onClick={() => onSelectMission(nextMission)}
                    className="btn-fuchsia inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
                  >
                    <span>Next: {nextMission.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Console Output Card */}
          <div className="glass-panel rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-fuchsia-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-fuchsia-200">
                  Console Output
                </span>
              </div>

              {result && (
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-fuchsia-500/15 px-2 py-0.5 text-fuchsia-300">
                    <Cpu className="h-3 w-3" />
                    Compile {result.compileTimeMs}ms · Run {result.execTimeMs}ms
                  </span>
                  <span
                    className={`rounded-lg px-2 py-0.5 font-bold ${
                      result.success
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {result.success ? 'EXIT 0' : 'ERROR'}
                  </span>
                </div>
              )}
            </div>

            {/* Compile-Link-Go Stage Chips */}
            {result && result.steps.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {result.steps.map((s) => (
                  <span
                    key={s.stage}
                    className="rounded-lg border border-fuchsia-500/20 bg-fuchsia-950/50 px-2 py-1 font-mono text-[10px] text-fuchsia-200/80"
                  >
                    <strong className="text-fuchsia-400">{s.stage}:</strong> {s.detail}
                  </span>
                ))}
              </div>
            )}

            <div className="min-h-[140px] max-h-[260px] overflow-auto rounded-2xl border border-fuchsia-500/20 bg-[#07020b] p-4 font-mono text-xs leading-6">
              {!result ? (
                <div className="text-fuchsia-300/40">
                  // Ready. Click &ldquo;Compile &amp; {isSandbox ? 'Run' : 'Verify'}&rdquo; to
                  execute your C++ program...
                </div>
              ) : result.success ? (
                <pre className="whitespace-pre-wrap text-emerald-300">
                  {result.output || '(Program finished with no console output)'}
                </pre>
              ) : (
                <div className="flex items-start gap-2 text-rose-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <pre className="whitespace-pre-wrap">{result.error}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
