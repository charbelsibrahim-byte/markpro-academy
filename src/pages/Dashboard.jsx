import React, { useMemo } from 'react';
import { ArrowRight, BookOpen, Award, TrendingUp, Target } from 'lucide-react';
import { ProgressBar, Card, PageHeader } from '../components/UI';
import { getCurrentLevel, getNextLevel, LEVELS } from '../hooks/useAppState';
import { BADGES, GOAL_RECOMMENDATIONS } from '../data/curriculum';

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px 22px' }}>
      <div style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '8px' }}>{label}</div>
      <div style={{ fontSize: '26px', fontWeight: '700', color: color || '#0F172A', letterSpacing: '-0.5px', marginBottom: '3px' }}>{value}</div>
      {sub && <div style={{ fontSize: '12px', color: '#64748B' }}>{sub}</div>}
    </div>
  );
}

function DailyRing({ done, goal }) {
  const pct = Math.min(1, done / (goal || 1));
  const r = 36, cx = 42, cy = 42, circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <svg width="84" height="84" viewBox="0 0 84 84">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2E8F0" strokeWidth="5" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#0F2D5A" strokeWidth="5"
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        transform="rotate(-90 42 42)" style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="Inter">{done}</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="Inter">/ {goal}</text>
    </svg>
  );
}

// Free trial: first 3 lessons are free
const FREE_LESSON_IDS = ['1-1', '1-2', '1-3'];

export default function Dashboard({ state, navigate, onLessonSelect, allPhases, getNextLesson, totalLessons }) {
  const { userName, totalXP, streak, completionPct, completedLessons, earnedBadges, lessonsToday, dailyGoal, weeklyActivity = [] } = state;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const currentLevel = getCurrentLevel(totalXP);
  const nextLevel = getNextLevel(totalXP);
  const xpProgress = nextLevel ? totalXP - currentLevel.xp : totalXP;
  const xpRange = nextLevel ? nextLevel.xp - currentLevel.xp : totalXP;

  const nextLesson = getNextLesson();
  const isLocked = nextLesson && !FREE_LESSON_IDS.includes(nextLesson.lesson.id) && !state.isPro;

  const recommendedPhaseIds = GOAL_RECOMMENDATIONS[state.userGoal] || [1, 2, 3, 4];
  const recommendedPhases = allPhases.filter(p => recommendedPhaseIds.includes(p.id)).slice(0, 3);

  const today = new Date().toISOString().split('T')[0];
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const entry = weeklyActivity.find(e => e.date === dateStr);
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    return { dateStr, count: entry?.count || 0, isToday: dateStr === today, day: days[d.getDay()] };
  });

  const nextBadge = useMemo(() => BADGES.find(b => !earnedBadges.includes(b.id)), [earnedBadges]);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.2px' }}>
          {greeting}, {userName}
        </h1>
        <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>
          {completionPct === 100 ? 'You have completed the full curriculum.' : completedLessons.length === 0 ? 'Your learning journey starts here.' : `${completionPct}% of the curriculum completed.`}
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <StatCard label="Current Level" value={currentLevel.name.split(' ').slice(-1)[0]} sub={`${totalXP.toLocaleString()} XP earned`} />
        <StatCard label="Day Streak" value={`${streak}`} sub={streak === 1 ? '1 day' : `${streak} days`} color={streak > 2 ? '#D97706' : undefined} />
        <StatCard label="Completion" value={`${completionPct}%`} sub={`${completedLessons.length} of ${totalLessons} lessons`} color="#0F2D5A" />
        <StatCard label="Badges" value={earnedBadges.length} sub={`of ${BADGES.length} available`} />
      </div>

      {/* XP progress */}
      {nextLevel && (
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '18px 22px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A' }}>{currentLevel.name}</span>
            <span style={{ fontSize: '12px', color: '#64748B' }}>{(nextLevel.xp - totalXP).toLocaleString()} XP to {nextLevel.name}</span>
          </div>
          <ProgressBar value={xpProgress} max={xpRange} height={6} />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
        {/* Up Next */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '14px' }}>
            <BookOpen size={14} color="#0F2D5A" />
            <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#94A3B8' }}>Up Next</span>
          </div>
          {nextLesson ? (
            <>
              <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '4px' }}>Phase {nextLesson.phase.id} — {nextLesson.phase.title}</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#0F172A', marginBottom: '10px', lineHeight: '1.3' }}>{nextLesson.lesson.title}</div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                <span style={{ fontSize: '12px', color: '#64748B' }}>{nextLesson.lesson.time} min</span>
                <span style={{ fontSize: '12px', color: '#64748B' }}>{nextLesson.lesson.xp} XP</span>
              </div>
              {isLocked ? (
                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '7px', padding: '10px 14px', textAlign: 'center' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F2D5A', marginBottom: '4px' }}>Full access — $50</div>
                  <div style={{ fontSize: '12px', color: '#64748B' }}>Unlock all 50+ lessons and the certificate</div>
                </div>
              ) : (
                <button onClick={() => onLessonSelect(nextLesson.lesson)} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '7px', padding: '10px 18px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', fontFamily: 'Inter, sans-serif' }}>
                  Continue <ArrowRight size={13} />
                </button>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#059669', marginBottom: '10px' }}>All lessons complete</div>
              <button onClick={() => navigate('certificate')} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '7px', padding: '9px 18px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Get Certificate
              </button>
            </div>
          )}
        </div>

        {/* Daily Goal + Activity */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '14px' }}>
            <Target size={14} color="#0F2D5A" />
            <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#94A3B8' }}>Daily Goal</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <DailyRing done={lessonsToday} goal={dailyGoal} />
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: lessonsToday >= dailyGoal ? '#059669' : '#0F172A' }}>
                {lessonsToday >= dailyGoal ? 'Goal reached' : `${dailyGoal - lessonsToday} more today`}
              </div>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: '3px' }}>{streak} day streak</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end' }}>
            {last7.map(day => (
              <div key={day.dateStr} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ height: `${Math.max(4, (day.count / Math.max(...last7.map(d => d.count), 1)) * 32)}px`, background: day.count > 0 ? (day.isToday ? '#0F2D5A' : '#BFDBFE') : '#F1F5F9', borderRadius: '3px', marginBottom: '4px', transition: 'height 0.3s ease' }} />
                <div style={{ fontSize: '9px', color: day.isToday ? '#0F2D5A' : '#94A3B8', fontWeight: day.isToday ? '600' : '400' }}>{day.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended phases */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <TrendingUp size={14} color="#0F2D5A" />
            <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#94A3B8' }}>Recommended for you</span>
          </div>
          <button onClick={() => navigate('learn')} style={{ background: 'none', border: 'none', color: '#2563EB', fontSize: '13px', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'Inter, sans-serif' }}>
            View all <ArrowRight size={12} />
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
          {recommendedPhases.map(phase => {
            const done = phase.lessons.filter(l => completedLessons.includes(l.id)).length;
            const pct = Math.round((done / phase.lessons.length) * 100);
            return (
              <button key={phase.id} onClick={() => navigate('learn')} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '9px', padding: '14px 16px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'Inter, sans-serif' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#0F2D5A'; e.currentTarget.style.background = '#EFF6FF'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.background = '#F8FAFC'; }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A', marginBottom: '8px' }}>{phase.title}</div>
                <ProgressBar value={done} max={phase.lessons.length} height={4} style={{ marginBottom: '5px' }} />
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>{pct}% — {done}/{phase.lessons.length} lessons</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
