import React from 'react';
import { Award, BookOpen, Target, TrendingUp } from 'lucide-react';
import { ProgressBar, BadgeCard, PageHeader } from '../components/UI';
import { BADGES } from '../data/curriculum';
import { getCurrentLevel, getNextLevel, LEVELS } from '../hooks/useAppState';

export default function ProgressPage({ state, allPhases, totalLessons }) {
  const { totalXP, completedLessons, completedPhases, streak, perfectQuizzes, quizResults, earnedBadges, completionPct } = state;
  const currentLevel = getCurrentLevel(totalXP);
  const nextLevel = getNextLevel(totalXP);
  const xpProgress = nextLevel ? totalXP - currentLevel.xp : totalXP;
  const xpRange = nextLevel ? nextLevel.xp - currentLevel.xp : totalXP;
  const quizList = Object.entries(quizResults).slice(-6).reverse();

  const skillGroups = [
    { label: 'Strategy', phaseIds: [1,2,3] }, { label: 'Content', phaseIds: [4,5] },
    { label: 'Social', phaseIds: [6,7] }, { label: 'SEO', phaseIds: [8] },
    { label: 'Paid Ads', phaseIds: [9] }, { label: 'Analytics', phaseIds: [11] },
    { label: 'Email', phaseIds: [10] }, { label: 'AI', phaseIds: [12] },
  ];
  const skillScores = skillGroups.map(sg => {
    const lessons = allPhases.filter(p => sg.phaseIds.includes(p.id)).flatMap(p => p.lessons);
    if (!lessons.length) return { ...sg, score: 0 };
    return { ...sg, score: Math.round((lessons.filter(l => completedLessons.includes(l.id)).length / lessons.length) * 100) };
  });

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.2px' }}>Your Progress</h1>
        <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>Track your marketing education journey</p>
      </div>

      {/* Level + XP */}
      <div style={{ background: '#0F2D5A', borderRadius: '12px', padding: '24px 28px', marginBottom: '20px', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#93C5FD', marginBottom: '5px' }}>Current Level</div>
            <div style={{ fontSize: '22px', fontWeight: '700' }}>{currentLevel.name}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px' }}>{totalXP.toLocaleString()}</div>
            <div style={{ fontSize: '12px', color: '#93C5FD' }}>Total XP</div>
          </div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '999px', height: '5px', overflow: 'hidden', marginBottom: '6px' }}>
          <div style={{ height: '100%', width: `${Math.round((xpProgress / (xpRange || 1)) * 100)}%`, background: '#FFFFFF', borderRadius: '999px', transition: 'width 0.5s ease' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#93C5FD' }}>
          <span>{currentLevel.name}</span>
          {nextLevel ? <span>{(nextLevel.xp - totalXP).toLocaleString()} XP to {nextLevel.name}</span> : <span style={{ color: '#FCD34D', fontWeight: '600' }}>Maximum level reached</span>}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginBottom: '20px' }}>
        {[
          { label: 'Lessons', value: completedLessons.length, sub: `of ${totalLessons}` },
          { label: 'Streak', value: `${streak}d`, sub: streak > 0 ? 'current' : 'no streak' },
          { label: 'Badges', value: earnedBadges.length, sub: `of ${BADGES.length}` },
          { label: 'Perfect Quizzes', value: perfectQuizzes },
          { label: 'Phases Done', value: completedPhases.length, sub: `of ${allPhases.length}` },
        ].map(({ label, value, sub }) => (
          <div key={label} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '16px 18px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#0F172A', letterSpacing: '-0.3px', marginBottom: '2px' }}>{value}</div>
            {sub && <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '2px' }}>{sub}</div>}
            <div style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        {/* Overall */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '12px' }}>Overall Completion</div>
          <div style={{ textAlign: 'center', marginBottom: '14px' }}>
            <div style={{ fontSize: '48px', fontWeight: '800', color: '#0F2D5A', letterSpacing: '-1px' }}>{completionPct}%</div>
            <div style={{ fontSize: '13px', color: '#64748B' }}>{completedLessons.length} of {totalLessons} lessons</div>
          </div>
          <ProgressBar value={completedLessons.length} max={totalLessons} height={6} />
        </div>

        {/* Skills */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '12px' }}>Skill Progress</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {skillScores.slice(0, 5).map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '12px', color: '#64748B', minWidth: '60px' }}>{s.label}</span>
                <div style={{ flex: 1 }}><ProgressBar value={s.score} max={100} height={4} /></div>
                <span style={{ fontSize: '11px', color: '#94A3B8', minWidth: '30px', textAlign: 'right' }}>{s.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase breakdown */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '14px' }}>Phase Progress</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {allPhases.map(phase => {
            const done = phase.lessons.filter(l => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / phase.lessons.length) * 100);
            const complete = done === phase.lessons.length;
            return (
              <div key={phase.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '500', color: complete ? '#059669' : '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '220px' }}>{phase.title}</span>
                    <span style={{ fontSize: '11px', color: '#94A3B8', flexShrink: 0, marginLeft: '8px' }}>{done}/{phase.lessons.length}</span>
                  </div>
                  <ProgressBar value={done} max={phase.lessons.length} height={4} color={complete ? '#059669' : undefined} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '14px' }}>Achievements ({earnedBadges.length}/{BADGES.length})</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {BADGES.map(badge => <BadgeCard key={badge.id} badge={badge} earned={earnedBadges.includes(badge.id)} />)}
        </div>
      </div>

      {/* Quiz history */}
      {quizList.length > 0 && (
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '14px' }}>Recent Quiz Results</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {quizList.map(([lessonId, result]) => {
              const pct = Math.round((result.score / result.total) * 100);
              const lesson = allPhases.flatMap(p => p.lessons).find(l => l.id === lessonId);
              return (
                <div key={lessonId} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #F1F5F9' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: pct === 100 ? '#059669' : pct >= 60 ? '#0F2D5A' : '#DC2626', flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: '13px', fontWeight: '500', color: '#334155', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lesson?.title || lessonId}</span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: pct === 100 ? '#059669' : pct >= 60 ? '#0F2D5A' : '#DC2626', flexShrink: 0 }}>{result.score}/{result.total}</span>
                  <span style={{ fontSize: '11px', color: '#94A3B8', flexShrink: 0 }}>{result.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
