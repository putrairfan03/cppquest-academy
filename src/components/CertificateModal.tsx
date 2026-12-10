import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Download, Printer, Sparkles, User, X } from 'lucide-react';
import { ALL_MISSIONS, TOTAL_XP, getRankInfo } from '../data/curriculum';
import { trackEvent } from '../utils/analytics';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  completedIds: string[];
  xp: number;
}

const NAME_STORAGE_KEY = 'cppquest_student_name_v1';

function generateCertId(name: string, count: number): string {
  const seed = `${name.trim().toUpperCase()}-${count}-CPPQ`;
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  const hex = hash.toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
  return `CPPQ-${new Date().getFullYear()}-${hex}`;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  open,
  onClose,
  completedIds,
  xp,
}) => {
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem(NAME_STORAGE_KEY) || 'Putra Irfan';
    } catch {
      return 'Putra Irfan';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NAME_STORAGE_KEY, studentName);
    } catch {
      // ignore
    }
  }, [studentName]);

  const rank = getRankInfo(xp);
  const allCleared = completedIds.length >= ALL_MISSIONS.length;
  const displayName = studentName.trim() || 'C++Quest Scholar';
  const dateStr = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    []
  );
  const certId = useMemo(
    () => generateCertId(displayName, completedIds.length),
    [displayName, completedIds.length]
  );

  if (!open) return null;

  const handleDownloadPng = () => {
    const W = 1600;
    const H = 1130;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Deep Obsidian-Plum Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#0b0312');
    bgGrad.addColorStop(0.5, '#180624');
    bgGrad.addColorStop(1, '#0d0315');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Ambient Fuchsia & Rose Aurora Glows
    const glow1 = ctx.createRadialGradient(260, 180, 20, 260, 180, 520);
    glow1.addColorStop(0, 'rgba(217, 70, 239, 0.28)');
    glow1.addColorStop(1, 'rgba(217, 70, 239, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W - 240, H - 180, 20, W - 240, H - 180, 520);
    glow2.addColorStop(0, 'rgba(236, 72, 153, 0.25)');
    glow2.addColorStop(1, 'rgba(236, 72, 153, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // 3. Double Luxury Border (Fuchsia-Rose Outer + Champagne Gold Inner)
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    borderGrad.addColorStop(0, '#e879f9');
    borderGrad.addColorStop(0.5, '#ec4899');
    borderGrad.addColorStop(1, '#fbbf24');
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 6;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    // Corner Accents
    const corners = [
      [62, 62, 1, 1],
      [W - 62, 62, -1, 1],
      [62, H - 62, 1, -1],
      [W - 62, H - 62, -1, -1],
    ];
    ctx.strokeStyle = '#f0abfc';
    ctx.lineWidth = 4;
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 42);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * 42, cy);
      ctx.stroke();
    }

    // 4. Header Emblem & Academy Name
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f0abfc';
    ctx.font = '700 22px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('C++QUEST · NUMERICAL & OOP ACADEMY', W / 2, 145);

    // Pill Status Badge
    const pillText = allCleared
      ? 'OFFICIAL VERIFIED CERTIFICATE OF COMPLETION'
      : `ACADEMY PROGRESS CERTIFICATE · ${completedIds.length} / ${ALL_MISSIONS.length} MISSIONS`;
    ctx.fillStyle = allCleared ? 'rgba(52, 211, 153, 0.18)' : 'rgba(236, 72, 153, 0.2)';
    const pillW = 640;
    ctx.beginPath();
    ctx.roundRect(W / 2 - pillW / 2, 175, pillW, 42, 21);
    ctx.fill();
    ctx.strokeStyle = allCleared ? 'rgba(52, 211, 153, 0.55)' : 'rgba(244, 114, 182, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = allCleared ? '#6ee7b7' : '#fbcfe8';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText(pillText, W / 2, 202);

    // 5. Main Title
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 62px "Space Grotesk", sans-serif';
    ctx.fillText('Certificate of Mastery', W / 2, 305);

    ctx.fillStyle = 'rgba(253, 242, 248, 0.7)';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('THIS CERTIFIES THAT', W / 2, 370);

    // 6. Student Name in Fuchsia-to-Gold Gradient
    const nameGrad = ctx.createLinearGradient(W / 2 - 360, 0, W / 2 + 360, 0);
    nameGrad.addColorStop(0, '#fdf4ff');
    nameGrad.addColorStop(0.35, '#f0abfc');
    nameGrad.addColorStop(0.7, '#f472b6');
    nameGrad.addColorStop(1, '#fcd34d');
    ctx.fillStyle = nameGrad;
    ctx.font = '700 76px "Space Grotesk", sans-serif';
    ctx.fillText(displayName, W / 2, 470);

    // Divider under name
    const divGrad = ctx.createLinearGradient(W / 2 - 320, 0, W / 2 + 320, 0);
    divGrad.addColorStop(0, 'rgba(232, 121, 249, 0)');
    divGrad.addColorStop(0.5, 'rgba(236, 72, 153, 0.9)');
    divGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 320, 505);
    ctx.lineTo(W / 2 + 320, 505);
    ctx.stroke();

    // 7. Achievement Copy
    ctx.fillStyle = 'rgba(253, 242, 248, 0.85)';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      'has demonstrated proficiency in C++ Programming, Numerical Computing & Object-Oriented Design',
      W / 2,
      570
    );
    ctx.fillStyle = 'rgba(240, 171, 252, 0.78)';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(
      'Chapters 1–6: Streams · Math & printf · Loops & Branching · Arrays & File I/O · Structs & Bisection · OOP & Polymorphism',
      W / 2,
      618
    );

    // 8. 3 Stats Cards
    const stats = [
      { label: 'ACADEMY RANK', val: `Lv.${rank.level} ${rank.title}` },
      { label: 'EXPERIENCE EARNED', val: `${xp} / ${TOTAL_XP} XP` },
      { label: 'MISSIONS CLEARED', val: `${completedIds.length} / ${ALL_MISSIONS.length}` },
    ];
    const cardW = 360;
    const cardH = 110;
    const gap = 36;
    const startX = W / 2 - (cardW * 3 + gap * 2) / 2;
    stats.forEach((st, idx) => {
      const x = startX + idx * (cardW + gap);
      const y = 685;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 18);
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 121, 249, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(240, 171, 252, 0.7)';
      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.fillText(st.label, x + cardW / 2, y + 40);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 26px "Space Grotesk", sans-serif';
      ctx.fillText(st.val, x + cardW / 2, y + 80);
    });

    // 9. Footer Signatures & Verification ID
    ctx.strokeStyle = 'rgba(232, 121, 249, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(180, 955);
    ctx.lineTo(540, 955);
    ctx.moveTo(W - 540, 955);
    ctx.lineTo(W - 180, 955);
    ctx.stroke();

    ctx.fillStyle = '#fdf4ff';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText(dateStr, 360, 938);
    ctx.fillStyle = 'rgba(240, 171, 252, 0.65)';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('DATE ISSUED', 360, 985);

    ctx.fillStyle = '#fcd34d';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('C++Quest Academy Director', W - 360, 938);
    ctx.fillStyle = 'rgba(240, 171, 252, 0.65)';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('LEAD NUMERICAL & OOP TRACK', W - 360, 985);

    // Center Gold Seal
    ctx.beginPath();
    ctx.arc(W / 2, 945, 52, 0, Math.PI * 2);
    const sealGrad = ctx.createLinearGradient(W / 2 - 52, 893, W / 2 + 52, 997);
    sealGrad.addColorStop(0, '#d946ef');
    sealGrad.addColorStop(0.5, '#ec4899');
    sealGrad.addColorStop(1, '#fbbf24');
    ctx.fillStyle = sealGrad;
    ctx.fill();
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 24px "Space Grotesk", sans-serif';
    ctx.fillText('C++', W / 2, 954);

    // Verification ID at bottom
    ctx.fillStyle = 'rgba(240, 171, 252, 0.5)';
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText(`VERIFICATION ID: ${certId}`, W / 2, 1055);

    // Trigger PNG Download
    const link = document.createElement('a');
    const safeName = displayName.replace(/[^a-zA-Z0-9_-]+/g, '_');
    link.download = `CppQuest_Certificate_${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    trackEvent('certificate_downloaded', {
      missions_completed: completedIds.length,
      xp,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="glass-panel flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-fuchsia-400/35">
        {/* Modal Header */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-fuchsia-500/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-amber-300" />
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Academy Certificate of Mastery
              </h2>
              <p className="text-xs text-fuchsia-200/70">
                Customize your name, download high-res PNG, or print / save as PDF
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

        {/* Controls Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-fuchsia-500/15 bg-black/25 px-6 py-3">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-fuchsia-500/25 bg-[#0d0516] px-3 py-2 min-w-[220px]">
            <User className="h-4 w-4 text-fuchsia-400" />
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter your full name for the certificate..."
              maxLength={48}
              className="w-full bg-transparent text-sm font-medium text-white placeholder-fuchsia-300/40 outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPng}
              className="btn-fuchsia inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PNG</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/30 bg-fuchsia-500/15 px-4 py-2 text-xs font-semibold text-fuchsia-100 transition hover:bg-fuchsia-500/25"
            >
              <Printer className="h-3.5 w-3.5 text-pink-300" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Live Certificate Preview */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div
            id="printable-certificate"
            className="relative mx-auto overflow-hidden rounded-2xl border-2 border-fuchsia-400/50 bg-gradient-to-br from-[#12041d] via-[#1c072b] to-[#0f0318] p-6 text-center shadow-2xl shadow-fuchsia-950/80 sm:p-10"
          >
            {/* Inner Gold Hairline Frame */}
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-amber-300/35" />

            {/* Decorative Ambient Blobs */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-fuchsia-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-pink-500/20 blur-3xl" />

            <div className="relative z-10 space-y-5">
              {/* Top Academy Title */}
              <div className="space-y-2">
                <div className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-300">
                  C++Quest · Numerical &amp; OOP Academy
                </div>

                <div className="flex justify-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold ${
                      allCleared
                        ? 'border border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                        : 'border border-pink-400/45 bg-pink-500/15 text-pink-200'
                    }`}
                  >
                    {allCleared ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        OFFICIAL VERIFIED CERTIFICATE
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        PREVIEW · {completedIds.length} / {ALL_MISSIONS.length} MISSIONS CLEARED
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Certificate Heading */}
              <div>
                <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  Certificate of Mastery
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-200/60">
                  This certifies that
                </p>
              </div>

              {/* Student Name */}
              <div className="py-1">
                <div className="bg-gradient-to-r from-fuchsia-100 via-fuchsia-300 to-amber-200 bg-clip-text font-display text-3xl font-bold text-transparent sm:text-5xl">
                  {displayName}
                </div>
                <div className="mx-auto mt-3 h-0.5 w-64 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              </div>

              {/* Description */}
              <div className="mx-auto max-w-2xl space-y-1.5">
                <p className="text-sm text-fuchsia-50/90">
                  has demonstrated proficiency in{' '}
                  <strong>C++ Programming, Numerical Computing &amp; Object-Oriented Design</strong>
                </p>
                <p className="font-mono text-[11px] text-fuchsia-300/75">
                  Chapters 1–6 · Streams · Math &amp; printf · Loops &amp; Branching · Arrays &amp;
                  File I/O · Structs &amp; Bisection · OOP &amp; Virtual Polymorphism
                </p>
              </div>

              {/* 3 Stats Pills */}
              <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2.5 pt-2">
                <div className="rounded-xl border border-fuchsia-500/25 bg-white/5 p-3">
                  <div className="font-mono text-[10px] font-bold text-fuchsia-300/70">RANK</div>
                  <div className="mt-0.5 font-display text-sm font-bold text-white">
                    Lv.{rank.level} {rank.title}
                  </div>
                </div>
                <div className="rounded-xl border border-fuchsia-500/25 bg-white/5 p-3">
                  <div className="font-mono text-[10px] font-bold text-fuchsia-300/70">
                    TOTAL XP
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-white">
                    {xp} / {TOTAL_XP} XP
                  </div>
                </div>
                <div className="rounded-xl border border-fuchsia-500/25 bg-white/5 p-3">
                  <div className="font-mono text-[10px] font-bold text-fuchsia-300/70">
                    MISSIONS
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-white">
                    {completedIds.length} / {ALL_MISSIONS.length}
                  </div>
                </div>
              </div>

              {/* Signatures + Seal */}
              <div className="grid grid-cols-3 items-end gap-4 pt-5">
                <div className="text-center">
                  <div className="font-display text-sm font-bold text-white">{dateStr}</div>
                  <div className="mx-auto mt-1 h-px w-28 bg-fuchsia-400/35" />
                  <div className="mt-1 font-mono text-[10px] text-fuchsia-300/65">DATE ISSUED</div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-200/80 bg-gradient-to-br from-fuchsia-500 via-pink-500 to-amber-400 font-display text-base font-bold text-white shadow-lg shadow-fuchsia-500/40">
                    C++
                  </div>
                </div>

                <div className="text-center">
                  <div className="font-display text-sm font-bold text-amber-200">
                    C++Quest Director
                  </div>
                  <div className="mx-auto mt-1 h-px w-28 bg-fuchsia-400/35" />
                  <div className="mt-1 font-mono text-[10px] text-fuchsia-300/65">
                    NUMERICAL &amp; OOP
                  </div>
                </div>
              </div>

              <div className="pt-1 font-mono text-[10px] tracking-wider text-fuchsia-300/45">
                VERIFICATION ID: {certId}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
