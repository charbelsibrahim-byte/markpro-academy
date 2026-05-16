import React from 'react';

const C = {
  navy: '#0F2D5A', navyLight: '#1A4080', blue: '#2563EB',
  bg: '#F8FAFC', white: '#FFFFFF', border: '#E2E8F0',
  text: '#0F172A', textMid: '#334155', muted: '#64748B', light: '#94A3B8',
  success: '#059669', successBg: '#ECFDF5', successBorder: '#A7F3D0',
  errorBg: '#FEF2F2', errorBorder: '#FECACA', errorText: '#991B1B',
};

export function Button({ children, onClick, variant = 'primary', size = 'md', disabled, style }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '7px',
    cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1,
    transition: 'all 0.15s ease', border: 'none',
    fontFamily: 'Inter, sans-serif', fontWeight: '600', borderRadius: '8px', whiteSpace: 'nowrap',
  };
  const sizes = { sm: { padding: '6px 14px', fontSize: '13px' }, md: { padding: '10px 20px', fontSize: '14px' }, lg: { padding: '13px 26px', fontSize: '15px' } };
  const variants = {
    primary: { background: C.navy, color: '#fff' },
    secondary: { background: C.white, color: C.navy, border: `1.5px solid #CBD5E1` },
    ghost: { background: 'transparent', color: C.muted, border: '1px solid transparent' },
    danger: { background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' },
    success: { background: C.successBg, color: C.success, border: `1px solid ${C.successBorder}` },
  };
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant] || variants.primary, ...style }}>
      {children}
    </button>
  );
}

export function Card({ children, style, onClick, hover }) {
  const [hov, setHov] = React.useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        background: C.white, border: `1px solid ${hov ? C.blue : C.border}`,
        borderRadius: '12px', padding: '24px',
        boxShadow: hov ? '0 0 0 3px rgba(37,99,235,0.08)' : 'none',
        transition: 'all 0.15s ease',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}>
      {children}
    </div>
  );
}

export function ProgressBar({ value, max, height = 6, color, style }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / (max || 1)) * 100)));
  return (
    <div style={{ background: '#E2E8F0', borderRadius: '999px', overflow: 'hidden', height: `${height}px`, ...style }}>
      <div style={{ height: '100%', width: `${pct}%`, borderRadius: '999px', background: color || C.navy, transition: 'width 0.5s ease' }} />
    </div>
  );
}

export function XpBurst({ xp, visible }) {
  if (!visible) return null;
  return (
    <div className="xp-float" style={{
      position: 'fixed', top: '45%', left: '50%', transform: 'translate(-50%,-50%)',
      zIndex: 9999, fontSize: '20px', fontWeight: '700', color: C.navy,
      fontFamily: 'Inter, sans-serif', background: C.white,
      border: `2px solid ${C.navy}`, borderRadius: '8px', padding: '8px 16px',
      boxShadow: '0 4px 20px rgba(15,45,90,0.15)',
    }}>
      +{xp} XP
    </div>
  );
}

export function BadgeCard({ badge, earned }) {
  return (
    <div title={badge.description} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
      padding: '16px 12px', borderRadius: '10px', textAlign: 'center',
      background: earned ? '#EFF6FF' : C.bg,
      border: `1px solid ${earned ? '#BFDBFE' : C.border}`,
      opacity: earned ? 1 : 0.5,
      minWidth: '88px',
    }}>
      <div style={{
        width: '32px', height: '32px', borderRadius: '8px',
        background: earned ? C.navy : '#E2E8F0',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '14px', color: earned ? '#fff' : C.light,
        fontWeight: '700',
      }}>
        {earned ? badge.emoji.replace(/[\u{1F300}-\u{1FFFF}]/gu, '').trim() || badge.name[0] : badge.name[0]}
      </div>
      <span style={{ fontSize: '11px', fontWeight: '600', color: earned ? C.navy : C.muted, lineHeight: '1.3' }}>
        {badge.name}
      </span>
    </div>
  );
}

export function LevelPill({ level }) {
  const map = {
    Beginner: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
    Intermediate: { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
    Advanced: { bg: '#FFF1F2', color: '#9F1239', border: '#FECDD3' },
  };
  const s = map[level] || map.Beginner;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {level}
    </span>
  );
}

export function Divider({ style }) {
  return <div style={{ height: '1px', background: '#E2E8F0', margin: '24px 0', ...style }} />;
}

export function PageHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: '28px' }}>
      <h1 style={{ fontFamily: 'Inter, sans-serif', fontSize: '24px', fontWeight: '700', color: '#0F172A', margin: '0 0 6px' }}>{title}</h1>
      {subtitle && <p style={{ color: '#64748B', fontSize: '14px', margin: 0, fontWeight: '400' }}>{subtitle}</p>}
    </div>
  );
}
