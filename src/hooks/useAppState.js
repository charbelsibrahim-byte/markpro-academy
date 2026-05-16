import { useState, useEffect, useCallback } from 'react';
import { PHASES } from '../data/curriculum';
import { PHASES_EXTENDED } from '../data/curriculum2';
import { BADGES } from '../data/curriculum';

const ALL_PHASES = [...PHASES, ...PHASES_EXTENDED];
const ALL_LESSONS = ALL_PHASES.flatMap(p => p.lessons.map(l => ({ ...l, phaseId: p.id })));
const TOTAL_LESSONS = ALL_LESSONS.length;

export const LEVELS = [
  { name: 'Marketing Beginner', xp: 0, icon: '🌱' },
  { name: 'Marketing Student', xp: 500, icon: '📖' },
  { name: 'Intermediate Marketer', xp: 1500, icon: '⚡' },
  { name: 'Advanced Marketer', xp: 3000, icon: '🔥' },
  { name: 'Expert Marketer', xp: 5000, icon: '💎' },
];

const DEFAULT_STATE = {
  onboarded: false,
  userName: '',
  userLevel: '',
  userGoal: '',
  studyTime: '',
  learningStyle: '',
  focusArea: '',
  dailyGoal: 1,
  completedLessons: [],
  completedPhases: [],
  currentPhase: 1,
  currentLesson: null,
  completionPct: 0,
  totalXP: 0,
  streak: 0,
  lastStudyDate: null,
  earnedBadges: [],
  newBadgeIds: [],
  perfectQuizzes: 0,
  lessonsToday: 0,
  lastDailyReset: null,
  quizResults: {},
  aiTutorSessions: 0,
  quickDrillCount: 0,
  weeklyActivity: [],
};

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('localStorage save failed:', e);
    return false;
  }
}

function safeLoad(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function getCurrentLevel(xp) {
  let level = LEVELS[0];
  for (const l of LEVELS) {
    if (xp >= l.xp) level = l;
  }
  return level;
}

export function getNextLevel(xp) {
  for (const l of LEVELS) {
    if (l.xp > xp) return l;
  }
  return null;
}

export function useAppState() {
  const [state, setState] = useState(() => {
    const saved = safeLoad('markpro_state');
    if (!saved) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...saved };
  });

  // Persist on every state change
  useEffect(() => {
    safeSave('markpro_state', state);
  }, [state]);

  // ── Onboarding ──────────────────────────────────────────
  const completeOnboarding = useCallback((answers) => {
    const goalMap = {
      '10min': 1, '20min': 2, '30min': 3, '60min+': 4,
    };
    setState(prev => ({
      ...prev,
      onboarded: true,
      userName: answers.name || 'Marketer',
      userLevel: answers.level || 'beginner',
      userGoal: answers.goal || '',
      studyTime: answers.studyTime || '20min',
      learningStyle: answers.learningStyle || 'mixed',
      focusArea: answers.focusArea || '',
      dailyGoal: goalMap[answers.studyTime] || 1,
    }));
  }, []);

  // ── Complete Lesson ──────────────────────────────────────
  const completeLesson = useCallback((lessonId, xp = 50) => {
    setState(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;

      const today = getToday();

      // Streak logic
      let newStreak = prev.streak;
      if (prev.lastStudyDate === today) {
        // already studied today — no streak increment
      } else if (prev.lastStudyDate === getPreviousDay(today)) {
        newStreak = prev.streak + 1;
      } else if (!prev.lastStudyDate) {
        newStreak = 1;
      } else {
        newStreak = 1; // streak broken
      }

      // Daily reset
      let lessonsToday = prev.lessonsToday;
      let lastDailyReset = prev.lastDailyReset;
      if (prev.lastDailyReset !== today) {
        lessonsToday = 0;
        lastDailyReset = today;
      }
      lessonsToday += 1;

      // Weekly activity
      const weeklyActivity = [...(prev.weeklyActivity || [])];
      const todayEntry = weeklyActivity.find(e => e.date === today);
      if (todayEntry) {
        todayEntry.count += 1;
      } else {
        weeklyActivity.push({ date: today, count: 1 });
        // Keep only last 30 days
        if (weeklyActivity.length > 30) weeklyActivity.shift();
      }

      // XP multiplier from streak
      let xpMultiplier = 1;
      if (newStreak >= 30) xpMultiplier = 1.5;
      else if (newStreak >= 7) xpMultiplier = 1.25;
      else if (newStreak >= 3) xpMultiplier = 1.1;
      const earnedXP = Math.round(xp * xpMultiplier);

      const newTotalXP = prev.totalXP + earnedXP;
      const completedLessons = [...prev.completedLessons, lessonId];
      const completionPct = Math.round((completedLessons.length / TOTAL_LESSONS) * 100);

      // Auto-complete phases
      const completedPhases = [...prev.completedPhases];
      for (const phase of ALL_PHASES) {
        if (!completedPhases.includes(phase.id)) {
          const allDone = phase.lessons.every(l => completedLessons.includes(l.id));
          if (allDone) completedPhases.push(phase.id);
        }
      }

      const newState = {
        ...prev,
        completedLessons,
        completedPhases,
        completionPct,
        totalXP: newTotalXP,
        streak: newStreak,
        lastStudyDate: today,
        lessonsToday,
        lastDailyReset,
        weeklyActivity,
      };

      // Check badges
      const newBadges = checkBadgesForState(newState, prev.earnedBadges);
      if (newBadges.length > 0) {
        newState.earnedBadges = [...prev.earnedBadges, ...newBadges];
        newState.newBadgeIds = [...(prev.newBadgeIds || []), ...newBadges];
      }

      return newState;
    });
  }, []);

  // ── Save Quiz Result ─────────────────────────────────────
  const saveQuizResult = useCallback((lessonId, score, total) => {
    setState(prev => {
      const passed = score === total;
      const alreadySaved = prev.quizResults[lessonId];
      const wasPerfectBefore = alreadySaved?.score === alreadySaved?.total;

      let perfectQuizzes = prev.perfectQuizzes;
      if (passed && !wasPerfectBefore) {
        perfectQuizzes += 1;
      }

      const newState = {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [lessonId]: { score, total, passed, date: getToday() },
        },
        perfectQuizzes,
      };

      const newBadges = checkBadgesForState(newState, prev.earnedBadges);
      if (newBadges.length > 0) {
        newState.earnedBadges = [...prev.earnedBadges, ...newBadges];
        newState.newBadgeIds = [...(prev.newBadgeIds || []), ...newBadges];
      }

      return newState;
    });
  }, []);

  // ── Clear New Badges ─────────────────────────────────────
  const clearNewBadges = useCallback(() => {
    setState(prev => ({ ...prev, newBadgeIds: [] }));
  }, []);

  // ── Increment AI Tutor Sessions ──────────────────────────
  const incrementAiTutor = useCallback(() => {
    setState(prev => {
      const newState = { ...prev, aiTutorSessions: (prev.aiTutorSessions || 0) + 1 };
      const newBadges = checkBadgesForState(newState, prev.earnedBadges);
      if (newBadges.length > 0) {
        newState.earnedBadges = [...prev.earnedBadges, ...newBadges];
        newState.newBadgeIds = [...(prev.newBadgeIds || []), ...newBadges];
      }
      return newState;
    });
  }, []);

  // ── Increment Quick Drill ─────────────────────────────────
  const incrementQuickDrill = useCallback(() => {
    setState(prev => {
      const newState = { ...prev, quickDrillCount: (prev.quickDrillCount || 0) + 1 };
      const newBadges = checkBadgesForState(newState, prev.earnedBadges);
      if (newBadges.length > 0) {
        newState.earnedBadges = [...prev.earnedBadges, ...newBadges];
        newState.newBadgeIds = [...(prev.newBadgeIds || []), ...newBadges];
      }
      return newState;
    });
  }, []);

  // ── Reset Progress ────────────────────────────────────────
  const resetProgress = useCallback(() => {
    try { localStorage.removeItem('markpro_state'); } catch (e) {}
    setState({ ...DEFAULT_STATE });
  }, []);

  // ── Get Next Lesson ───────────────────────────────────────
  const getNextLesson = useCallback(() => {
    for (const phase of ALL_PHASES) {
      for (const lesson of phase.lessons) {
        if (!state.completedLessons.includes(lesson.id)) {
          return { lesson, phase };
        }
      }
    }
    return null;
  }, [state.completedLessons]);

  // ── Get Lesson By ID ──────────────────────────────────────
  const getLessonById = useCallback((id) => {
    return ALL_LESSONS.find(l => l.id === id) || null;
  }, []);

  // ── Get Phase By ID ───────────────────────────────────────
  const getPhaseById = useCallback((id) => {
    return ALL_PHASES.find(p => p.id === id) || null;
  }, []);

  // ── Get Random Quiz Questions (for Quick Drill) ───────────
  const getRandomQuizQuestions = useCallback((count = 5) => {
    const completedWithQuiz = ALL_LESSONS.filter(
      l => state.completedLessons.includes(l.id) && l.quiz?.length > 0
    );
    if (completedWithQuiz.length === 0) return [];
    const all = completedWithQuiz.flatMap(l =>
      l.quiz.map(q => ({ ...q, lessonTitle: l.title, lessonId: l.id }))
    );
    const shuffled = all.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }, [state.completedLessons]);

  return {
    state,
    allPhases: ALL_PHASES,
    allLessons: ALL_LESSONS,
    totalLessons: TOTAL_LESSONS,
    completeOnboarding,
    completeLesson,
    saveQuizResult,
    clearNewBadges,
    incrementAiTutor,
    incrementQuickDrill,
    resetProgress,
    getNextLesson,
    getLessonById,
    getPhaseById,
    getRandomQuizQuestions,
  };
}

// ── Badge checker (pure function) ─────────────────────────
function checkBadgesForState(newState, alreadyEarned) {
  const newOnes = [];
  for (const badge of BADGES) {
    if (!alreadyEarned.includes(badge.id) && badge.condition(newState)) {
      newOnes.push(badge.id);
    }
  }
  return newOnes;
}

function getPreviousDay(dateStr) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export { ALL_PHASES, ALL_LESSONS, TOTAL_LESSONS };
