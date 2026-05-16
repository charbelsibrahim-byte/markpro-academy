import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const STEPS = [
  { key: 'level', title: 'What is your marketing experience level?', subtitle: 'We will personalise your learning path based on where you are today.',
    options: [
      { value: 'beginner', label: 'No experience', desc: 'I am completely new to marketing' },
      { value: 'some', label: 'Some experience', desc: 'I know the basics but want to go deeper' },
      { value: 'intermediate', label: 'Intermediate', desc: 'I work in marketing and want to level up' },
    ]},
  { key: 'goal', title: 'What is your primary goal?', subtitle: 'This shapes which phases we recommend you start with.',
    options: [
      { value: 'Get a marketing job', label: 'Get a marketing job', desc: 'Build skills to land my first or next role' },
      { value: 'Grow my business', label: 'Grow my business', desc: 'Market my own business more effectively' },
      { value: 'Start freelancing', label: 'Start freelancing', desc: 'Get paying marketing clients' },
      { value: 'Learn digital marketing', label: 'Learn digital marketing', desc: 'Master the full digital marketing skillset' },
      { value: 'Build a personal brand', label: 'Build a personal brand', desc: 'Grow my audience and online presence' },
      { value: 'Create content', label: 'Improve my content', desc: 'Write copy and create content that converts' },
    ]},
  { key: 'studyTime', title: 'How much time can you dedicate daily?', subtitle: 'We will set a realistic daily learning goal for you.',
    options: [
      { value: '10min', label: '10 minutes', desc: 'A quick daily habit' },
      { value: '20min', label: '20 minutes', desc: 'Steady progress — recommended' },
      { value: '30min', label: '30 minutes', desc: 'Accelerated learning' },
      { value: '60min+', label: '60+ minutes', desc: 'Full immersion' },
    ]},
  { key: 'learningStyle', title: 'How do you learn best?', subtitle: 'We tailor the experience to your preferred style.',
    options: [
      { value: 'examples', label: 'Real-world examples', desc: 'Learn through brand case studies' },
      { value: 'practical', label: 'Practical exercises', desc: 'Hands-on tasks and projects' },
      { value: 'quizzes', label: 'Quizzes and testing', desc: 'Reinforce learning through testing' },
      { value: 'mixed', label: 'A mix of everything', desc: 'Balanced across all formats' },
    ]},
  { key: 'focusArea', title: 'Which area interests you most?', subtitle: 'We will highlight relevant content throughout your journey.',
    options: [
      { value: 'social', label: 'Social Media', desc: 'Instagram, TikTok, LinkedIn' },
      { value: 'seo', label: 'SEO & Content', desc: 'Rank on Google, build organic traffic' },
      { value: 'ads', label: 'Paid Advertising', desc: 'Google Ads, Meta Ads, ROAS' },
      { value: 'copy', label: 'Copywriting', desc: 'Write words that convert' },
      { value: 'strategy', label: 'Strategy & Analytics', desc: 'Big picture, data-driven decisions' },
      { value: 'ai', label: 'AI in Marketing', desc: 'Use AI to work smarter and faster' },
    ]},
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(-1);
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState({});
  const [selecting, setSelecting] = useState(false);

  const handleSelect = (key, value) => {
    if (selecting) return;
    setSelecting(true);
    const updated = { ...answers, [key]: value };
    setAnswers(updated);
    setTimeout(() => {
      setSelecting(false);
      if (step < STEPS.length - 1) setStep(step + 1);
      else onComplete({ ...updated, name: name.trim() });
    }, 240);
  };

  const progress = step === -1 ? 0 : Math.round(((step + 1) / (STEPS.length + 1)) * 100);

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: '520px', width: '100%' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '7px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontWeight: '800', fontSize: '15px', color: '#fff' }}>M</span>
            </div>
            <span style={{ fontWeight: '700', fontSize: '17px', color: '#0F172A' }}>MarkPro Academy</span>
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ background: '#E2E8F0', borderRadius: '999px', height: '3px', overflow: 'hidden', marginBottom: '8px' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: '#0F2D5A', transition: 'width 0.4s ease', borderRadius: '999px' }} />
          </div>
          <div style={{ fontSize: '12px', color: '#94A3B8', textAlign: 'right' }}>Step {Math.max(step + 2, 1)} of {STEPS.length + 1}</div>
        </div>

        {/* Name step */}
        {step === -1 && (
          <div className="fade-in">
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', marginBottom: '8px', letterSpacing: '-0.2px' }}>Welcome. What should we call you?</h1>
            <p style={{ color: '#64748B', fontSize: '14px', marginBottom: '24px' }}>Your name helps us personalise your learning experience.</p>
            <input autoFocus type="text" value={name} onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && name.trim() && setStep(0)}
              placeholder="Your first name"
              style={{ width: '100%', background: '#FFFFFF', border: `1.5px solid ${name.trim() ? '#0F2D5A' : '#E2E8F0'}`, borderRadius: '8px', padding: '13px 16px', color: '#0F172A', fontSize: '15px', outline: 'none', fontFamily: 'Inter, sans-serif', marginBottom: '14px', transition: 'border-color 0.15s' }}
            />
            <button onClick={() => name.trim() && setStep(0)} disabled={!name.trim()}
              style={{ width: '100%', padding: '13px', background: name.trim() ? '#0F2D5A' : '#E2E8F0', color: name.trim() ? '#fff' : '#94A3B8', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: name.trim() ? 'pointer' : 'not-allowed', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.15s' }}>
              Continue <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* Option steps */}
        {step >= 0 && step < STEPS.length && (() => {
          const s = STEPS[step];
          return (
            <div key={step} className="fade-in">
              <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#0F172A', marginBottom: '6px', letterSpacing: '-0.2px' }}>{s.title}</h1>
              <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '20px' }}>{s.subtitle}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                {s.options.map(opt => {
                  const sel = answers[s.key] === opt.value;
                  return (
                    <button key={opt.value} onClick={() => handleSelect(s.key, opt.value)}
                      style={{ background: sel ? '#EFF6FF' : '#FFFFFF', border: `1.5px solid ${sel ? '#2563EB' : '#E2E8F0'}`, borderRadius: '9px', padding: '13px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'Inter, sans-serif', textAlign: 'left' }}>
                      <div>
                        <div style={{ color: '#0F172A', fontWeight: '600', fontSize: '14px' }}>{opt.label}</div>
                        <div style={{ color: '#64748B', fontSize: '12px', marginTop: '2px' }}>{opt.desc}</div>
                      </div>
                      {sel && <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Check size={12} color="#fff" /></div>}
                    </button>
                  );
                })}
              </div>
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>
                  <ArrowLeft size={14} /> Back
                </button>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
