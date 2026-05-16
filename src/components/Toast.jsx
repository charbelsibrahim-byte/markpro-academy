import React, { useEffect, useState } from 'react';

export default function Toast({ toast, onDone }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const t1 = setTimeout(() => setLeaving(true), 3000);
    const t2 = setTimeout(() => { setLeaving(false); onDone(); }, 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [toast, onDone]);
  if (!toast) return null;
  const isXp = toast.type === 'xp';
  return (
    <div className={leaving ? 'toast-out' : 'toast-in'} style={{
      position: 'fixed', bottom: '80px', right: '20px', zIndex: 9999,
      background: '#FFFFFF', border: `1px solid ${isXp ? '#BFDBFE' : '#E2E8F0'}`,
      borderLeft: `3px solid ${isXp ? '#0F2D5A' : '#059669'}`,
      borderRadius: '8px', padding: '12px 16px', maxWidth: '280px',
      display: 'flex', alignItems: 'center', gap: '10px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isXp ? '#0F2D5A' : '#059669', flexShrink: 0 }} />
      <span style={{ fontSize: '13px', fontWeight: '500', color: '#0F172A', lineHeight: '1.4' }}>{toast.msg}</span>
    </div>
  );
}
