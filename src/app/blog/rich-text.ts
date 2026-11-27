import { CodeLanguage } from './posts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Renders `inline code` and **bold** from trusted, local post content. */
export function renderInline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

const csharpKeywords = [
  'abstract', 'as', 'async', 'await', 'base', 'bool', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'decimal', 'default', 'do', 'double', 'else', 'enum', 'false', 'finally', 'for', 'foreach', 'get', 'if',
  'in', 'init', 'int', 'interface', 'internal', 'is', 'long', 'namespace', 'new', 'not', 'null', 'object',
  'out', 'override', 'private', 'protected', 'public', 'readonly', 'record', 'ref', 'required', 'return',
  'sealed', 'set', 'static', 'string', 'struct', 'switch', 'this', 'throw', 'true', 'try', 'typeof', 'using',
  'var', 'virtual', 'void', 'when', 'where', 'while', 'with', 'yield'
];

const sqlKeywords = [
  'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'ORDER', 'AS', 'SUM', 'COUNT', 'JOIN', 'LEFT', 'INNER', 'ON',
  'AND', 'OR', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'TOP', 'DESC', 'ASC'
];

const patterns: Record<CodeLanguage, RegExp> = {
  csharp: new RegExp(
    [
      '(\\/\\/.*$)',
      '("""[\\s\\S]*?"""|\\$?@?"(?:[^"\\\\\\n]|\\\\.)*")',
      '\\b(\\d+(?:\\.\\d+)?[mMdDfFL]?)\\b',
      `\\b(${csharpKeywords.join('|')})\\b`,
      '\\b([A-Z][A-Za-z0-9_]*)\\b'
    ].join('|'),
    'gm'
  ),
  json: /()("(?:[^"\\\n]|\\.)*")|\b(\d+(?:\.\d+)?|true|false|null)\b/gm,
  sql: new RegExp(`(--.*$)|('(?:[^']|'')*')|\\b(\\d+)\\b|\\b(${sqlKeywords.join('|')})\\b`, 'gm')
};

const tokenClasses = ['tok-comment', 'tok-string', 'tok-number', 'tok-keyword', 'tok-type'];

/** Small, dependency-free syntax highlighter for article code samples. */
export function highlight(code: string, lang: CodeLanguage): string {
  const pattern = patterns[lang];
  pattern.lastIndex = 0;
  let html = '';
  let cursor = 0;

  for (const match of code.matchAll(pattern)) {
    const groupIndex = match.slice(1).findIndex(group => group !== undefined && group !== '');
    if (groupIndex < 0) continue;
    html += escapeHtml(code.slice(cursor, match.index));
    html += `<span class="${tokenClasses[groupIndex]}">${escapeHtml(match[0])}</span>`;
    cursor = match.index! + match[0].length;
  }

  return html + escapeHtml(code.slice(cursor));
}
