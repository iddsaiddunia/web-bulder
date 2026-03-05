'use client';
import { useState, useEffect } from 'react';
import { LESSON_DATA } from './lessonData';

interface CurriculumViewerProps {
  onStartPractice: (lesson: any) => void;
}

export default function CurriculumViewer({ onStartPractice }: CurriculumViewerProps) {
  const [curriculum, setCurriculum] = useState<any>(null);
  const [activeModule, setActiveModule] = useState<any>(null);
  const [activeLesson, setActiveLesson] = useState<string | null>(null);

  useEffect(() => {
    fetch('/curriculum/web-dev-curriculum.json')
      .then(r => r.json())
      .then(d => {
        const c = d.webDevelopmentCurriculum;
        setCurriculum(c);
        setActiveModule(c.modules[0]);
        setActiveLesson(c.modules[0].lessons[0]);
      });
  }, []);

  const lesson = activeLesson ? LESSON_DATA[activeLesson] : null;

  const MODULE_COLORS: Record<string, string> = {
    'html-basics': '#f97316',
    'css-basics': '#3b82f6',
    'javascript-basics': '#eab308',
    'frontend-frameworks': '#8b5cf6',
    'backend-basics': '#10b981',
    'full-stack': '#ec4899',
    'advanced-topics': '#6366f1',
  };

  if (!curriculum) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', fontSize: 18, color: '#6b7280' }}>
      Loading curriculum...
    </div>
  );

  const color = activeModule ? (MODULE_COLORS[activeModule.id] || '#7c3aed') : '#7c3aed';

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 70px)', fontFamily: 'Arial, sans-serif' }}>

      {/* Left sidebar — modules */}
      <div style={{ width: 220, background: '#111827', overflowY: 'auto', flexShrink: 0 }}>
        <div style={{ padding: '14px 12px 8px', color: '#9ca3af', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>
          Modules
        </div>
        {curriculum.modules.map((mod: any) => {
          const mc = MODULE_COLORS[mod.id] || '#7c3aed';
          const isActive = activeModule?.id === mod.id;
          return (
            <div key={mod.id}
              onClick={() => { setActiveModule(mod); setActiveLesson(mod.lessons[0]); }}
              style={{ padding: '10px 14px', cursor: 'pointer', borderLeft: isActive ? `3px solid ${mc}` : '3px solid transparent', background: isActive ? 'rgba(255,255,255,0.05)' : 'transparent', color: isActive ? 'white' : '#9ca3af', fontSize: 13, transition: 'all 0.15s' }}>
              {mod.title}
            </div>
          );
        })}
      </div>

      {/* Middle — lessons list */}
      <div style={{ width: 220, background: '#1f2937', overflowY: 'auto', flexShrink: 0, borderRight: '1px solid #374151' }}>
        {activeModule && (
          <>
            <div style={{ padding: '14px 12px 4px', color: '#9ca3af', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>
              Lessons
            </div>
            <div style={{ padding: '0 8px 8px', color: '#6b7280', fontSize: 12 }}>{activeModule.description}</div>
            {activeModule.lessons.map((name: string, i: number) => {
              const isActive = activeLesson === name;
              return (
                <div key={name}
                  onClick={() => setActiveLesson(name)}
                  style={{ padding: '9px 14px', cursor: 'pointer', background: isActive ? `${color}22` : 'transparent', borderLeft: isActive ? `3px solid ${color}` : '3px solid transparent', color: isActive ? 'white' : '#9ca3af', fontSize: 13, transition: 'all 0.15s' }}>
                  <span style={{ color: isActive ? color : '#4b5563', marginRight: 8, fontSize: 11 }}>{i + 1}.</span>
                  {name}
                </div>
              );
            })}
            {activeModule.practiceProjects?.length > 0 && (
              <div style={{ margin: '12px 8px', padding: '10px', background: '#111827', borderRadius: 8 }}>
                <div style={{ color: '#6b7280', fontSize: 11, fontWeight: 'bold', marginBottom: 6 }}>🏗️ PROJECTS</div>
                {activeModule.practiceProjects.map((p: string) => (
                  <div key={p} style={{ color: '#9ca3af', fontSize: 12, padding: '3px 0' }}>• {p}</div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Right — lesson content */}
      <div style={{ flex: 1, overflowY: 'auto', background: '#f9fafb' }}>
        {activeLesson && (
          <div style={{ maxWidth: 800, margin: '0 auto', padding: 32 }}>

            {/* Header */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'inline-block', background: color, color: 'white', padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 'bold', marginBottom: 10 }}>
                {activeModule?.title}
              </div>
              <h1 style={{ margin: '0 0 8px', fontSize: 26, color: '#111827' }}>{activeLesson}</h1>
              {lesson && <p style={{ margin: 0, color: '#6b7280', fontSize: 15 }}>{lesson.theory.split('.')[0]}.</p>}
            </div>

            {lesson ? (
              <>
                {/* Theory */}
                <div style={{ background: 'white', border: `1px solid ${color}44`, borderLeft: `4px solid ${color}`, borderRadius: 8, padding: 20, marginBottom: 20 }}>
                  <div style={{ fontWeight: 'bold', color, marginBottom: 10, fontSize: 15 }}>📖 What You'll Learn</div>
                  <p style={{ margin: 0, color: '#374151', lineHeight: 1.8, fontSize: 15 }}>{lesson.theory}</p>
                </div>

                {/* Example */}
                <div style={{ background: '#1e1e1e', borderRadius: 8, marginBottom: 20, overflow: 'hidden' }}>
                  <div style={{ padding: '10px 16px', background: '#111827', color: '#9ca3af', fontSize: 13, fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>💡 Example Code</span>
                    <span style={{ fontSize: 11, color: '#4b5563' }}>Read and understand this</span>
                  </div>
                  <pre style={{ margin: 0, padding: '16px 20px', color: '#d4d4d4', fontFamily: 'monospace', fontSize: 13, lineHeight: 1.7, overflowX: 'auto' }}>
                    {lesson.example}
                  </pre>
                </div>

                {/* Try it */}
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderLeft: '4px solid #16a34a', borderRadius: 8, padding: 20, marginBottom: 24 }}>
                  <div style={{ fontWeight: 'bold', color: '#16a34a', marginBottom: 8, fontSize: 15 }}>🎯 Try It Yourself</div>
                  <p style={{ margin: '0 0 16px', color: '#374151', fontSize: 15 }}>{lesson.tryIt}</p>
                  <button
                    onClick={() => onStartPractice({ title: activeLesson, task: lesson.tryIt, elements: ['heading', 'paragraph'] })}
                    style={{ background: '#16a34a', color: 'white', border: 'none', borderRadius: 8, padding: '10px 24px', fontSize: 15, fontWeight: 'bold', cursor: 'pointer' }}>
                    🚀 Open in Builder
                  </button>
                </div>

                {/* Nav buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  {(() => {
                    const lessons = activeModule?.lessons || [];
                    const idx = lessons.indexOf(activeLesson);
                    return (
                      <>
                        <button
                          disabled={idx === 0}
                          onClick={() => setActiveLesson(lessons[idx - 1])}
                          style={{ padding: '8px 20px', borderRadius: 8, border: '1px solid #d1d5db', background: 'white', cursor: idx === 0 ? 'not-allowed' : 'pointer', color: idx === 0 ? '#9ca3af' : '#374151', fontSize: 14 }}>
                          ← Previous
                        </button>
                        <span style={{ color: '#9ca3af', fontSize: 13, alignSelf: 'center' }}>{idx + 1} / {lessons.length}</span>
                        <button
                          disabled={idx === lessons.length - 1}
                          onClick={() => setActiveLesson(lessons[idx + 1])}
                          style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: idx === lessons.length - 1 ? '#e5e7eb' : color, cursor: idx === lessons.length - 1 ? 'not-allowed' : 'pointer', color: idx === lessons.length - 1 ? '#9ca3af' : 'white', fontSize: 14, fontWeight: 'bold' }}>
                          Next →
                        </button>
                      </>
                    );
                  })()}
                </div>
              </>
            ) : (
              <div style={{ background: 'white', borderRadius: 8, padding: 24, color: '#6b7280', fontSize: 15 }}>
                <p>📝 Content for <strong>{activeLesson}</strong> is coming soon!</p>
                <p>In the meantime, try building something in the Builder tab.</p>
                <button
                  onClick={() => onStartPractice({ title: activeLesson, task: 'Practice with the builder', elements: ['heading', 'paragraph'] })}
                  style={{ background: color, color: 'white', border: 'none', borderRadius: 8, padding: '10px 24px', fontSize: 15, fontWeight: 'bold', cursor: 'pointer' }}>
                  🚀 Open in Builder
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
