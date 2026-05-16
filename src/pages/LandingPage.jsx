import React from 'react';
import { ArrowRight, CheckCircle, BookOpen, Award, BarChart2, MessageSquare } from 'lucide-react';

const FEATURES = [
  { icon: BookOpen, title: 'Structured Curriculum', desc: '19 phases covering every aspect of modern marketing — from fundamentals to advanced strategy.' },
  { icon: BarChart2, title: 'Track Your Progress', desc: 'Built-in progress tracking, quizzes, and a learning dashboard to keep you on course.' },
  { icon: MessageSquare, title: 'AI Marketing Tutor', desc: 'Get instant answers to any marketing question from your personal AI coach, available 24/7.' },
  { icon: Award, title: 'Verified Certificate', desc: 'Earn a professional certificate upon completion — ready to add to your LinkedIn and CV.' },
];

const PHASES = [
  'Marketing Foundations', 'Marketing Strategy', 'Branding', 'Content Marketing',
  'Copywriting', 'Social Media', 'Creative Tools', 'SEO', 'Paid Advertising',
  'Email Marketing', 'Analytics & Data', 'AI in Marketing', 'Traditional Marketing',
  'Business Owner Marketing', 'Career Path', 'Consumer Psychology',
  'Market Research', 'B2B & LinkedIn', 'Freelancing & Portfolio',
];

const OUTCOMES = [
  'Build a complete marketing strategy from scratch',
  'Run paid advertising campaigns on Google and Meta',
  'Write copy that converts visitors into customers',
  'Grow organic traffic through SEO and content',
  'Use AI tools to work faster and smarter',
  'Land your first marketing job or client',
];

export default function LandingPage({ onStart, onDemo }) {
  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* Nav */}
      <nav style={{
        background: '#FFFFFF', borderBottom: '1px solid #E2E8F0',
        padding: '0 32px', height: '60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '6px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontWeight: '800', fontSize: '14px', color: '#fff' }}>M</span>
          </div>
          <span style={{ fontWeight: '700', fontSize: '16px', color: '#0F172A' }}>MarkPro Academy</span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onDemo} style={{ background: 'none', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '7px', padding: '8px 16px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
            Try Demo
          </button>
          <button onClick={onStart} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '7px', padding: '8px 18px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
            Get Started <ArrowRight size={13} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: '820px', margin: '0 auto', padding: '80px 24px 64px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '20px', padding: '5px 14px', marginBottom: '24px', fontSize: '12px', fontWeight: '600', color: '#1E40AF' }}>
          Professional Marketing Education
        </div>
        <h1 style={{ fontSize: 'clamp(32px, 5.5vw, 56px)', fontWeight: '800', lineHeight: '1.1', color: '#0F172A', margin: '0 0 20px', letterSpacing: '-0.5px' }}>
          Learn Marketing.<br />
          <span style={{ color: '#0F2D5A' }}>Get Results.</span>
        </h1>
        <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: '#64748B', lineHeight: '1.7', maxWidth: '560px', margin: '0 auto 36px', fontWeight: '400' }}>
          The most practical marketing curriculum available. 19 phases, 50+ lessons, AI tutor, and a professional certificate — built for real-world results.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={onStart} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '8px', padding: '13px 32px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 14px rgba(15,45,90,0.25)' }}>
            Start for Free <ArrowRight size={16} />
          </button>
          <button onClick={onDemo} style={{ background: '#FFFFFF', color: '#0F2D5A', border: '1.5px solid #CBD5E1', borderRadius: '8px', padding: '13px 28px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
            Preview the Platform
          </button>
        </div>
        <p style={{ marginTop: '16px', color: '#94A3B8', fontSize: '12px' }}>
          Free access to the first 3 lessons. Full access from $50.
        </p>
      </section>

      {/* Stats bar */}
      <section style={{ background: '#0F2D5A', padding: '28px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'center' }}>
          {[['19', 'Phases'], ['50+', 'Lessons'], ['200+', 'Quiz Questions'], ['100%', 'Practical']].map(([val, label]) => (
            <div key={label}>
              <div style={{ fontSize: '26px', fontWeight: '800', color: '#FFFFFF', marginBottom: '4px' }}>{val}</div>
              <div style={{ fontSize: '12px', color: '#93C5FD', fontWeight: '500' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What you'll learn */}
      <section style={{ maxWidth: '820px', margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: '#2563EB', marginBottom: '12px' }}>What you will learn</p>
            <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', margin: '0 0 24px', lineHeight: '1.3', letterSpacing: '-0.3px' }}>
              Skills that get you hired — or grow your business
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {OUTCOMES.map(o => (
                <div key={o} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <CheckCircle size={16} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '14px', color: '#334155', lineHeight: '1.5' }}>{o}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { num: '01', title: 'Free Preview', desc: 'Access the first 3 lessons at no cost.' },
              { num: '02', title: 'Full Access', desc: 'One payment of $50 unlocks everything.' },
              { num: '03', title: 'Certificate', desc: 'Complete the course and earn your certificate.' },
            ].map(({ num, title, desc }) => (
              <div key={num} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '18px 20px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#CBD5E1', flexShrink: 0, minWidth: '24px' }}>{num}</div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px', color: '#0F172A', marginBottom: '3px' }}>{title}</div>
                  <div style={{ fontSize: '13px', color: '#64748B' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '64px 24px' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: '#2563EB', textAlign: 'center', marginBottom: '12px' }}>Platform Features</p>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', textAlign: 'center', marginBottom: '40px', letterSpacing: '-0.3px' }}>Everything you need to succeed</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ padding: '24px', border: '1px solid #E2E8F0', borderRadius: '10px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <Icon size={18} color="#1E40AF" />
                </div>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0F172A', margin: '0 0 8px' }}>{title}</h3>
                <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section style={{ maxWidth: '820px', margin: '0 auto', padding: '64px 24px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: '#2563EB', textAlign: 'center', marginBottom: '12px' }}>Curriculum</p>
        <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', textAlign: 'center', marginBottom: '10px', letterSpacing: '-0.3px' }}>19 phases of professional marketing</h2>
        <p style={{ color: '#64748B', textAlign: 'center', marginBottom: '32px', fontSize: '14px' }}>Every major marketing discipline in one structured program</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px' }}>
          {PHASES.map((name, i) => (
            <div key={name} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', minWidth: '22px' }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: '13px', fontWeight: '500', color: '#334155' }}>{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0F2D5A', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#FFFFFF', margin: '0 0 12px', letterSpacing: '-0.3px' }}>
            Start your marketing education today
          </h2>
          <p style={{ color: '#93C5FD', fontSize: '15px', lineHeight: '1.6', margin: '0 0 28px' }}>
            First 3 lessons free. Full access for $50. No subscription, no hidden fees.
          </p>
          <button onClick={onStart} style={{ background: '#FFFFFF', color: '#0F2D5A', border: 'none', borderRadius: '8px', padding: '14px 36px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', padding: '20px 24px', textAlign: 'center', color: '#94A3B8', fontSize: '12px' }}>
        MarkPro Academy — Professional Marketing Education
      </footer>
    </div>
  );
}
