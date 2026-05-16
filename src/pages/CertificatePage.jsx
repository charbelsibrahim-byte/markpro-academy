import React, { useState, useMemo } from 'react';
import { Printer, Share2, Edit3, CheckCircle, Lock, Check } from 'lucide-react';
import { ProgressBar } from '../components/UI';
import { BADGES } from '../data/curriculum';

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) { h = ((h << 5) - h) + str.charCodeAt(i); h |= 0; }
  return Math.abs(h).toString(36).toUpperCase().slice(0, 10);
}

const SKILLS = ['Marketing Strategy', 'Brand Development', 'Content Marketing', 'Copywriting', 'Social Media Marketing', 'SEO & Search Marketing', 'Paid Advertising', 'Email Marketing', 'Marketing Analytics', 'AI in Marketing'];

export default function CertificatePage({ state, totalLessons, allPhases }) {
  const { userName, completedLessons, completionPct, totalXP, quizResults } = state;
  const [editing, setEditing] = useState(false);
  const [certName, setCertName] = useState(userName || 'Your Name');
  const isEligible = completionPct >= 100;
  const certId = useMemo(() => hashCode(certName + 'markpro-v1'), [certName]);
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const avgScore = useMemo(() => {
    const scores = Object.values(quizResults);
    if (!scores.length) return null;
    return Math.round(scores.reduce((a, r) => a + (r.score / r.total), 0) / scores.length * 100);
  }, [quizResults]);

  const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=MarkPro%20Academy%20-%20Marketing%20Professional&organizationName=MarkPro%20Academy&certId=${certId}`;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 24px', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', margin: '0 0 4px', letterSpacing: '-0.2px' }}>Certificate of Completion</h1>
        <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>
          {isEligible ? 'Your certificate is ready.' : `Complete all ${totalLessons} lessons to earn your certificate.`}
        </p>
      </div>

      {!isEligible && (
        <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '18px 20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Lock size={20} color="#94A3B8" style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A', marginBottom: '6px' }}>
              {completionPct}% complete — {totalLessons - completedLessons.length} lessons remaining
            </div>
            <ProgressBar value={completedLessons.length} max={totalLessons} height={5} />
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button onClick={() => setEditing(!editing)} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', color: '#64748B', borderRadius: '7px', padding: '9px 16px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'Inter, sans-serif' }}>
          <Edit3 size={13} /> Edit Name
        </button>
        {isEligible && (
          <>
            <button onClick={() => window.print()} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '7px', padding: '9px 16px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'Inter, sans-serif' }}>
              <Printer size={13} /> Download PDF
            </button>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', color: '#0F172A', borderRadius: '7px', padding: '9px 16px', fontSize: '13px', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Share2 size={13} /> Add to LinkedIn
            </a>
          </>
        )}
      </div>

      {editing && (
        <div style={{ marginBottom: '18px', display: 'flex', gap: '8px' }}>
          <input autoFocus value={certName} onChange={e => setCertName(e.target.value)}
            placeholder="Enter your full name"
            style={{ flex: 1, background: '#FFFFFF', border: '1.5px solid #0F2D5A', borderRadius: '7px', padding: '10px 14px', color: '#0F172A', fontSize: '14px', outline: 'none', fontFamily: 'Inter, sans-serif' }} />
          <button onClick={() => setEditing(false)} style={{ background: '#0F2D5A', color: '#fff', border: 'none', borderRadius: '7px', padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={15} />
          </button>
        </div>
      )}

      {/* Certificate */}
      <div id="certificate-print" style={{ opacity: isEligible ? 1 : 0.6, filter: isEligible ? 'none' : 'grayscale(30%)' }}>
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '4px',
          padding: '56px 64px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 4px 40px rgba(15,45,90,0.08)',
        }}>
          {/* Top accent line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '5px', background: '#0F2D5A' }} />

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: '#0F2D5A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontWeight: '800', fontSize: '14px', color: '#fff' }}>M</span>
              </div>
              <span style={{ fontWeight: '700', fontSize: '15px', color: '#0F172A' }}>MarkPro Academy</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.7px', color: '#94A3B8', marginBottom: '2px' }}>Certificate ID</div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748B', fontFamily: 'monospace' }}>{certId}</div>
            </div>
          </div>

          {/* Main content */}
          <div style={{ marginBottom: '36px' }}>
            <div style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#94A3B8', marginBottom: '14px' }}>
              Certificate of Completion
            </div>
            <div style={{ fontSize: '14px', color: '#64748B', marginBottom: '8px' }}>This is to certify that</div>
            <div style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '800', color: '#0F172A', marginBottom: '10px', letterSpacing: '-0.5px', borderBottom: '2px solid #0F2D5A', paddingBottom: '12px', display: 'inline-block' }}>
              {certName || 'Your Name'}
            </div>
            <div style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.7', maxWidth: '500px', marginTop: '12px' }}>
              has successfully completed the <strong style={{ color: '#0F172A' }}>Complete Marketing Professional</strong> program at MarkPro Academy, demonstrating comprehensive knowledge and practical skills across all 19 phases of modern marketing.
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '32px', paddingTop: '24px', borderTop: '1px solid #F1F5F9', flexWrap: 'wrap' }}>
            {[
              { label: 'Lessons Completed', value: completedLessons.length },
              { label: 'Total XP Earned', value: totalXP.toLocaleString() },
              ...(avgScore !== null ? [{ label: 'Average Quiz Score', value: `${avgScore}%` }] : []),
              { label: 'Date Issued', value: date },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '3px' }}>{label}</div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A' }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '10px' }}>Skills Verified</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {SKILLS.map(skill => (
                <div key={skill} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '4px', padding: '4px 10px', fontSize: '12px', fontWeight: '500', color: '#334155', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#0F2D5A' }} />
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Signature area */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '24px', borderTop: '1px solid #F1F5F9' }}>
            <div>
              <div style={{ width: '120px', height: '1px', background: '#334155', marginBottom: '6px' }} />
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A' }}>MarkPro Academy</div>
              <div style={{ fontSize: '11px', color: '#94A3B8' }}>Academic Director</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px', color: '#94A3B8', marginBottom: '3px' }}>Verification</div>
              <div style={{ fontSize: '12px', color: '#64748B' }}>markproacademy.com/verify/{certId}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '18px 20px', marginTop: '18px' }}>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A', marginBottom: '10px' }}>How to use your certificate</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {[
            'Click "Download PDF" to save or print your certificate',
            'Click "Add to LinkedIn" to add this certification to your LinkedIn profile under Licenses & Certifications',
            'Add it to your CV under Certifications — reference the Certificate ID for verification',
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#1E40AF' }}>{i + 1}</span>
              </div>
              <span style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
