import React from 'react';
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(e) { console.error('MarkPro error:', e); }
  handleReset = () => { try { localStorage.removeItem('markpro_state'); } catch(e){} window.location.reload(); };
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={{ minHeight:'100vh', background:'#F8FAFC', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px', fontFamily:'Inter, sans-serif' }}>
        <div style={{ maxWidth:'440px', width:'100%', background:'#FFFFFF', border:'1px solid #E2E8F0', borderRadius:'12px', padding:'36px', textAlign:'center' }}>
          <div style={{ width:'44px', height:'44px', borderRadius:'10px', background:'#FEF2F2', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
            <span style={{ fontSize:'18px' }}>!</span>
          </div>
          <h2 style={{ color:'#0F172A', fontSize:'18px', fontWeight:'700', margin:'0 0 8px' }}>Something went wrong</h2>
          <p style={{ color:'#64748B', fontSize:'14px', lineHeight:'1.6', margin:'0 0 20px' }}>An unexpected error occurred. Your progress is saved.</p>
          <button onClick={this.handleReset} style={{ background:'#0F2D5A', color:'#fff', border:'none', borderRadius:'8px', padding:'11px 24px', fontSize:'14px', fontWeight:'600', cursor:'pointer', width:'100%', fontFamily:'Inter, sans-serif' }}>
            Reload Application
          </button>
        </div>
      </div>
    );
  }
}
export default ErrorBoundary;
