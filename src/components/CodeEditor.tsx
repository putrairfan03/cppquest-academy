import React, { useRef } from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  minHeight?: string;
}

const KEYWORDS = new Set([
  'include', 'define', 'using', 'namespace', 'std', 'void', 'int', 'double', 'float',
  'char', 'bool', 'long', 'short', 'unsigned', 'const', 'for', 'while', 'do', 'if',
  'else', 'switch', 'case', 'default', 'break', 'continue', 'return', 'class', 'public',
  'private', 'protected', 'virtual', 'typedef', 'struct', 'new', 'delete', 'ifstream',
  'ofstream', 'true', 'false',
]);

const BUILTINS = new Set([
  'cout', 'cin', 'endl', 'printf', 'setw', 'setprecision', 'sin', 'cos', 'tan', 'asin',
  'acos', 'atan', 'sinh', 'cosh', 'tanh', 'sqrt', 'pow', 'exp', 'log', 'log10', 'abs',
  'fabs', 'floor', 'ceil', 'atoi', 'atof', 'strcpy', 'strcpy_s', 'strcat', 'strcat_s',
  'strlen', 'rand', 'srand', 'time', '_getch', '_getche', 'main',
]);

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightCpp(code: string): string {
  const tokenRe =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[a-zA-Z_]\w*|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*\b)/g;

  let result = '';
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > lastIdx) {
      result += escapeHtml(code.slice(lastIdx, match.index));
    }
    const tok = match[0];
    const esc = escapeHtml(tok);
    if (tok.startsWith('//') || tok.startsWith('/*')) {
      result += `<span class="text-fuchsia-300/45 italic">${esc}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      result += `<span class="text-amber-300">${esc}</span>`;
    } else if (tok.startsWith('#')) {
      result += `<span class="text-rose-400 font-semibold">${esc}</span>`;
    } else if (/^\d/.test(tok)) {
      result += `<span class="text-cyan-300">${esc}</span>`;
    } else if (KEYWORDS.has(tok)) {
      result += `<span class="text-fuchsia-400 font-semibold">${esc}</span>`;
    } else if (BUILTINS.has(tok)) {
      result += `<span class="text-pink-300">${esc}</span>`;
    } else {
      result += `<span class="text-fuchsia-50">${esc}</span>`;
    }
    lastIdx = match.index + tok.length;
  }

  if (lastIdx < code.length) {
    result += escapeHtml(code.slice(lastIdx));
  }
  return result + '\n';
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, minHeight = '340px' }) => {
  const preRef = useRef<HTMLPreElement>(null);
  const lines = value.split('\n');

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.currentTarget.scrollTop;
      preRef.current.scrollLeft = e.currentTarget.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = value.slice(0, start) + '    ' + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div
      className="relative flex w-full overflow-hidden rounded-2xl border border-fuchsia-500/25 bg-[#0c0513] font-mono text-[13px] leading-6 shadow-inner"
      style={{ minHeight }}
    >
      {/* Line numbers */}
      <div
        aria-hidden="true"
        className="select-none border-r border-fuchsia-500/15 bg-[#12071d]/80 px-3 py-4 text-right text-xs leading-6 text-fuchsia-300/35"
      >
        {lines.map((_, idx) => (
          <div key={idx}>{idx + 1}</div>
        ))}
      </div>

      {/* Overlay Highlight + Transparent Textarea */}
      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-4 font-mono text-[13px] leading-6"
          dangerouslySetInnerHTML={{ __html: highlightCpp(value) }}
        />
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label="C++ Code Editor"
          className="code-editor relative z-10 h-full w-full resize-none overflow-auto whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-fuchsia-400 outline-none selection:bg-fuchsia-500/35"
          style={{ minHeight }}
        />
      </div>
    </div>
  );
};
