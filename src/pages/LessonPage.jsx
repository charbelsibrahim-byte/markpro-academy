import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen, HelpCircle, ExternalLink, Lock } from 'lucide-react';
import { ProgressBar, XpBurst } from '../components/UI';

const FREE_LESSON_IDS = ['1-1', '1-2', '1-3'];

function Quiz({ quiz, onResult }) {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = quiz[qIndex];

  const handleSelect = idx => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (qIndex < quiz.length - 1) { setQIndex(i => i + 1); setSelected(null); setAnswered(false); }
    else { const final = score + (selected === q.correct ? 1 : 0); setDone(true); onResult(final, quiz.length); }
  };

  if (done) {
    const final = score;
    const pct = Math.round((final / quiz.length) * 100);
    return (
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ fontSize: '40px', fontWeight: '800', color: '#0F2D5A', marginBottom: '8px' }}>{pct}%</div>
        <div style={{ fontSize: '16px', fontWeight: '600', color: '#0F172A', marginBottom: '4px' }}>{final}/{quiz.length} correct</div>
        <div style={{ fontSize: '13px', color: '#64748B' }}>{pct === 100 ? 'Perfect score.' : pct >= 60 ? 'Good work — review any missed questions above.' : 'Review the lesson and try again.'}</div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500' }}>Question {qIndex + 1} of {quiz.length}</span>
        <ProgressBar value={qIndex} max={quiz.length} height={3} style={{ width: '100px' }} />
      </div>
      <p style={{ fontSize: '15px', fontWeight: '600', color: '#0F172A', lineHeight: '1.6', marginBottom: '16px' }}>{q.question}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        {q.options.map((opt, i) => {
          let cls = 'quiz-option';
          if (answered) { if (i === q.correct) cls += ' correct'; else if (i === selected) cls += ' incorrect'; }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)} disabled={answered}>
              <span style={{ color: '#CBD5E1', marginRight: '10px', fontSize: '12px', fontWeight: '600' }}>{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div style={{ background: selected === q.correct ? '#ECFDF5' : '#FEF2F2', border: `1px solid ${selected === q.correct ? '#A7F3D0' : '#FECACA'}`, borderRadius: '8px', padding: '12px 16px', marginBottom: '14px', fontSize: '13px', lineHeight: '1.6', color: selected === q.correct ? '#065F46' : '#991B1B' }}>
          <strong>{selected === q.correct ? 'Correct.' : 'Incorrect.'}</strong> {q.explanation}
        </div>
      )}
      {answered && (
        <button onClick={handleNext} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '8px', padding: '11px 22px', width: '100%', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', fontFamily: 'Inter, sans-serif' }}>
          {qIndex < quiz.length - 1 ? 'Next Question' : 'See Results'} <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}

export default function LessonPage({ state, lesson, onBack, navigate, completeLesson, saveQuizResult, allPhases, showToast }) {
  const [tab, setTab] = useState('lesson');
  const [showXp, setShowXp] = useState(false);
  const [xpAmt, setXpAmt] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  if (!lesson) return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 24px', textAlign: 'center' }}>
      <p style={{ color: '#64748B' }}>Lesson not found.</p>
      <button onClick={onBack} style={{ marginTop: '12px', background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1E40AF', borderRadius: '7px', padding: '9px 18px', cursor: 'pointer', fontWeight: '600', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>Back</button>
    </div>
  );

  const isFree = FREE_LESSON_IDS.includes(lesson.id);
  const isLocked = !isFree && !state.isPro;

  if (isLocked) return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '40px 24px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: '500', marginBottom: '24px', fontFamily: 'Inter, sans-serif' }}>
        <ArrowLeft size={14} /> Back
      </button>
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '40px', textAlign: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
          <Lock size={20} color="#64748B" />
        </div>
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0F172A', marginBottom: '8px' }}>Full Access Required</h2>
        <p style={{ color: '#64748B', fontSize: '14px', lineHeight: '1.6', marginBottom: '8px' }}>
          <strong style={{ color: '#0F172A' }}>{lesson.title}</strong> is part of the full curriculum.
        </p>
        <p style={{ color: '#64748B', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}>
          Get access to all 50+ lessons, quizzes, the AI tutor, and your professional certificate for a one-time payment of $50.
        </p>
        <button style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '12px', fontFamily: 'Inter, sans-serif', width: '100%' }}>
          Unlock Full Access — $50
        </button>
        <button onClick={onBack} style={{ background: 'none', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '8px', padding: '10px 20px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', fontFamily: 'Inter, sans-serif', width: '100%' }}>
          Continue with free lessons
        </button>
      </div>
    </div>
  );

  const isDone = state.completedLessons.includes(lesson.id);
  const phase = allPhases.find(p => p.lessons.some(l => l.id === lesson.id));
  const allLessons = allPhases.flatMap(p => p.lessons);
  const globalIndex = allLessons.indexOf(lesson);
  const prevLesson = globalIndex > 0 ? allLessons[globalIndex - 1] : null;
  const nextLesson = globalIndex < allLessons.length - 1 ? allLessons[globalIndex + 1] : null;

  const handleComplete = () => {
    if (!isDone) { completeLesson(lesson.id, lesson.xp); setXpAmt(lesson.xp); setShowXp(true); setTimeout(() => setShowXp(false), 1400); showToast(`+${lesson.xp} XP — ${lesson.title}`, 'xp'); }
  };
  const handleQuizResult = (score, total) => {
    saveQuizResult(lesson.id, score, total);
    setQuizDone(true);
    if (!isDone) { completeLesson(lesson.id, lesson.xp); setXpAmt(lesson.xp); setShowXp(true); setTimeout(() => setShowXp(false), 1400); showToast(`+${lesson.xp} XP`, 'xp'); }
  };

  const SectionBox = ({ label, children, borderColor, bgColor }) => (
    <div style={{ background: bgColor || '#F8FAFC', border: `1px solid ${borderColor || '#E2E8F0'}`, borderRadius: '9px', padding: '18px 20px', marginBottom: '18px' }}>
      <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#94A3B8', marginBottom: '10px' }}>{label}</div>
      <div style={{ fontSize: '14px', color: '#334155', lineHeight: '1.75', whiteSpace: 'pre-line' }}>{children}</div>
    </div>
  );

  const parseExplanation = (text) => text.split('\n').map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) return <h3 key={i} style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A', margin: '20px 0 6px' }}>{line.replace(/\*\*/g, '')}</h3>;
    if (line.match(/^•.*\*\*(.*?)\*\*/)) { const bold = line.match(/\*\*(.*?)\*\*/)?.[1] || ''; const rest = line.replace(/^•\s*\*\*.*?\*\*/, '').replace(/^—\s*/, '').trim(); return <p key={i} style={{ margin: '0 0 6px', paddingLeft: '12px', color: '#334155' }}>• <strong style={{ color: '#0F2D5A' }}>{bold}</strong>{rest ? ` — ${rest}` : ''}</p>; }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} style={{ margin: '0 0 8px', color: '#334155' }}>{line}</p>;
  });

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 24px 40px' }}>
      <XpBurst xp={xpAmt} visible={showXp} />

      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: '500', marginBottom: '20px', padding: 0, fontFamily: 'Inter, sans-serif' }}>
        <ArrowLeft size={14} /> Back to Curriculum
      </button>

      {phase && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span style={{ fontSize: '12px', color: '#94A3B8' }}>Phase {phase.id} — {phase.title}</span>
            <span style={{ fontSize: '12px', color: '#94A3B8' }}>{phase.lessons.filter(l => state.completedLessons.includes(l.id)).length}/{phase.lessons.length}</span>
          </div>
          <ProgressBar value={phase.lessons.filter(l => state.completedLessons.includes(l.id)).length} max={phase.lessons.length} height={3} />
        </div>
      )}

      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>{lesson.time} min</span>
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>{lesson.xp} XP</span>
          {isDone && <span style={{ fontSize: '12px', color: '#059669', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '3px' }}><CheckCircle size={12} /> Completed</span>}
          {isFree && <span style={{ fontSize: '11px', fontWeight: '600', color: '#059669', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '4px', padding: '1px 7px' }}>Free</span>}
        </div>
        <h1 style={{ fontSize: '26px', fontWeight: '700', color: '#0F172A', margin: 0, lineHeight: '1.2', letterSpacing: '-0.3px' }}>{lesson.title}</h1>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '2px', borderBottom: '1px solid #E2E8F0', marginBottom: '24px' }}>
        {['lesson', 'quiz'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '9px 16px', fontSize: '13px', fontWeight: tab === t ? '600' : '500', color: tab === t ? '#0F2D5A' : '#94A3B8', borderBottom: `2px solid ${tab === t ? '#0F2D5A' : 'transparent'}`, marginBottom: '-1px', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'Inter, sans-serif' }}>
            {t === 'lesson' ? <BookOpen size={13} /> : <HelpCircle size={13} />}
            {t === 'lesson' ? 'Lesson' : `Quiz (${lesson.quiz?.length || 0})`}
          </button>
        ))}
      </div>

      {tab === 'lesson' && (
        <div className="fade-in">
          {/* Intro */}
          <div style={{ borderLeft: '3px solid #0F2D5A', paddingLeft: '16px', marginBottom: '24px' }}>
            <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.7', margin: 0, fontStyle: 'italic' }}>{lesson.intro}</p>
          </div>

          {/* Main explanation */}
          <div style={{ marginBottom: '24px' }}>{parseExplanation(lesson.explanation)}</div>

          <SectionBox label="Real-World Example" bgColor="#F8FAFC" borderColor="#E2E8F0">{lesson.realExample}</SectionBox>
          <SectionBox label="Workplace Scenario" bgColor="#FFFBEB" borderColor="#FDE68A">{lesson.workplaceScenario}</SectionBox>
          <SectionBox label="Practical Task" bgColor="#F0FDF4" borderColor="#BBF7D0">{lesson.practicalTask}</SectionBox>

          {lesson.keyTerms?.length > 0 && (
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#94A3B8', marginBottom: '10px' }}>Key Terms</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {lesson.keyTerms.map(({ term, definition }) => (
                  <div key={term} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px 14px', display: 'flex', gap: '12px' }}>
                    <span style={{ fontWeight: '600', color: '#0F2D5A', fontSize: '13px', flexShrink: 0, minWidth: '120px' }}>{term}</span>
                    <span style={{ color: '#64748B', fontSize: '13px', lineHeight: '1.5' }}>{definition}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {lesson.keyTakeaway && (
            <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '9px', padding: '16px 18px', marginBottom: '18px' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#3B82F6', marginBottom: '6px' }}>Key Takeaway</div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#1E40AF', margin: 0, lineHeight: '1.5' }}>{lesson.keyTakeaway}</p>
            </div>
          )}

          {lesson.youtubeTopics?.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#94A3B8', marginBottom: '10px' }}>Further Reading on YouTube</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {lesson.youtubeTopics.map(topic => (
                  <a key={topic} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`} target="_blank" rel="noopener noreferrer"
                    style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '7px', padding: '6px 12px', fontSize: '12px', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', transition: 'all 0.12s' }}>
                    <ExternalLink size={11} /> {topic}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid #F1F5F9' }}>
            {!isDone && (
              <button onClick={handleComplete} style={{ flex: 1, background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', fontFamily: 'Inter, sans-serif' }}>
                <CheckCircle size={15} /> Mark Complete (+{lesson.xp} XP)
              </button>
            )}
            {lesson.quiz?.length > 0 && (
              <button onClick={() => setTab('quiz')} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', color: '#334155', borderRadius: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', fontFamily: 'Inter, sans-serif' }}>
                <HelpCircle size={15} /> Take Quiz
              </button>
            )}
            {isDone && <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#059669', fontSize: '14px', fontWeight: '500', padding: '12px 0' }}><CheckCircle size={15} /> Completed</div>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', paddingTop: '18px', borderTop: '1px solid #F1F5F9' }}>
            {prevLesson ? <button onClick={onBack} style={{ background: 'none', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '7px', padding: '9px 15px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'Inter, sans-serif' }}><ArrowLeft size={13} /> Previous</button> : <div />}
            {nextLesson && <button onClick={() => window.scrollTo(0,0)} style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1E40AF', borderRadius: '7px', padding: '9px 15px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'Inter, sans-serif' }}>Next <ArrowRight size={13} /></button>}
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="fade-in">
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px' }}>
            <div style={{ marginBottom: '18px', paddingBottom: '14px', borderBottom: '1px solid #F1F5F9' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', margin: '0 0 3px' }}>Knowledge Check</h3>
              <p style={{ color: '#64748B', fontSize: '13px', margin: 0 }}>Test your understanding of {lesson.title}</p>
            </div>
            {lesson.quiz?.length > 0 ? <Quiz key={quizDone ? 'done' : 'active'} quiz={lesson.quiz} onResult={handleQuizResult} /> : <div style={{ textAlign: 'center', padding: '20px', color: '#94A3B8', fontSize: '14px' }}>No quiz for this lesson.</div>}
            {quizDone && <button onClick={() => setQuizDone(false)} style={{ marginTop: '14px', background: '#F8FAFC', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '7px', padding: '8px 16px', fontSize: '13px', fontWeight: '500', width: '100%', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Retry Quiz</button>}
          </div>
        </div>
      )}
    </div>
  );
}
