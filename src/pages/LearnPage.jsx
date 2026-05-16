import React, { useState } from 'react';
import { Search, CheckCircle, Clock, Lock, ChevronDown, ChevronRight } from 'lucide-react';
import { LevelPill } from '../components/UI';

const FREE_LESSON_IDS = ['1-1', '1-2', '1-3'];
const FILTERS = ['All', 'Not Started', 'In Progress', 'Completed', 'Beginner', 'Intermediate'];

export default function LearnPage({ state, onLessonSelect, allPhases }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState({ 1: true });
  const { completedLessons } = state;

  const toggle = id => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const phaseStatus = phase => {
    const done = phase.lessons.filter(l => completedLessons.includes(l.id)).length;
    if (done === 0) return 'not-started';
    if (done === phase.lessons.length) return 'completed';
    return 'in-progress';
  };

  const lessonMatches = (lesson, phase) => {
    if (search && !lesson.title.toLowerCase().includes(search.toLowerCase()) && !phase.title.toLowerCase().includes(search.toLowerCase())) return false;
    const done = completedLessons.includes(lesson.id);
    if (filter === 'Completed' && !done) return false;
    if (filter === 'Not Started' && done) return false;
    if (filter === 'In Progress') { const ps = phaseStatus(phase); if (ps !== 'in-progress') return false; }
    if (filter === 'Beginner' && phase.level !== 'Beginner') return false;
    if (filter === 'Intermediate' && phase.level !== 'Intermediate') return false;
    return true;
  };

  const visiblePhases = allPhases.filter(p => p.lessons.some(l => lessonMatches(l, p)));

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.2px' }}>Course Curriculum</h1>
        <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>{allPhases.length} phases · {allPhases.flatMap(p => p.lessons).length} lessons</p>
      </div>

      {/* Free trial notice */}
      {!state.isPro && (
        <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '9px', padding: '14px 18px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#1E40AF', marginBottom: '2px' }}>Free Preview — 3 lessons included</div>
            <div style={{ fontSize: '12px', color: '#3B82F6' }}>Unlock all 50+ lessons and the certificate for $50</div>
          </div>
          <div style={{ background: '#0F2D5A', color: '#fff', borderRadius: '7px', padding: '8px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            Upgrade — $50
          </div>
        </div>
      )}

      {/* Search & filters */}
      <div style={{ marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search lessons..."
            style={{ width: '100%', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 14px 10px 36px', color: '#0F172A', fontSize: '14px', outline: 'none', fontFamily: 'Inter, sans-serif' }} />
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? '#0F2D5A' : '#FFFFFF', border: `1px solid ${filter === f ? '#0F2D5A' : '#E2E8F0'}`, color: filter === f ? '#fff' : '#64748B', borderRadius: '7px', padding: '6px 13px', fontSize: '12px', fontWeight: '500', cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all 0.12s' }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Phase list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {visiblePhases.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <div style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '12px' }}>No lessons match your filters.</div>
            <button onClick={() => { setSearch(''); setFilter('All'); }} style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1E40AF', borderRadius: '7px', padding: '8px 16px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Clear filters</button>
          </div>
        ) : visiblePhases.map(phase => {
          const status = phaseStatus(phase);
          const done = phase.lessons.filter(l => completedLessons.includes(l.id)).length;
          const pct = Math.round((done / phase.lessons.length) * 100);
          const isExpanded = !!expanded[phase.id];
          const visible = phase.lessons.filter(l => lessonMatches(l, phase));

          return (
            <div key={phase.id} style={{ background: '#FFFFFF', border: `1px solid ${status === 'in-progress' ? '#BFDBFE' : '#E2E8F0'}`, borderRadius: '10px', overflow: 'hidden' }}>
              <button onClick={() => toggle(phase.id)} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'Inter, sans-serif' }}>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <span style={{ fontWeight: '600', fontSize: '14px', color: '#0F172A' }}>{phase.title}</span>
                    <LevelPill level={phase.level} />
                    {status === 'completed' && <span style={{ fontSize: '12px', color: '#059669', fontWeight: '500' }}>Complete</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ flex: 1, background: '#E2E8F0', borderRadius: '999px', height: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: status === 'completed' ? '#059669' : '#0F2D5A', borderRadius: '999px' }} />
                    </div>
                    <span style={{ fontSize: '11px', color: '#94A3B8', flexShrink: 0 }}>{done}/{phase.lessons.length}</span>
                  </div>
                </div>
                <div style={{ color: '#CBD5E1', flexShrink: 0 }}>
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </div>
              </button>

              {isExpanded && (
                <div style={{ borderTop: '1px solid #F1F5F9' }}>
                  {visible.map((lesson, i) => {
                    const isDone = completedLessons.includes(lesson.id);
                    const isFree = FREE_LESSON_IDS.includes(lesson.id);
                    const isLocked = !isFree && !state.isPro;
                    return (
                      <button key={lesson.id} onClick={() => !isLocked && onLessonSelect(lesson)}
                        style={{ width: '100%', background: 'none', border: 'none', cursor: isLocked ? 'default' : 'pointer', padding: '12px 18px 12px 52px', borderBottom: i < visible.length - 1 ? '1px solid #F8FAFC' : 'none', display: 'flex', alignItems: 'center', gap: '10px', transition: 'background 0.1s', fontFamily: 'Inter, sans-serif', textAlign: 'left' }}
                        onMouseEnter={e => { if (!isLocked) e.currentTarget.style.background = '#F8FAFC'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}>
                        {isDone ? <CheckCircle size={15} color="#059669" style={{ flexShrink: 0 }} />
                          : isLocked ? <Lock size={14} color="#CBD5E1" style={{ flexShrink: 0 }} />
                          : <div style={{ width: '15px', height: '15px', borderRadius: '50%', border: '1.5px solid #CBD5E1', flexShrink: 0 }} />}
                        <span style={{ flex: 1, fontSize: '13px', fontWeight: '500', color: isDone ? '#94A3B8' : isLocked ? '#CBD5E1' : '#0F172A' }}>{lesson.title}</span>
                        <div style={{ display: 'flex', gap: '10px', flexShrink: 0, alignItems: 'center' }}>
                          {isFree && !isDone && <span style={{ fontSize: '10px', fontWeight: '600', color: '#059669', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '4px', padding: '1px 7px' }}>Free</span>}
                          <span style={{ fontSize: '11px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Clock size={10} /> {lesson.time}m
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
