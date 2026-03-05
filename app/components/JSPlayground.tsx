'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface JSPlaygroundProps {
  lesson: any;
  onComplete: (xp: number) => void;
  currentXP: number;
}

function buildDoc(html: string, code: string) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>body{font-family:Arial,sans-serif;margin:0;padding:16px}</style>
</head><body>
${html}
<script>
function _err(msg){
  var ids=['result','output','cartDisplay','shopDisplay','taskList'];
  for(var i=0;i<ids.length;i++){var e=document.getElementById(ids[i]);if(e){e.innerHTML='<b style="color:#dc2626">❌ '+msg+'</b>';return;}}
  document.body.innerHTML+='<b style="color:#dc2626">❌ '+msg+'</b>';
}
window.onerror=function(msg){_err(msg);return true;};
try{${code.replace(/\\/g,'\\\\').replace(/`/g,'\\`')}}catch(e){}
window.addEventListener('message',function(e){
  if(e.data&&e.data.type==='run'){try{eval(e.data.code);}catch(err){_err(err.message);}}
});
</script>
</body></html>`;
}

function formatHtml(html: string) {
  return html
    .replace(/></g, '>\n<')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0)
    .join('\n');
}

function decodeHtml(html: string) {
  return html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}

function extractParts(raw: string) {
  const decoded = decodeHtml(raw);
  const styleMatch = decoded.match(/<style>([\.\s\S]*?)<\/style>/);
  const css = styleMatch
    ? styleMatch[1].replace(/([{};])/g, '$1\n').replace(/\n+/g, '\n').trim()
    : '';
  const html = formatHtml(decoded.replace(/<style>[\.\s\S]*?<\/style>/, '').trim());
  return { html, css };
}

export default function JSPlayground({ lesson, onComplete, currentXP }: JSPlaygroundProps) {
  const [jsCode, setJsCode] = useState(lesson.starterCode);
  const [htmlCode, setHtmlCode] = useState(() => extractParts(lesson.html).html);
  const [cssCode, setCssCode] = useState(() => extractParts(lesson.html).css);
  const [tab, setTab] = useState<'js' | 'html' | 'css'>('js');
  const [showHint, setShowHint] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizResult, setQuizResult] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(() => buildDoc(decodeHtml(lesson.html), lesson.starterCode));
  const [previewKey, setPreviewKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const parts = extractParts(lesson.html);
    setJsCode(lesson.starterCode);
    setHtmlCode(parts.html);
    setCssCode(parts.css);
    setTab('js');
    setShowHint(false);
    setShowQuiz(false);
    setQuizAnswer('');
    setQuizResult(null);
    setCompleted(false);
    setPreviewDoc(buildDoc(decodeHtml(lesson.html), lesson.starterCode));
    setPreviewKey(k => k + 1);
  }, [lesson.id]);

  const runCode = () => {
    const fullHtml = cssCode ? `<style>\n${cssCode}\n</style>\n${htmlCode}` : htmlCode;
    const doc = buildDoc(fullHtml, jsCode);
    setPreviewDoc(doc);
    setPreviewKey(k => k + 1);
  };

  const checkAnswer = () => {
    const a = quizAnswer.trim().toLowerCase();
    const e = lesson.quiz.answer.toLowerCase();
    const correct = a === e || a.includes(e) || e.includes(a);
    setQuizResult(correct ? 'correct' : 'wrong');
    if (correct && !completed) {
      setCompleted(true);
      setTimeout(() => { onComplete(lesson.xpReward); setShowQuiz(false); }, 1400);
    }
  };

  const tabBtn = (label: string, value: 'js' | 'html' | 'css') => (
    <button
      onClick={() => setTab(value)}
      style={{
        padding: '4px 14px', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 'bold',
        background: tab === value ? '#1e1e1e' : '#0d1117',
        color: tab === value ? (value === 'js' ? '#fbbf24' : value === 'html' ? '#60a5fa' : '#4ade80') : '#6b7280',
        borderBottom: tab === value ? `2px solid ${value === 'js' ? '#fbbf24' : value === 'html' ? '#60a5fa' : '#4ade80'}` : '2px solid transparent',
      }}
    >{label}</button>
  );

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#1e1e1e' }}>

      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', background: '#111827', borderBottom: '1px solid #374151', flexShrink: 0 }}>
        <div>
          <span style={{ color: '#a78bfa', fontWeight: 'bold', fontSize: 14 }}>
            {lesson.id}. {lesson.title}
            {completed && <span style={{ marginLeft: 8, background: '#16a34a', color: 'white', padding: '2px 8px', borderRadius: 10, fontSize: 11 }}>✅ Done</span>}
          </span>
          <span style={{ color: '#6b7280', fontSize: 12, marginLeft: 10 }}>{lesson.description}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: '#fbbf24', fontSize: 13, fontWeight: 'bold' }}>⭐ {currentXP} XP</span>
          <button onClick={() => setShowHint(h => !h)}
            style={{ background: showHint ? '#fbbf24' : '#374151', color: showHint ? '#78350f' : '#d1d5db', border: 'none', borderRadius: 6, padding: '5px 11px', cursor: 'pointer', fontSize: 12 }}>
            💡 Hint
          </button>
          <button onClick={() => { setShowQuiz(true); setQuizResult(null); setQuizAnswer(''); }}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: 6, padding: '5px 11px', cursor: 'pointer', fontSize: 12 }}>
            🏆 Quiz
          </button>
          <button onClick={runCode}
            style={{ background: '#16a34a', color: 'white', border: 'none', borderRadius: 6, padding: '5px 14px', cursor: 'pointer', fontWeight: 'bold', fontSize: 13 }}>
            ▶ Run
          </button>
        </div>
      </div>

      {/* Concept tags */}
      <div style={{ display: 'flex', gap: 6, padding: '6px 14px', background: '#111827', borderBottom: '1px solid #1f2937', flexWrap: 'wrap', flexShrink: 0 }}>
        {lesson.concepts?.map((c: string) => (
          <span key={c} style={{ background: '#312e81', color: '#a5b4fc', padding: '2px 8px', borderRadius: 10, fontSize: 11 }}>{c}</span>
        ))}
      </div>

      {/* Split */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>

        {/* Editor column */}
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column', borderRight: '1px solid #374151' }}>

          {/* JS / HTML tabs */}
        <div style={{ display: 'flex', background: '#0d1117', borderBottom: '1px solid #374151', flexShrink: 0 }}>
            {tabBtn('JS', 'js')}
            {tabBtn('HTML', 'html')}
            {tabBtn('CSS', 'css')}
          </div>

          <div style={{ flex: 1, minHeight: 0 }}>
            {tab === 'js' && (
              <Editor height="100%" language="javascript" value={jsCode}
                onChange={(v) => setJsCode(v ?? '')} theme="vs-dark"
                options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false, lineNumbers: 'on', wordWrap: 'on', tabSize: 2, automaticLayout: true }}
              />
            )}
            {tab === 'html' && (
              <Editor height="100%" language="html" value={htmlCode}
                onChange={(v) => setHtmlCode(v ?? '')} theme="vs-dark"
                options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false, lineNumbers: 'on', wordWrap: 'on', tabSize: 2, automaticLayout: true }}
              />
            )}
            {tab === 'css' && (
              <Editor height="100%" language="css" value={cssCode}
                onChange={(v) => setCssCode(v ?? '')} theme="vs-dark"
                options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false, lineNumbers: 'on', wordWrap: 'on', tabSize: 2, automaticLayout: true }}
              />
            )}
          </div>

          {showHint && (
            <div style={{ padding: '10px 14px', background: '#1c1a00', borderTop: '1px solid #713f12', flexShrink: 0 }}>
              <span style={{ color: '#fbbf24', fontWeight: 'bold', fontSize: 12 }}>💡 Hint: </span>
              <span style={{ color: '#fde68a', fontSize: 12 }}>{lesson.hint}</span>
            </div>
          )}
          <div style={{ padding: '8px 14px', background: '#052e16', borderTop: '1px solid #166534', flexShrink: 0 }}>
            <span style={{ color: '#4ade80', fontWeight: 'bold', fontSize: 12 }}>🎯 Challenge: </span>
            <span style={{ color: '#86efac', fontSize: 12 }}>{lesson.challenge}</span>
          </div>
        </div>

        {/* Preview */}
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '6px 12px', background: '#111827', borderBottom: '1px solid #1f2937', color: '#6b7280', fontSize: 12, flexShrink: 0 }}>
            👁️ Preview — press <strong style={{ color: '#4ade80' }}>▶ Run</strong> to execute
          </div>
          <iframe
            key={previewKey}
            ref={iframeRef}
            sandbox="allow-scripts"
            srcDoc={previewDoc}
            style={{ flex: 1, border: 'none', background: 'white' }}
          />
        </div>
      </div>

      {/* Quiz modal */}
      {showQuiz && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: '#1f2937', border: '1px solid #374151', borderRadius: 12, padding: 24, maxWidth: 420, width: '90%' }}>
            <h3 style={{ margin: '0 0 14px', color: '#f9fafb', fontSize: 17 }}>🏆 Quiz — Lesson {lesson.id}</h3>
            <p style={{ margin: '0 0 14px', color: '#d1d5db', fontSize: 14 }}>{lesson.quiz.question}</p>
            <input autoFocus type="text" value={quizAnswer}
              onChange={(e) => { setQuizAnswer(e.target.value); setQuizResult(null); }}
              onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              placeholder="Your answer..."
              style={{ width: '100%', padding: 10, background: '#111827', border: '1px solid #374151', borderRadius: 8, color: 'white', fontSize: 14, boxSizing: 'border-box', marginBottom: 12, outline: 'none' }}
            />
            {quizResult === 'correct' && <div style={{ padding: 10, background: '#052e16', border: '1px solid #166534', borderRadius: 8, color: '#4ade80', marginBottom: 12 }}>✅ Correct! +{lesson.xpReward} XP earned!</div>}
            {quizResult === 'wrong' && <div style={{ padding: 10, background: '#450a0a', border: '1px solid #991b1b', borderRadius: 8, color: '#f87171', marginBottom: 12 }}>❌ Not quite — try again! 🤔</div>}
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={checkAnswer} style={{ flex: 1, padding: 10, background: '#7c3aed', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 'bold' }}>Submit</button>
              <button onClick={() => setShowQuiz(false)} style={{ padding: '10px 16px', background: '#374151', color: '#d1d5db', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
