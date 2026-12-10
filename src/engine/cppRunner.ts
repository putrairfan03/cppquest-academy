import { ExecutionResult } from '../types';

interface StructDef {
  name: string;
  fields: { name: string; type: string; isArray?: boolean; arraySize?: number }[];
}

interface ClassDef {
  name: string;
  baseClass?: string;
  fields: { name: string; type: string; isArray?: boolean; arraySize?: string }[];
  virtualMethods: Set<string>;
  methods: Map<string, { params: string[]; body: string; isConstructor?: boolean; isDestructor?: boolean }>;
  inlineMethods: Map<string, { params: string[]; body: string }>;
}

const PRIMITIVE_TYPES = ['int', 'double', 'float', 'char', 'bool', 'long', 'short', 'unsigned', 'string'];

function stripCommentsPreserveStrings(code: string): string {
  let out = '';
  let i = 0;
  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];
    if (ch === '"' || ch === "'") {
      const quote = ch;
      out += ch;
      i++;
      while (i < code.length) {
        if (code[i] === '\\' && i + 1 < code.length) {
          out += code[i] + code[i + 1];
          i += 2;
        } else if (code[i] === quote) {
          out += quote;
          i++;
          break;
        } else {
          out += code[i];
          i++;
        }
      }
    } else if (ch === '/' && next === '/') {
      i += 2;
      while (i < code.length && code[i] !== '\n') i++;
    } else if (ch === '/' && next === '*') {
      i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
    } else {
      out += ch;
      i++;
    }
  }
  return out;
}

function findMatchingBrace(str: string, openIndex: number): number {
  let depth = 0;
  let inStr: string | null = null;
  for (let i = openIndex; i < str.length; i++) {
    const c = str[i];
    if (inStr) {
      if (c === '\\') { i++; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findMatchingParen(str: string, openIndex: number): number {
  let depth = 0;
  let inStr: string | null = null;
  for (let i = openIndex; i < str.length; i++) {
    const c = str[i];
    if (inStr) {
      if (c === '\\') { i++; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (c === '(') depth++;
    else if (c === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitTopLevel(str: string, delimiter: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let inStr: string | null = null;

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (inStr) {
      cur += c;
      if (c === '\\' && i + 1 < str.length) {
        cur += str[++i];
      } else if (c === inStr) {
        inStr = null;
      }
      continue;
    }
    if (c === '"' || c === "'") {
      inStr = c;
      cur += c;
      continue;
    }
    if (c === '(') depthParen++;
    else if (c === ')') depthParen--;
    else if (c === '[') depthBracket++;
    else if (c === ']') depthBracket--;
    else if (c === '{') depthBrace++;
    else if (c === '}') depthBrace--;

    if (
      depthParen === 0 &&
      depthBracket === 0 &&
      depthBrace === 0 &&
      str.slice(i, i + delimiter.length) === delimiter
    ) {
      parts.push(cur.trim());
      cur = '';
      i += delimiter.length - 1;
    } else {
      cur += c;
    }
  }
  if (cur.trim().length > 0) parts.push(cur.trim());
  return parts;
}

function preprocess(rawCode: string): { code: string; includes: string[]; defines: string[] } {
  const includes: string[] = [];
  const defines: string[] = [];
  const objMacros: { name: string; value: string }[] = [];
  const fnMacros: { name: string; params: string[]; body: string }[] = [];

  const noComments = stripCommentsPreserveStrings(rawCode);
  const lines = noComments.split(/\r?\n/);
  const keptLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const incMatch = trimmed.match(/^#include\s*[<"]([^>"]+)[>"]/);
    if (incMatch) {
      includes.push(incMatch[1]);
      continue;
    }
    const fnDefMatch = trimmed.match(/^#define\s+([A-Za-z_]\w*)\(([^)]*)\)\s+(.+)$/);
    if (fnDefMatch) {
      const name = fnDefMatch[1];
      const params = fnDefMatch[2].split(',').map((p) => p.trim()).filter(Boolean);
      const body = fnDefMatch[3].trim();
      fnMacros.push({ name, params, body });
      defines.push(`${name}(${params.join(',')})`);
      continue;
    }
    const objDefMatch = trimmed.match(/^#define\s+([A-Za-z_]\w*)\s+(.+)$/);
    if (objDefMatch) {
      objMacros.push({ name: objDefMatch[1], value: objDefMatch[2].trim() });
      defines.push(`${objDefMatch[1]}=${objDefMatch[2].trim()}`);
      continue;
    }
    if (/^using\s+namespace\s+std\s*;/.test(trimmed)) {
      continue;
    }
    keptLines.push(line);
  }

  let code = keptLines.join('\n');

  // Expand function macros
  for (const m of fnMacros) {
    const regex = new RegExp(`\\b${m.name}\\s*\\(`, 'g');
    let safety = 0;
    while (safety++ < 80) {
      regex.lastIndex = 0;
      const match = regex.exec(code);
      if (!match) break;
      const openIdx = match.index + match[0].length - 1;
      const closeIdx = findMatchingParen(code, openIdx);
      if (closeIdx === -1) break;
      const argStr = code.slice(openIdx + 1, closeIdx);
      const args = splitTopLevel(argStr, ',');
      let expanded = m.body;
      m.params.forEach((param, idx) => {
        const argVal = args[idx] ?? '0';
        expanded = expanded.replace(new RegExp(`\\b${param}\\b`, 'g'), `(${argVal})`);
      });
      code = code.slice(0, match.index) + `(${expanded})` + code.slice(closeIdx + 1);
    }
  }

  // Expand object macros outside strings
  for (const m of objMacros) {
    const tokenRe = new RegExp(`\\b${m.name}\\b`, 'g');
    let res = '';
    let i = 0;
    while (i < code.length) {
      if (code[i] === '"' || code[i] === "'") {
        const q = code[i];
        let j = i + 1;
        while (j < code.length) {
          if (code[j] === '\\') j += 2;
          else if (code[j] === q) { j++; break; }
          else j++;
        }
        res += code.slice(i, j);
        i = j;
      } else {
        let j = i;
        while (j < code.length && code[j] !== '"' && code[j] !== "'") j++;
        res += code.slice(i, j).replace(tokenRe, m.value);
        i = j;
      }
    }
    code = res;
  }

  return { code, includes, defines };
}

function parseStructs(code: string, structs: Map<string, StructDef>): string {
  let result = code;
  const regex = /typedef\s+struct\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(result)) !== null) {
    const openBrace = result.indexOf('{', match.index);
    const closeBrace = findMatchingBrace(result, openBrace);
    if (closeBrace === -1) break;
    const after = result.slice(closeBrace + 1);
    const nameMatch = after.match(/^\s*([A-Za-z_]\w*)\s*;/);
    if (!nameMatch) break;
    const structName = nameMatch[1];
    const body = result.slice(openBrace + 1, closeBrace);
    const fields: StructDef['fields'] = [];
    for (const stmt of body.split(';')) {
      const s = stmt.trim();
      if (!s) continue;
      const m = s.match(/^([A-Za-z_]\w*)\s+(.+)$/);
      if (m) {
        const fType = m[1];
        const vars = splitTopLevel(m[2], ',');
        for (const v of vars) {
          const arrM = v.match(/^([A-Za-z_]\w*)\s*\[(\d*)\]$/);
          if (arrM) {
            fields.push({ name: arrM[1], type: fType, isArray: true, arraySize: Number(arrM[2] || 32) });
          } else {
            fields.push({ name: v.replace(/^\*+/, '').trim(), type: fType });
          }
        }
      }
    }
    structs.set(structName, { name: structName, fields });
    const fullEnd = closeBrace + 1 + nameMatch[0].length;
    result = result.slice(0, match.index) + result.slice(fullEnd);
    regex.lastIndex = match.index;
  }
  return result;
}

function parseClasses(code: string, classes: Map<string, ClassDef>): string {
  let result = code;
  const classRe = /\bclass\s+([A-Za-z_]\w*)(?:\s*:\s*(?:public|private|protected)\s+([A-Za-z_]\w*))?\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = classRe.exec(result)) !== null) {
    const className = match[1];
    const baseClass = match[2];
    const openBrace = result.indexOf('{', match.index);
    const closeBrace = findMatchingBrace(result, openBrace);
    if (closeBrace === -1) break;
    let endIdx = closeBrace + 1;
    while (endIdx < result.length && /\s/.test(result[endIdx])) endIdx++;
    if (result[endIdx] === ';') endIdx++;

    const body = result.slice(openBrace + 1, closeBrace);
    const def: ClassDef = {
      name: className,
      baseClass,
      fields: [],
      virtualMethods: new Set<string>(),
      methods: new Map(),
      inlineMethods: new Map(),
    };

    // Parse class body lines/declarations
    let idx = 0;
    while (idx < body.length) {
      // skip whitespace
      while (idx < body.length && /\s/.test(body[idx])) idx++;
      if (idx >= body.length) break;
      if (body.slice(idx).startsWith('public:')) { idx += 7; continue; }
      if (body.slice(idx).startsWith('private:')) { idx += 8; continue; }
      if (body.slice(idx).startsWith('protected:')) { idx += 10; continue; }

      // Read until ';' or '{'
      let start = idx;
      let bracePos = -1;
      let semiPos = -1;
      let parenDepth = 0;
      while (idx < body.length) {
        if (body[idx] === '(') parenDepth++;
        else if (body[idx] === ')') parenDepth--;
        else if (body[idx] === '{' && parenDepth === 0) { bracePos = idx; break; }
        else if (body[idx] === ';' && parenDepth === 0) { semiPos = idx; break; }
        idx++;
      }

      if (bracePos !== -1) {
        const header = body.slice(start, bracePos).trim();
        const closeB = findMatchingBrace(body, bracePos);
        const fnBody = body.slice(bracePos + 1, closeB).trim();
        idx = closeB + 1;
        if (body[idx] === ';') idx++;

        const isVirtual = /\bvirtual\b/.test(header);
        const cleanHeader = header.replace(/\bvirtual\b/, '').trim();
        const fnM = cleanHeader.match(/^(?:[A-Za-z_]\w*\s+)?(~?[A-Za-z_]\w*)\s*\(([^)]*)\)$/);
        if (fnM) {
          const mName = fnM[1];
          const params = splitTopLevel(fnM[2], ',').map((p) => {
            const tokens = p.trim().split(/\s+/);
            return tokens[tokens.length - 1]?.replace(/[\[\]*&]/g, '') || '';
          }).filter(Boolean);
          if (isVirtual) def.virtualMethods.add(mName);
          if (mName === className) {
            def.methods.set('__ctor', { params, body: fnBody, isConstructor: true });
          } else if (mName === `~${className}`) {
            def.methods.set('__dtor', { params: [], body: fnBody, isDestructor: true });
          } else {
            def.inlineMethods.set(mName, { params, body: fnBody });
          }
        }
      } else if (semiPos !== -1) {
        const decl = body.slice(start, semiPos).trim();
        idx = semiPos + 1;
        if (!decl) continue;
        const isVirtual = /\bvirtual\b/.test(decl);
        const cleanDecl = decl.replace(/\bvirtual\b/, '').trim();
        if (cleanDecl.includes('(')) {
          // Method prototype(s), e.g., double Radius(), Volume(), SurfaceArea();
          const protoM = cleanDecl.match(/^(?:[A-Za-z_]\w*\s+)?(.+)$/);
          if (protoM) {
            const parts = splitTopLevel(protoM[1], ',');
            for (const p of parts) {
              const nm = p.trim().match(/^(~?[A-Za-z_]\w*)\s*\(/);
              if (nm && isVirtual) def.virtualMethods.add(nm[1]);
            }
          }
        } else {
          // Member variable declaration
          const fM = cleanDecl.match(/^([A-Za-z_]\w*)\s+(.+)$/);
          if (fM) {
            const fType = fM[1];
            for (const v of splitTopLevel(fM[2], ',')) {
              const arrM = v.trim().match(/^([A-Za-z_]\w*)\s*\[([^\]]*)\]$/);
              if (arrM) {
                def.fields.push({ name: arrM[1], type: fType, isArray: true, arraySize: arrM[2] || '32' });
              } else {
                def.fields.push({ name: v.replace(/^\*+/, '').trim(), type: fType });
              }
            }
          }
        }
      } else {
        break;
      }
    }

    classes.set(className, def);
    result = result.slice(0, match.index) + result.slice(endIdx);
    classRe.lastIndex = match.index;
  }

  // Extract out-of-line method definitions: Type ClassName::Method(args) { ... }
  const outMethodRe = /(?:^|\n)\s*(?:([A-Za-z_]\w*)\s+)?([A-Za-z_]\w*)\s*::\s*(~?[A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{/g;
  let mMatch: RegExpExecArray | null;
  while ((mMatch = outMethodRe.exec(result)) !== null) {
    const className = mMatch[2];
    const methodName = mMatch[3];
    const paramsRaw = mMatch[4];
    const openBrace = result.indexOf('{', mMatch.index);
    const closeBrace = findMatchingBrace(result, openBrace);
    if (closeBrace === -1) break;
    const body = result.slice(openBrace + 1, closeBrace);
    const def = classes.get(className);
    if (def) {
      const params = splitTopLevel(paramsRaw, ',').map((p) => {
        // Handle e.g. "double p[M+1]" or "int a" or "PT q[N+1]"
        const cleaned = p.replace(/\[[^\]]*\]/g, '').replace(/[*&]/g, '').trim();
        const tokens = cleaned.split(/\s+/);
        return tokens[tokens.length - 1] || '';
      }).filter(Boolean);

      if (methodName === className) {
        def.methods.set('__ctor', { params, body, isConstructor: true });
      } else if (methodName === `~${className}`) {
        def.methods.set('__dtor', { params: [], body, isDestructor: true });
      } else {
        // Support overloading by arity if same name exists!
        const key = def.methods.has(methodName) || def.inlineMethods.has(methodName)
          ? `${methodName}__${params.length}`
          : methodName;
        def.methods.set(key, { params, body });
      }
    }
    result = result.slice(0, mMatch.index) + '\n' + result.slice(closeBrace + 1);
    outMethodRe.lastIndex = mMatch.index;
  }

  return result;
}

function generateStructFactories(structs: Map<string, StructDef>): string {
  const lines: string[] = [];
  for (const [name, def] of structs.entries()) {
    const fieldInits = def.fields.map((f) => {
      if (f.isArray) {
        if (f.type === 'char') return `${f.name}: ""`;
        if (structs.has(f.type)) return `${f.name}: __arr(${f.arraySize || 32}, () => __new_${f.type}())`;
        return `${f.name}: __arr(${f.arraySize || 32}, 0)`;
      }
      if (structs.has(f.type)) return `${f.name}: __new_${f.type}()`;
      if (f.type === 'char') return `${f.name}: ''`;
      return `${f.name}: 0`;
    });
    lines.push(`function __new_${name}() { return { ${fieldInits.join(', ')} }; }`);
  }
  return lines.join('\n');
}

function transformBlock(
  rawBody: string,
  structs: Map<string, StructDef>,
  classes: Map<string, ClassDef>,
  currentClass?: ClassDef,
  knownIntVars?: Set<string>
): string {
  // First extract any local typedef structs inside function body
  const body = parseStructs(rawBody, structs);
  const intVars = new Set<string>(knownIntVars ?? []);
  const customTypeNames = [...structs.keys(), ...classes.keys()];
  const allTypeNames = [...PRIMITIVE_TYPES, ...customTypeNames];
  const typePattern = allTypeNames.join('|');

  // Collect class member names (including inherited) for implicit `this.` prefixing
  const memberFields = new Set<string>();
  const memberMethods = new Set<string>();
  const nonVirtualSelfMethods = new Set<string>();
  if (currentClass) {
    let cur: ClassDef | undefined = currentClass;
    while (cur) {
      cur.fields.forEach((f) => memberFields.add(f.name));
      cur.methods.forEach((_, k) => {
        if (!k.startsWith('__')) memberMethods.add(k.split('__')[0]);
      });
      cur.inlineMethods.forEach((_, k) => memberMethods.add(k));
      cur = cur.baseClass ? classes.get(cur.baseClass) : undefined;
    }
    // Check non-virtual methods declared on currentClass
    currentClass.methods.forEach((_, k) => {
      const baseName = k.split('__')[0];
      if (!k.startsWith('__') && !currentClass.virtualMethods.has(baseName)) {
        nonVirtualSelfMethods.add(baseName);
      }
    });
  }

  // Transform statement-by-statement while preserving blocks
  let code = body;

  // Replace C++ casts like (double)x, (int)x, (float)x
  code = code.replace(/\(\s*(?:double|float)\s*\)/g, 'Number');
  code = code.replace(/\(\s*int\s*\)/g, 'Math.trunc');
  // Fix `Number 1` -> `Number(1)` or `Numberx` edge cases: handle `(double)expr` cleanly
  // Better: undo above and do targeted regex for casts before expressions/vars/parens
  code = body;
  code = code.replace(/\(\s*(?:double|float)\s*\)\s*(\([^)]*\)|[A-Za-z_]\w*(?:\s*\[[^\]]*\])*|\d+(?:\.\d+)?)/g, 'Number($1)');
  code = code.replace(/\(\s*int\s*\)\s*(\([^)]*\)|[A-Za-z_]\w*(?:\s*\[[^\]]*\])*|\d+(?:\.\d+)?)/g, 'Math.trunc($1)');

  // Handle `new type*[size]` and `new type[size]`
  code = code.replace(/\bnew\s+(?:int|double|float|char|bool)\s*\*\s*\[([^\]]+)\]/g, '__arr($1, () => [])');
  code = code.replace(/\bnew\s+(?:int|double|float|char|bool)\s*\[([^\]]+)\]/g, '__arr($1, 0)');

  // Handle `delete ...;`
  code = code.replace(/\bdelete\s*(?:\[\s*\])?\s*[^;]+;/g, '/* freed */;');

  // Handle `cin.get();`
  code = code.replace(/\bcin\s*\.\s*get\s*\(\s*\)\s*;/g, '/* cin.get */;');

  // Handle `ifstream ifp("file");` and `ofstream ofp("file");`
  code = code.replace(/\bifstream\s+([A-Za-z_]\w*)\s*\(\s*([^)]+)\s*\)\s*;/g, 'let $1 = __ifstream($2);');
  code = code.replace(/\bifstream\s+([A-Za-z_]\w*)\s*;/g, 'let $1 = __ifstream();');
  code = code.replace(/\bofstream\s+([A-Za-z_]\w*)\s*\(\s*([^)]+)\s*\)\s*;/g, 'let $1 = __ofstream($2);');
  code = code.replace(/\bofstream\s+([A-Za-z_]\w*)\s*;/g, 'let $1 = __ofstream();');

  // Handle `strcpy_s(a, b)` / `strcpy(a, b)` -> `a = __str(b)`
  code = code.replace(/\b(?:strcpy_s|strcpy)\s*\(\s*([^,]+)\s*,\s*([^)]+)\s*\)/g, '($1 = String($2))');
  // Handle `strcat_s(a, b)` / `strcat(a, b)` -> `a = String(a) + String(b)`
  code = code.replace(/\b(?:strcat_s|strcat)\s*\(\s*([^,]+)\s*,\s*([^)]+)\s*\)/g, '($1 = String($1) + String($2))');

  // Handle `cout << ... ;` (can span multiple lines!)
  code = code.replace(/\bcout\s*<<([\s\S]*?);/g, (_, exprList: string) => {
    const parts = splitTopLevel(exprList, '<<');
    return `__cout(${parts.join(', ')});`;
  });

  // Handle `ofp << ... ;` for file streams
  code = code.replace(/\b([A-Za-z_]\w*)\s*<<([\s\S]*?);/g, (full, streamName: string, exprList: string) => {
    if (streamName === 'cout' || streamName === 'cerr') return full;
    const parts = splitTopLevel(exprList, '<<');
    return `${streamName}.write(${parts.join(', ')});`;
  });

  // Handle `cin >> a >> b;`
  code = code.replace(/\bcin\s*>>([\s\S]*?);/g, (_, targetList: string) => {
    const targets = splitTopLevel(targetList, '>>');
    const stmts = targets.map((t) => `${t} = __cin(${intVars.has(t.trim()) ? 'true' : 'false'});`).join(' ');
    return targets.length > 1 ? `{ ${stmts} }` : stmts;
  });

  // Handle `ifp >> a >> b;` for file streams (including InFile >> a[i][j])
  code = code.replace(/\b([A-Za-z_]\w*)\s*>>([\s\S]*?);/g, (full, streamName: string, targetList: string) => {
    if (streamName === 'cin') return full;
    const targets = splitTopLevel(targetList, '>>');
    const stmts = targets.map((t) => `${t} = ${streamName}.read();`).join(' ');
    return targets.length > 1 ? `{ ${stmts} }` : stmts;
  });

  // Handle `for (int i = ...;`
  code = code.replace(/\bfor\s*\(\s*(?:int|double|float|char)\s+/g, 'for (let ');

  // Handle variable declarations at statement level
  const declRe = new RegExp(
    `(^|[;{}\n]\\s*)(?:const\\s+)?(${typePattern})\\s+([^;{}]+);`,
    'g'
  );
  code = code.replace(declRe, (full, prefix: string, varType: string, rest: string) => {
    if (rest.includes('::')) return full;
    // Skip class constructor calls like `Sphere s(3, -1, 4);` (handled separately)
    const firstParen = rest.indexOf('(');
    const firstEq = rest.indexOf('=');
    if (firstParen !== -1 && (firstEq === -1 || firstParen < firstEq)) return full;
    const vars = splitTopLevel(rest, ',');
    const jsDecls: string[] = [];

    for (const vRaw of vars) {
      const v = vRaw.trim();
      if (!v) continue;

      // Check 2D array: name[R][C] = {...} or name[R][C]
      const arr2d = v.match(/^([A-Za-z_]\w*)\s*\[([^\]]*)\]\s*\[([^\]]*)\](?:\s*=\s*\{([\s\S]*)\})?$/);
      if (arr2d) {
        const [, name, rExpr, cExpr, initList] = arr2d;
        if (varType === 'char') {
          jsDecls.push(`${name} = __arr(${rExpr || '16'}, "")`);
        } else if (initList !== undefined) {
          const vals = splitTopLevel(initList, ',');
          jsDecls.push(`${name} = __init2d(${rExpr}, ${cExpr}, [${vals.join(', ')}])`);
        } else {
          jsDecls.push(`${name} = __arr2d(${rExpr || '16'}, ${cExpr || '16'}, 0)`);
        }
        continue;
      }

      // Check 1D array: name[N] = "..." or name[N] = {...} or name[N]
      const arr1d = v.match(/^([A-Za-z_]\w*)\s*\[([^\]]*)\](?:\s*=\s*([\s\S]+))?$/);
      if (arr1d) {
        const [, name, sizeExpr, initVal] = arr1d;
        if (varType === 'char') {
          jsDecls.push(`${name} = ${initVal ? initVal.trim() : '""'}`);
        } else if (structs.has(varType)) {
          jsDecls.push(`${name} = __arr(${sizeExpr || '16'}, () => __new_${varType}())`);
        } else if (initVal && initVal.trim().startsWith('{')) {
          const inner = initVal.trim().slice(1, -1);
          jsDecls.push(`${name} = [${inner}]`);
        } else {
          jsDecls.push(`${name} = __arr(${sizeExpr || '16'}, 0)`);
        }
        continue;
      }

      // Check pointer or scalar with optional initializer
      const cleanV = v.replace(/^\*+\s*/, '');
      const eqIdx = cleanV.indexOf('=');
      if (eqIdx !== -1) {
        const name = cleanV.slice(0, eqIdx).trim();
        const val = cleanV.slice(eqIdx + 1).trim();
        if (varType === 'int') intVars.add(name);
        jsDecls.push(`${name} = ${val}`);
      } else {
        const name = cleanV.trim();
        if (varType === 'int') intVars.add(name);
        if (structs.has(varType)) {
          jsDecls.push(`${name} = __new_${varType}()`);
        } else if (classes.has(varType)) {
          jsDecls.push(`${name} = __track(new ${varType}())`);
        } else if (varType === 'char') {
          jsDecls.push(`${name} = ''`);
        } else if (varType === 'bool') {
          jsDecls.push(`${name} = false`);
        } else {
          jsDecls.push(`${name} = 0`);
        }
      }
    }

    return `${prefix}let ${jsDecls.join(', ')};`;
  });

  // Handle class constructor declarations with args: e.g. `Sphere s(3, -1, 4);`
  for (const className of classes.keys()) {
    const ctorRe = new RegExp(`(^|[;{}\n]\\s*)${className}\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*;`, 'g');
    code = code.replace(ctorRe, `$1let $2 = __track(new ${className}($3));`);
  }

  // Handle `int` division truncation for assignments to known int variables (e.g. `p = b / a;`)
  if (intVars.size > 0) {
    for (const iv of intVars) {
      const divAssignRe = new RegExp(`\\b(${iv})\\s*=\\s*([^;\\n]+\\/[^;\\n]+);`, 'g');
      code = code.replace(divAssignRe, '$1 = Math.trunc($2);');
    }
  }

  // Inject loop guard into for / while / do loops
  code = code.replace(/\b(for\s*\([^)]*\)|while\s*\([^)]*\))\s*\{/g, '$1 { __tick();');
  code = code.replace(/\bdo\s*\{/g, 'do { __tick();');

  // If inside a class method, prefix member fields and member method calls with `this.`
  if (currentClass) {
    // Collect local variable names declared in this method so we don't shadow them with `this.`
    const locals = new Set<string>();
    const localRe = /\blet\s+([A-Za-z_]\w*)/g;
    let lm: RegExpExecArray | null;
    while ((lm = localRe.exec(code)) !== null) locals.add(lm[1]);

    // Rewrite outside string literals
    const parts: string[] = [];
    let i = 0;
    while (i < code.length) {
      if (code[i] === '"' || code[i] === "'") {
        const q = code[i];
        let j = i + 1;
        while (j < code.length) {
          if (code[j] === '\\') j += 2;
          else if (code[j] === q) { j++; break; }
          else j++;
        }
        parts.push(code.slice(i, j));
        i = j;
      } else {
        let j = i;
        while (j < code.length && code[j] !== '"' && code[j] !== "'") j++;
        let seg = code.slice(i, j);

        // Prefix member method calls
        for (const mName of memberMethods) {
          if (locals.has(mName)) continue;
          const mCallRe = new RegExp(`(?<![.\\w])${mName}\\s*\\(`, 'g');
          if (nonVirtualSelfMethods.has(mName)) {
            seg = seg.replace(mCallRe, `${currentClass.name}.prototype.${mName}.call(this, `);
          } else {
            seg = seg.replace(mCallRe, `this.${mName}(`);
          }
        }

        // Prefix member fields
        for (const fName of memberFields) {
          if (locals.has(fName)) continue;
          const fRe = new RegExp(`(?<![.\\w])${fName}\\b(?!\\s*:)`, 'g');
          seg = seg.replace(fRe, `this.${fName}`);
        }

        // Clean trailing comma from zero-arg `.call(this, )`
        seg = seg.replace(/\.call\(this,\s*\)/g, '.call(this)');
        parts.push(seg);
        i = j;
      }
    }
    code = parts.join('');
  }

  return code;
}

function generateClassesJs(classes: Map<string, ClassDef>, structs: Map<string, StructDef>): string {
  const out: string[] = [];
  for (const [name, def] of classes.entries()) {
    const ext = def.baseClass ? ` extends ${def.baseClass}` : '';
    const fieldInits = def.fields.map((f) => {
      if (f.isArray) {
        if (structs.has(f.type)) return `this.${f.name} = __arr(${f.arraySize || '32'}, () => __new_${f.type}());`;
        return `this.${f.name} = __arr(${f.arraySize || '32'}, 0);`;
      }
      if (structs.has(f.type)) return `this.${f.name} = __new_${f.type}();`;
      return `this.${f.name} = 0;`;
    });

    const ctor = def.methods.get('__ctor');
    const ctorParams = ctor ? ctor.params.join(', ') : '';
    const ctorBody = ctor ? transformBlock(ctor.body, structs, classes, def) : '';

    const dtor = def.methods.get('__dtor');
    const dtorBody = dtor ? transformBlock(dtor.body, structs, classes, def) : '';

    // Group methods by base name to support overloading!
    const methodGroups = new Map<string, { params: string[]; body: string }[]>();
    for (const [k, m] of def.inlineMethods.entries()) {
      const arr = methodGroups.get(k) ?? [];
      arr.push(m);
      methodGroups.set(k, arr);
    }
    for (const [k, m] of def.methods.entries()) {
      if (k.startsWith('__')) continue;
      const base = k.split('__')[0];
      const arr = methodGroups.get(base) ?? [];
      arr.push(m);
      methodGroups.set(base, arr);
    }

    const methodsJs: string[] = [];
    for (const [mName, overloads] of methodGroups.entries()) {
      if (overloads.length === 1) {
        const m = overloads[0];
        const bodyJs = transformBlock(m.body, structs, classes, def);
        methodsJs.push(`  ${mName}(${m.params.join(', ')}) {\n${bodyJs}\n  }`);
      } else {
        // Dispatch by argument count
        const cases = overloads.map((ov) => {
          const bindings = ov.params.map((p, i) => `let ${p} = __args[${i}];`).join(' ');
          const bodyJs = transformBlock(ov.body, structs, classes, def);
          return `    if (__args.length === ${ov.params.length}) { ${bindings}\n${bodyJs}\n      return;\n    }`;
        });
        methodsJs.push(`  ${mName}(...__args) {\n${cases.join('\n')}\n  }`);
      }
    }

    out.push(`class ${name}${ext} {
  constructor(${ctorParams}) {
    ${def.baseClass ? 'super();' : ''}
    ${fieldInits.join('\n    ')}
    ${ctorBody}
  }
  __destroy() {
    ${dtorBody}
  }
${methodsJs.join('\n')}
}`);
  }
  return out.join('\n\n');
}

export function runCppCode(
  sourceCode: string,
  stdinText: string = '',
  virtualFiles: Record<string, string> = {}
): ExecutionResult {
  const t0 = performance.now();
  const steps: { stage: string; detail: string }[] = [];

  try {
    // 1. Preprocess
    const { code: preCode, includes, defines } = preprocess(sourceCode);
    steps.push({
      stage: 'Preprocess',
      detail: `Included ${includes.length ? includes.map((h) => `<${h}>`).join(', ') : 'standard headers'}${
        defines.length ? ` • ${defines.length} macro(s)` : ''
      }`,
    });

    // 2. Parse structs & classes
    const structs = new Map<string, StructDef>();
    const classes = new Map<string, ClassDef>();
    let rest = parseStructs(preCode, structs);
    rest = parseClasses(rest, classes);

    // 3. Find main()
    const mainMatch = rest.match(/\b(?:void|int)\s+main\s*\([^)]*\)\s*\{/);
    if (!mainMatch || mainMatch.index === undefined) {
      return {
        success: false,
        output: '',
        error: 'Compiler Error: Could not find `void main()` or `int main()` entry point.',
        compileTimeMs: Math.round(performance.now() - t0),
        execTimeMs: 0,
        updatedFiles: { ...virtualFiles },
        steps,
      };
    }

    const mainOpen = rest.indexOf('{', mainMatch.index);
    const mainClose = findMatchingBrace(rest, mainOpen);
    if (mainClose === -1) {
      return {
        success: false,
        output: '',
        error: 'Syntax Error: Missing closing brace `}` for main().',
        compileTimeMs: Math.round(performance.now() - t0),
        execTimeMs: 0,
        updatedFiles: { ...virtualFiles },
        steps,
      };
    }

    const mainBodyRaw = rest.slice(mainOpen + 1, mainClose);
    const structJs = generateStructFactories(structs);
    const classJs = generateClassesJs(classes, structs);
    const mainJs = transformBlock(mainBodyRaw, structs, classes);

    steps.push({
      stage: 'Compile (.obj)',
      detail: `Compiled ${structs.size} struct(s), ${classes.size} class(es), and main()`,
    });

    const tCompileEnd = performance.now();
    const compileTimeMs = Math.max(1, Math.round(tCompileEnd - t0));

    // 4. Build Runtime Sandbox
    const filesCopy: Record<string, string> = { ...virtualFiles };
    const outputChunks: string[] = [];
    const stdinTokens = stdinText.trim() ? stdinText.trim().split(/\s+/) : [];
    let stdinTokenIdx = 0;
    let stdinCharIdx = 0;
    const rawStdinChars = stdinText;
    let ops = 0;
    const trackedObjects: { __destroy?: () => void }[] = [];

    // Deterministic seeded PRNG for srand/rand
    let rngState = 1234567;
    const srand = (seed: number) => {
      rngState = (Number(seed) >>> 0) || 1;
    };
    const rand = () => {
      rngState = (1103515245 * rngState + 12345) & 0x7fffffff;
      return rngState % 32768;
    };
    const time = (_?: number) => Math.floor(Date.now() / 1000);

    let nextWidth = 0;
    let precisionVal: number | null = null;
    const endl = '\n';
    const setw = (n: number) => ({ __manip: 'setw', n });
    const setprecision = (n: number) => ({ __manip: 'setprecision', n });

    const formatNum = (val: number): string => {
      if (Number.isInteger(val)) return String(val);
      const sig = precisionVal ?? 6;
      const s = Number(val.toPrecision(sig));
      return String(s);
    };

    const __cout = (...args: unknown[]) => {
      for (const arg of args) {
        if (arg && typeof arg === 'object' && '__manip' in (arg as Record<string, unknown>)) {
          const m = arg as { __manip: string; n: number };
          if (m.__manip === 'setw') nextWidth = m.n;
          if (m.__manip === 'setprecision') precisionVal = m.n;
          continue;
        }
        let s: string;
        if (typeof arg === 'number') s = formatNum(arg);
        else if (typeof arg === 'boolean') s = arg ? '1' : '0';
        else s = String(arg ?? '');

        if (nextWidth > 0 && s !== '\n') {
          s = s.padStart(nextWidth, ' ');
          nextWidth = 0;
        }
        outputChunks.push(s);
      }
    };

    const printf = (fmt: string, ...args: unknown[]) => {
      let argIdx = 0;
      const formatted = String(fmt).replace(/%(\.\d+)?([dfsxXoc]|lf)/g, (_, prec: string | undefined, spec: string) => {
        const val = args[argIdx++];
        if (spec === 'd') return String(Math.trunc(Number(val ?? 0)));
        if (spec === 'c') return String(val ?? '');
        if (spec === 's') return String(val ?? '');
        if (spec === 'x') return (Math.trunc(Number(val ?? 0)) >>> 0).toString(16);
        if (spec === 'X') return (Math.trunc(Number(val ?? 0)) >>> 0).toString(16).toUpperCase();
        if (spec === 'o') return (Math.trunc(Number(val ?? 0)) >>> 0).toString(8);
        if (spec === 'f' || spec === 'lf') {
          const digits = prec ? Number(prec.slice(1)) : 6;
          return Number(val ?? 0).toFixed(digits);
        }
        return String(val ?? '');
      });
      outputChunks.push(formatted);
    };

    const __cin = (asInt: boolean) => {
      if (stdinTokenIdx >= stdinTokens.length) return asInt ? 0 : '';
      const tok = stdinTokens[stdinTokenIdx++];
      if (asInt) return parseInt(tok, 10) || 0;
      const num = Number(tok);
      return Number.isNaN(num) ? tok : num;
    };

    const _getch = () => {
      if (stdinCharIdx >= rawStdinChars.length) return 'x';
      return rawStdinChars[stdinCharIdx++];
    };
    const _getche = () => {
      const c = _getch();
      outputChunks.push(c);
      return c;
    };

    const __ifstream = (initialName?: string) => {
      let tokens: string[] = [];
      let idx = 0;
      const open = (filename: string) => {
        const key = Object.keys(filesCopy).find((k) => k.toLowerCase() === filename.toLowerCase()) ?? filename;
        const content = filesCopy[key];
        if (content === undefined) {
          throw new Error(`Runtime Error: Could not open input file "${filename}". Check the Virtual Files tab.`);
        }
        tokens = content.trim().split(/\s+/);
        idx = 0;
      };
      if (initialName) open(initialName);
      return {
        open,
        read: () => {
          if (idx >= tokens.length) return 0;
          const tok = tokens[idx++];
          const n = Number(tok);
          return Number.isNaN(n) ? tok : n;
        },
        close: () => {},
      };
    };

    const __ofstream = (initialName?: string) => {
      let fname = initialName ?? '';
      let buf = '';
      return {
        open: (filename: string) => {
          fname = filename;
          buf = '';
        },
        write: (...args: unknown[]) => {
          for (const a of args) {
            if (typeof a === 'number') buf += formatNum(a);
            else buf += String(a ?? '');
          }
        },
        close: () => {
          if (fname) filesCopy[fname] = buf.trimEnd();
        },
      };
    };

    const __arr = (size: number, fill: unknown) => {
      const len = Math.max(0, Math.min(Number(size) || 0, 10000));
      const a = new Array(len);
      for (let i = 0; i < len; i++) {
        a[i] = typeof fill === 'function' ? (fill as () => unknown)() : fill;
      }
      return a;
    };

    const __arr2d = (r: number, c: number, fill: unknown) => {
      return __arr(r, () => __arr(c, fill));
    };

    const __init2d = (r: number, c: number, flat: unknown[]) => {
      const m = __arr2d(r, c, 0);
      let k = 0;
      for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
          m[i][j] = flat[k++] ?? 0;
        }
      }
      return m;
    };

    const __tick = () => {
      if (++ops > 50000) {
        throw new Error('Execution Halted: Loop exceeded 50,000 iterations (possible infinite loop).');
      }
    };

    const __track = <T extends { __destroy?: () => void }>(obj: T): T => {
      trackedObjects.push(obj);
      return obj;
    };

    const runtimeEnv: Record<string, unknown> = {
      __cout,
      __cin,
      __ifstream,
      __ofstream,
      __arr,
      __arr2d,
      __init2d,
      __tick,
      __track,
      printf,
      endl,
      setw,
      setprecision,
      _getch,
      _getche,
      srand,
      rand,
      time,
      strlen: (s: string) => String(s ?? '').length,
      atoi: (s: string) => parseInt(String(s ?? '0'), 10) || 0,
      atof: (s: string) => parseFloat(String(s ?? '0')) || 0,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      asin: Math.asin,
      acos: Math.acos,
      atan: Math.atan,
      sinh: Math.sinh,
      cosh: Math.cosh,
      tanh: Math.tanh,
      sqrt: Math.sqrt,
      pow: Math.pow,
      exp: Math.exp,
      log: Math.log,
      log10: Math.log10,
      abs: (x: number) => Math.abs(Math.trunc(x)),
      fabs: Math.abs,
      floor: Math.floor,
      ceil: Math.ceil,
      PI: Math.PI,
    };

    const fullScript = `
"use strict";
${structJs}
${classJs}
function __main() {
${mainJs}
}
__main();
`;

    steps.push({
      stage: 'Link & Execute (.exe)',
      detail: 'Linked standard math, iostream & fstream runtimes',
    });

    const tExec0 = performance.now();
    const envKeys = Object.keys(runtimeEnv);
    const envVals = envKeys.map((k) => runtimeEnv[k]);
    const fn = new Function(...envKeys, fullScript);
    fn(...envVals);

    // Invoke destructors in reverse order (LIFO like C++ stack)
    for (let i = trackedObjects.length - 1; i >= 0; i--) {
      trackedObjects[i].__destroy?.();
    }

    const execTimeMs = Math.max(1, Math.round(performance.now() - tExec0));

    return {
      success: true,
      output: outputChunks.join(''),
      compileTimeMs,
      execTimeMs,
      updatedFiles: filesCopy,
      steps,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      output: '',
      error: message,
      compileTimeMs: Math.max(1, Math.round(performance.now() - t0)),
      execTimeMs: 0,
      updatedFiles: { ...virtualFiles },
      steps,
    };
  }
}
