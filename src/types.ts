export interface MissionTest {
  description: string;
  check: (output: string, code: string, files: Record<string, string>) => boolean;
}

export interface Mission {
  id: string;
  chapterId: number;
  number: number;
  title: string;
  subtitle: string;
  xp: number;
  isBoss?: boolean;
  badgeName: string;
  badgeIcon: string;
  lectureRef: string;
  briefing: string;
  concepts: { title: string; detail: string }[];
  starterCode: string;
  solutionCode: string;
  defaultInput?: string;
  hint: string;
  expectedPreview: string;
  tests: MissionTest[];
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  accentFrom: string;
  accentTo: string;
  missions: Mission[];
}

export interface LectureExample {
  id: string;
  chapter: number;
  filename: string;
  title: string;
  description: string;
  defaultInput?: string;
  code: string;
}

export interface ExecutionResult {
  success: boolean;
  output: string;
  error?: string;
  compileTimeMs: number;
  execTimeMs: number;
  updatedFiles: Record<string, string>;
  steps: { stage: string; detail: string }[];
}
