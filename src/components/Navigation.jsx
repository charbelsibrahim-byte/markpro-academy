import React from 'react';
import { BookOpen, LayoutDashboard, TrendingUp, MessageSquare, Award } from 'lucide-react';

const NAV = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'learn', label: 'Learn', icon: BookOpen },
  { page: 'progress', label: 'Progress', icon: TrendingUp },
  { page: 'ai-tutor', label: 'AI Tutor', icon: MessageSquare },
  { page: 'certificate', label: 'Certificate', icon: Award },
];

export default function Navigation({ page, navigate, completionPct, streak }) {
  return (
    <>
      {/* Desktop top nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E2E8F0', height: '60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px',
      }}>
        <button onClick={() => navigate('dashboard')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '6px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: '800', fontSize: '14px', color: '#fff' }}>M</span>
          </div>
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: '700', fontSize: '16px', color: '#0F172A' }}>MarkPro Academy</span>
        </button>

        <div className="desktop-nav" style={{ gap: '2px' }}>
          {NAV.map(({ page: p, label, icon: Icon }) => (
            <button key={p} onClick={() => navigate(p)} style={{
              background: page === p ? '#EFF6FF' : 'none',
              border: 'none', borderRadius: '7px', padding: '7px 14px',
              color: page === p ? '#1E40AF' : '#64748B',
              cursor: 'pointer', fontSize: '13px', fontWeight: page === p ? '600' : '500',
              display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.15s',
              fontFamily: 'Inter, sans-serif',
            }}>
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {streak > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', fontWeight: '600', color: '#D97706', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '6px', padding: '4px 10px' }}>
              {streak} day streak
            </div>
          )}
          <div style={{ fontSize: '13px', fontWeight: '500', color: '#64748B' }}>{completionPct}% complete</div>
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        background: '#FFFFFF', borderTop: '1px solid #E2E8F0',
        justifyContent: 'space-around', alignItems: 'center',
        height: '60px', padding: '0 8px',
      }}>
        {NAV.map(({ page: p, label, icon: Icon }) => (
          <button key={p} onClick={() => navigate(p)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
            padding: '6px 10px', borderRadius: '8px',
            color: page === p ? '#0F2D5A' : '#94A3B8',
          }}>
            <Icon size={19} strokeWidth={page === p ? 2.2 : 1.7} />
            <span style={{ fontSize: '10px', fontWeight: page === p ? '600' : '400', fontFamily: 'Inter, sans-serif' }}>{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
