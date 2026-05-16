import React, { useState, useEffect, useCallback } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import Toast from './components/Toast';
import Navigation from './components/Navigation';
import { useAppState } from './hooks/useAppState';
import { BADGES } from './data/curriculum';

// Pages (lazy-style but static imports for CRA)
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import LearnPage from './pages/LearnPage';
import LessonPage from './pages/LessonPage';
import ProgressPage from './pages/ProgressPage';
import AITutorPage from './pages/AITutorPage';
import CertificatePage from './pages/CertificatePage';

const PADDED_PAGES = ['dashboard','learn','progress','ai-tutor','certificate'];

export default function App() {
  const appState = useAppState();
  const { state, clearNewBadges } = appState;

  const [page, setPage] = useState('landing');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [toast, setToast] = useState(null);

  // On mount: if onboarded, go to dashboard
  useEffect(() => {
    if (state.onboarded) setPage('dashboard');
  }, []); // eslint-disable-line

  // Badge toasts
  useEffect(() => {
    if (state.newBadgeIds?.length > 0) {
      const badgeId = state.newBadgeIds[0];
      const badge = BADGES.find(b => b.id === badgeId);
      if (badge) {
        showToast(`${badge.emoji} Badge unlocked: ${badge.name}!`, 'badge');
      }
      clearNewBadges();
    }
  }, [state.newBadgeIds]); // eslint-disable-line

  const showToast = useCallback((msg, type = 'info') => {
    setToast({ msg, type });
  }, []);

  const navigate = useCallback((p, lesson = null) => {
    if (p !== 'lesson') setSelectedLesson(null);
    if (p === 'lesson' && lesson) setSelectedLesson(lesson);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLessonSelect = useCallback((lesson) => {
    setSelectedLesson(lesson);
    setPage('lesson');
    window.scrollTo({ top: 0 });
  }, []);

  const showNav = state.onboarded && page !== 'landing' && page !== 'onboarding';

  const pageStyle = {
    minHeight: '100vh',
    paddingTop: showNav ? '72px' : '0',
    paddingBottom: showNav ? '76px' : '0',
  };

  function renderPage() {
    if (!state.onboarded && page !== 'onboarding') {
      return (
        <LandingPage
          onStart={() => setPage('onboarding')}
          onDemo={() => {
            appState.completeOnboarding({ name: 'Demo User', level: 'beginner', goal: 'Learn digital marketing', studyTime: '20min', learningStyle: 'mixed', focusArea: 'social' });
            setPage('dashboard');
          }}
        />
      );
    }
    if (page === 'onboarding') {
      return (
        <Onboarding
          onComplete={(answers) => {
            appState.completeOnboarding(answers);
            setPage('dashboard');
          }}
        />
      );
    }

    const commonProps = { state, navigate, showToast, ...appState };

    switch (page) {
      case 'dashboard':   return <Dashboard {...commonProps} onLessonSelect={handleLessonSelect} />;
      case 'learn':       return <LearnPage {...commonProps} onLessonSelect={handleLessonSelect} />;
      case 'lesson':      return <LessonPage {...commonProps} lesson={selectedLesson} onBack={() => navigate('learn')} />;
      case 'progress':    return <ProgressPage {...commonProps} />;
      case 'ai-tutor':    return <AITutorPage {...commonProps} />;
      case 'certificate': return <CertificatePage {...commonProps} />;
      default:            return <Dashboard {...commonProps} onLessonSelect={handleLessonSelect} />;
    }
  }

  return (
    <ErrorBoundary>
      {showNav && (
        <Navigation
          page={page}
          navigate={navigate}
          streak={state.streak}
          completionPct={state.completionPct}
        />
      )}
      <div style={pageStyle}>
        {renderPage()}
      </div>
      <Toast toast={toast} onDone={() => setToast(null)} />
    </ErrorBoundary>
  );
}
