'use client';

import { useEffect, useState } from 'react';

const ICONS: Record<number, string> = { 1:'👋', 2:'📦', 3:'📊', 4:'🔧', 5:'🛒', 6:'🔁', 7:'🎮', 8:'📝', 9:'🌡️', 10:'🏆' };

interface TemplateGalleryProps {
  onSelectLesson: (lesson: any) => void;
  onClose: () => void;
}

export default function TemplateGallery({ onSelectLesson, onClose }: TemplateGalleryProps) {
  const [lessons, setLessons] = useState<any[]>([]);

  useEffect(() => {
    fetch('/curriculum/js-course.json')
      .then(r => r.json())
      .then(d => setLessons(d.lessons));
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}>
      <div style={{ background: 'white', borderRadius: 12, padding: 24, maxWidth: 720, width: '90%', maxHeight: '80vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 'bold' }}>🎨 Choose a Template</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#6b7280' }}>×</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {lessons.map(lesson => (
            <div key={lesson.id} onClick={() => { onSelectLesson(lesson); onClose(); }}
              style={{ padding: 16, border: '2px solid #e5e7eb', borderRadius: 10, cursor: 'pointer', transition: 'all 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = '#7c3aed')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{ICONS[lesson.id]}</div>
              <div style={{ fontWeight: 'bold', fontSize: 14, marginBottom: 4 }}>{lesson.title}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>{lesson.description}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, background: '#ede9fe', color: '#7c3aed', padding: '2px 8px', borderRadius: 10 }}>{lesson.difficulty}</span>
                <span style={{ fontSize: 11, color: '#f59e0b', fontWeight: 'bold' }}>+{lesson.xpReward} XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
