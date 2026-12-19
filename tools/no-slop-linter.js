#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const banned = [
  'delve','tapestry','pivotal','underscore','foster','testament','enhance','crucial','intricate','landscape','vibrant','seamless','groundbreaking','transformative','innovative','multifaceted','nuanced','embark','beacon','realm','symphony','synergy','leverage','utilize','boasts','serves as','garner','interplay','meticulously','enduring','align with','showcasing','highlighting','emphasizing','reflecting','ensuring','breathtaking','captivating','must-visit','rich cultural history',"it's important to note",'worth noting','in conclusion','overall','in summary','experts say','studies show'
];
const patterns = [
  {name:'binary contrast: not X, it is Y', re:/\bit['’]?s\s+not\b[^.!?;]{1,180}[,;:]\s*(?:it['’]?s|it is)\b/gi},
  {name:'not just X, it is Y', re:/\bit['’]?s\s+not\s+just\b[^.!?;]{1,180}[,;:]\s*(?:it['’]?s|it is)\b/gi},
  {name:'not only X but also Y', re:/\bnot\s+only\b[^.!?;]{1,180}\bbut\s+also\b/gi},
  {name:'no X, no Y, just Z', re:/\bno\b[^,;.!?]{1,80},\s*no\b[^,;.!?]{1,80},\s*just\b/gi},
  {name:'rhetorical rather-than contrast', re:/\b\w[\w'-]*(?:\s+\w[\w'-]*){0,5}\s+rather\s+than\s+\w/gi},
  {name:'possible false from-to range', re:/\bfrom\s+[^.!?]{1,100}\s+to\s+[^.!?]{1,100}/gi},
  {name:'em dash', re:/—/g}
];
function occurrences(text, re, label) {
  const out=[]; let m; re.lastIndex=0;
  while ((m=re.exec(text))!==null) {
    const before=text.slice(0,m.index); const line=before.split('\n').length;
    out.push({type:label, match:m[0], index:m.index, line});
    if (m[0].length===0) re.lastIndex++;
  }
  return out;
}
function lint(text) {
  const findings=[];
  for (const term of banned) {
    const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');
    const inflected=/^[a-z]+$/i.test(term) ? '(?:s|es|ed|ing)?' : '';
    findings.push(...occurrences(text,new RegExp(`\\b${escaped}${inflected}\\b`,'gi'),'banned term'));
  }
  for (const p of patterns) findings.push(...occurrences(text,p.re,p.name));
  const words=(text.toLowerCase().match(/[a-z][a-z'-]{2,}/g)||[]).filter(w=>!new Set(['the','and','for','are','but','not','you','your','with','that','this','was','were','from','have','has','had','will','would','can','could','should','into','about','there','their','they','them','then','than','when','what','who','how','all','any','our','out','its','it','is','a','an','to','of','in','on','as','at','by','be','or','if','we','i','my','me']).has(w));
  const freq={}; for(const w of words) freq[w]=(freq[w]||0)+1;
  const repeated=Object.entries(freq).filter(([,n])=>n>2).sort((a,b)=>b[1]-a[1]).map(([word,count])=>({word,count}));
  const sentences=(text.match(/[^.!?]+[.!?]+(?=\s|$)/g)||[]).length;
  const paragraphs=text.trim()?text.trim().split(/\n\s*\n/).length:0;
  return {summary:{characters:text.length,words:(text.match(/\b[\w'-]+\b/g)||[]).length,sentences,paragraphs,issueCount:findings.length,repeatedWordCount:repeated.length},findings:findings.sort((a,b)=>a.index-b.index),repeatedWords:repeated};
}
const file=process.argv[2];
if(!file){console.error('Usage: node tools/no-slop-linter.js path/to/draft.txt');process.exit(2);}
const resolved=path.resolve(file);
try { const report=lint(fs.readFileSync(resolved,'utf8')); console.log(JSON.stringify({file:resolved,...report},null,2)); process.exit(report.summary.issueCount||report.summary.repeatedWordCount?1:0); }
catch(e){console.error(`Cannot read ${resolved}: ${e.message}`);process.exit(2);}
