import React, { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle } from 'lucide-react';

const STARTERS = [
  'Explain the difference between SEO and paid advertising',
  'How do I write a Facebook ad that converts?',
  'What is the best way to grow an email list from zero?',
  'How do I calculate ROAS and what is a good target?',
  'What marketing channels should a new business focus on?',
  'How do I build a marketing portfolio with no experience?',
];

export default function AITutorPage({ state, incrementAiTutor }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const noKey = !process.env.REACT_APP_ANTHROPIC_KEY;

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const systemPrompt = `You are an expert marketing coach for MarkPro Academy, a professional marketing education platform. Your name is MarkPro Tutor.

Student: ${state.userName}, level: ${state.userLevel || 'beginner'}, goal: ${state.userGoal || 'learn marketing'}, completed ${state.completedLessons?.length || 0} lessons.

Be direct, practical, and professional. Use clear structure. Give actionable advice. No fluff. Keep responses focused and well-organised. Avoid informal language or excessive enthusiasm.`;

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput(''); setError(null);
    const updated = [...messages, { role: 'user', content: msg }];
    setMessages(updated); setLoading(true);
    const apiKey = process.env.REACT_APP_ANTHROPIC_KEY;
    if (!apiKey) { setError('no-key'); setLoading(false); return; }
    try {
      const ctrl = new AbortController();
      const timeout = setTimeout(() => ctrl.abort(), 30000);
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1024, system: systemPrompt, messages: updated.map(m => ({ role: m.role, content: m.content })) }),
        signal: ctrl.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) { setError(res.status === 401 ? 'invalid-key' : 'api-error'); setLoading(false); return; }
      const data = await res.json();
      setMessages(p => [...p, { role: 'assistant', content: data.content?.[0]?.text || 'No response received.' }]);
      incrementAiTutor();
    } catch (e) { setError(e.name === 'AbortError' ? 'timeout' : 'network'); }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '24px 24px 0', height: 'calc(100vh - 148px)', display: 'flex', flexDirection: 'column', fontFamily: 'Inter, sans-serif' }}>

      {/* Header */}
      <div style={{ marginBottom: '16px', flexShrink: 0, paddingBottom: '16px', borderBottom: '1px solid #E2E8F0' }}>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#0F172A', margin: '0 0 3px', letterSpacing: '-0.2px' }}>AI Marketing Tutor</h1>
        <p style={{ color: '#64748B', fontSize: '13px', margin: 0 }}>Ask any marketing question — get expert answers instantly</p>
      </div>

      {/* Warnings */}
      {noKey && (
        <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '8px', padding: '12px 16px', marginBottom: '12px', flexShrink: 0, display: 'flex', gap: '10px' }}>
          <AlertCircle size={15} color="#D97706" style={{ flexShrink: 0, marginTop: '1px' }} />
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#92400E', marginBottom: '3px' }}>API key required</div>
            <div style={{ fontSize: '12px', color: '#B45309' }}>
              Add your Anthropic API key as <code style={{ background: 'rgba(0,0,0,0.06)', padding: '1px 5px', borderRadius: '3px' }}>REACT_APP_ANTHROPIC_KEY</code> to enable the AI Tutor.{' '}
              <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" style={{ color: '#0F2D5A', fontWeight: '600' }}>Get a key</a>
            </div>
          </div>
        </div>
      )}
      {error && (
        <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', marginBottom: '10px', flexShrink: 0, fontSize: '13px', color: '#991B1B' }}>
          {error === 'no-key' && 'No API key found. Add REACT_APP_ANTHROPIC_KEY to your .env file.'}
          {error === 'invalid-key' && 'Invalid API key. Check your REACT_APP_ANTHROPIC_KEY.'}
          {error === 'timeout' && 'Request timed out. Please try again.'}
          {(error === 'network' || error === 'api-error') && 'Connection error. Please try again.'}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {messages.length === 0 && (
          <div className="fade-in">
            <div style={{ textAlign: 'center', padding: '20px 0 24px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: '18px', color: '#fff', fontWeight: '700' }}>AI</div>
              <div style={{ fontSize: '17px', fontWeight: '600', color: '#0F172A', marginBottom: '5px' }}>Welcome, {state.userName}</div>
              <p style={{ color: '#64748B', fontSize: '14px', maxWidth: '360px', margin: '0 auto' }}>Your personal marketing tutor. Ask anything about strategy, campaigns, tools, or your career.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '8px' }}>
              {STARTERS.map(s => (
                <button key={s} onClick={() => send(s)} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px 14px', textAlign: 'left', cursor: 'pointer', color: '#334155', fontSize: '13px', lineHeight: '1.5', fontFamily: 'Inter, sans-serif', transition: 'all 0.12s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#0F2D5A'; e.currentTarget.style.background = '#EFF6FF'; e.currentTarget.style.color = '#1E40AF'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.background = '#FFFFFF'; e.currentTarget.style.color = '#334155'; }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{ width: '30px', height: '30px', borderRadius: '7px', flexShrink: 0, background: msg.role === 'user' ? '#EFF6FF' : '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', color: msg.role === 'user' ? '#1E40AF' : '#fff' }}>
              {msg.role === 'user' ? state.userName?.[0]?.toUpperCase() || 'U' : 'AI'}
            </div>
            <div style={{ maxWidth: '82%', background: msg.role === 'user' ? '#EFF6FF' : '#FFFFFF', border: `1px solid ${msg.role === 'user' ? '#BFDBFE' : '#E2E8F0'}`, borderRadius: '10px', padding: '11px 14px', fontSize: '14px', color: '#334155', lineHeight: '1.7', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ width: '30px', height: '30px', borderRadius: '7px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', color: '#fff', flexShrink: 0 }}>AI</div>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '13px 16px', display: 'flex', gap: '5px', alignItems: 'center' }}>
              {[0, 0.2, 0.4].map((d, i) => <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#CBD5E1', animation: `pulse 1.2s ${d}s infinite` }} />)}
              <style>{`@keyframes pulse{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}`}</style>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ flexShrink: 0, paddingTop: '12px', paddingBottom: '12px', borderTop: '1px solid #E2E8F0', display: 'flex', gap: '8px' }}>
        <textarea value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Ask a marketing question... (Enter to send)"
          rows={1} style={{ flex: 1, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px 14px', color: '#0F172A', fontSize: '14px', outline: 'none', resize: 'none', maxHeight: '100px', fontFamily: 'Inter, sans-serif', lineHeight: '1.5' }}
          onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px'; }} />
        <button onClick={() => send()} disabled={!input.trim() || loading} style={{ width: '42px', height: '42px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: input.trim() && !loading ? '#0F2D5A' : '#E2E8F0', color: input.trim() && !loading ? '#fff' : '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, alignSelf: 'flex-end', transition: 'all 0.15s' }}>
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
