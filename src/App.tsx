import React, { useEffect, useMemo, useState } from 'react';
import { ALL_MISSIONS } from './data/curriculum';
import { INITIAL_VIRTUAL_FILES } from './engine/virtualFs';
import { ActiveTab, Navbar } from './components/Navbar';
import { RoadmapView } from './components/RoadmapView';
import { MissionLabView } from './components/MissionLabView';
import { CodeVaultView } from './components/CodeVaultView';
import { BadgesModal, CheatSheetModal } from './components/Modals';
import { CertificateModal } from './components/CertificateModal';
import { trackEvent } from './utils/analytics';
import { LectureExample, Mission } from './types';

const STORAGE_KEY = 'cppquest_academy_progress_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('roadmap');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [freeExplore, setFreeExplore] = useState<boolean>(true);
  const [activeMission, setActiveMission] = useState<Mission>(ALL_MISSIONS[0]);
  const [sandboxExample, setSandboxExample] = useState<LectureExample | null>(null);
  const [virtualFiles, setVirtualFiles] = useState<Record<string, string>>(INITIAL_VIRTUAL_FILES);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  const xp = useMemo(
    () =>
      ALL_MISSIONS.filter((m) => completedIds.includes(m.id)).reduce(
        (sum, m) => sum + m.xp,
        0
      ),
    [completedIds]
  );

  const handleSelectMission = (mission: Mission) => {
    setSandboxExample(null);
    setActiveMission(mission);
    setActiveTab('lab');
    trackEvent('mission_started', {
      mission_id: mission.id,
      chapter_id: mission.chapterId,
      mission_title: mission.title,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenExampleInLab = (example: LectureExample) => {
    setSandboxExample(example);
    setActiveTab('lab');
    trackEvent('vault_example_opened', {
      filename: example.filename,
      chapter_id: example.chapter,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteMission = (mission: Mission) => {
    setCompletedIds((prev) => {
      if (prev.includes(mission.id)) return prev;
      trackEvent('mission_completed', {
        mission_id: mission.id,
        chapter_id: mission.chapterId,
        xp_earned: mission.xp,
      });
      return [...prev, mission.id];
    });
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all C++Quest Academy XP, completed missions, and virtual files?')) {
      setCompletedIds([]);
      setVirtualFiles(INITIAL_VIRTUAL_FILES);
    }
  };

  return (
    <div className="bg-aurora relative min-h-screen text-[#fdf2f8]">
      {/* Subtle Cyber Grid Overlay */}
      <div className="bg-cyber-grid pointer-events-none fixed inset-0 z-0 opacity-70" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeTab={activeTab}
          onTabChange={(tab) => {
            if (tab === 'lab' && sandboxExample) {
              // keep current sandbox or mission
            }
            setActiveTab(tab);
          }}
          completedIds={completedIds}
          xp={xp}
          onOpenCheatSheet={() => setCheatSheetOpen(true)}
          onOpenBadges={() => setBadgesOpen(true)}
          onOpenCertificate={() => setCertificateOpen(true)}
          onResetProgress={handleResetProgress}
        />

        <main className="flex-1">
          {activeTab === 'roadmap' && (
            <RoadmapView
              completedIds={completedIds}
              xp={xp}
              freeExplore={freeExplore}
              onToggleFreeExplore={() => setFreeExplore((v) => !v)}
              onSelectMission={handleSelectMission}
              onOpenBadges={() => setBadgesOpen(true)}
              onOpenVault={() => setActiveTab('vault')}
            />
          )}

          {activeTab === 'lab' && (
            <MissionLabView
              mission={activeMission}
              sandboxExample={sandboxExample}
              completedIds={completedIds}
              virtualFiles={virtualFiles}
              onUpdateVirtualFiles={setVirtualFiles}
              onCompleteMission={handleCompleteMission}
              onSelectMission={handleSelectMission}
              onBackToRoadmap={() => setActiveTab('roadmap')}
            />
          )}

          {activeTab === 'vault' && (
            <CodeVaultView onOpenExampleInLab={handleOpenExampleInLab} />
          )}
        </main>

        <footer className="mt-12 border-t border-fuchsia-500/15 bg-[#0a0310]/80 py-6 text-center text-xs text-fuchsia-200/50">
          <div className="mx-auto max-w-7xl px-4">
            <span className="font-display font-bold text-fuchsia-300">
              C++Quest: Numerical &amp; OOP Academy
            </span>{' '}
            · Chapters 1–6 Interactive Track · Powered by In-Browser C++ Transpiler &amp; Virtual
            Filesystem
          </div>
        </footer>
      </div>

      <CheatSheetModal open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
      <BadgesModal
        open={badgesOpen}
        onClose={() => setBadgesOpen(false)}
        onOpenCertificate={() => setCertificateOpen(true)}
        completedIds={completedIds}
        xp={xp}
      />
      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
        completedIds={completedIds}
        xp={xp}
      />
    </div>
  );
}
