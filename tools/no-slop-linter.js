#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const BANNED = [
  'delve', 'tapestry', 'pivotal', 'underscore', 'foster', 'testament',
  'enhance', 'crucial', 'intricate', 'landscape', 'vibrant', 'seamless',
  'groundbreaking', 'transformative', 'innovative', 'multifaceted', 'nuanced',
  'embark', 'beacon', 'realm', 'symphony', 'synergy', 'leverage', 'utilize',
  'boasts', 'serves as', 'garner', 'interplay', 'meticulously', 'enduring',
  'align with', 'showcasing', 'highlighting', 'emphasizing', 'reflecting',
  'ensuring', 'breathtaking', 'captivating', 'must-visit',
  'rich cultural history', "it's important to note", 'worth noting',
  'in conclusion', 'overall', 'in summary', 'experts say', 'studies show'
];

// These patterns are intentionally limited to constructions that regex can
// identify with reasonable precision. Context-dependent "rather than" and
// "from ... to ..." phrases are left to the human review.
const PATTERNS = [
  {
    name: 'binary contrast: not X, it is Y',
    re: /\bit(?:'|’)s\s+not\b[^.!?;]{1,180}[,;:]\s*(?:it(?:'|’)s|it is)\b/gi
  },
  {
    name: 'not just X, it is Y',
    re: /\bit(?:'|’)s\s+not\s+just\b[^.!?;]{1,180}[,;:]\s*(?:it(?:'|’)s|it is)\b/gi
  },
  {
    name: 'not only X but also Y',
    re: /\bnot\s+only\b[^.!?;]{1,180}\bbut\s+also\b/gi
  },
  {
    name: 'no X, no Y, just Z',
    re: /\bno\b[^,;.!?]{1,80},\s*no\b[^,;.!?]{1,80},\s*just\b/gi
  },
  { name: 'em dash', re: /—/g }
];

const STOP_WORDS = new Set((
  'the and for are but not you your with that this was were from have has had ' +
  'will would can could should into about there their they them then than when ' +
  'what who how all any our out its it is a an to of in on as at by be or if ' +
  'we i my me he she his her do does did so such these those been being may ' +
  'might must shall than too very also per via etc'
).split(/\s+/));

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
}

function lineAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

function findOccurrences(text, regex, label, type) {
  const results = [];
  regex.lastIndex = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    results.push({
      type,
      label,
      match: match[0],
      index: match.index,
      line: lineAt(text, match.index)
    });
    if (match[0].length === 0) regex.lastIndex++;
  }
  return results;
}

function countSentences(text) {
  // Avoid splitting at common abbreviations and decimal points.
  const protectedText = text
    .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e)\./gi, m => m.replace(/\./g, '\u0001'))
    .replace(/(\d)\.(\d)/g, '$1\u0001$2');
  const matches = protectedText.match(/[.!?]+(?=\s|$|["')\]])/g);
  return matches ? matches.length : 0;
}

function countWords(text) {
  return (text.match(/\b[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*\b/gu) || []).length;
}

function repeatedWords(text) {
  const words = (text.toLocaleLowerCase().match(/[\p{L}][\p{L}'’-]{2,}/gu) || [])
    .map(word => word.replace(/[’]/g, "'"))
    .filter(word => !STOP_WORDS.has(word));

  const frequency = new Map();
  for (const word of words) frequency.set(word, (frequency.get(word) || 0) + 1);

  return [...frequency.entries()]
    .filter(([, count]) => count > 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word, count]) => ({ word, count }));
}

function lint(text) {
  const findings = [];

  for (const term of BANNED) {
    const escaped = escapeRegex(term);
    // Suffix matching is limited to simple forms and only applies to
    // single-word entries. Multiword phrases are checked as written.
    const suffix = /^[a-z]+$/i.test(term) ? '(?:s|es|ed|ing)?' : '';
    const regex = new RegExp(`\\b${escaped}${suffix}\\b`, 'giu');
    findings.push(...findOccurrences(text, regex, term, 'banned wording'));
  }

  for (const pattern of PATTERNS) {
    findings.push(...findOccurrences(text, pattern.re, pattern.name, 'pattern'));
  }

  findings.sort((a, b) => a.index - b.index);

  const repeated = repeatedWords(text);
  const words = countWords(text);
  const sentences = countSentences(text);
  const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).length : 0;

  return {
    summary: {
      characters: text.length,
      words,
      sentences,
      paragraphs,
      issueCount: findings.length,
      repeatedWordCount: repeated.length
    },
    findings,
    repeatedWords: repeated,
    notes: [
      'Regex findings are prompts for human review, not automatic proof of poor writing.',
      'Context-dependent rhetorical contrasts and false from-to ranges require human judgment.',
      'Sentence counts are estimates and may differ for unusual punctuation or abbreviations.'
    ]
  };
}

const inputFile = process.argv[2];
if (!inputFile) {
  console.error('Usage: node tools/no-slop-linter.js path/to/draft.txt');
  process.exit(2);
}

const resolved = path.resolve(inputFile);
try {
  const report = lint(fs.readFileSync(resolved, 'utf8'));
  console.log(JSON.stringify({ file: resolved, ...report }, null, 2));
  process.exit(report.summary.issueCount || report.summary.repeatedWordCount ? 1 : 0);
} catch (error) {
  console.error(`Cannot read ${resolved}: ${error.message}`);
  process.exit(2);
}
