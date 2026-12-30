import { useState, useEffect } from 'react';
import { MapPin, Calendar, Briefcase } from 'lucide-react';
import Footer from '../components/Footer';

function TimelineCard({ exp, index, isLeft }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 48px 1fr',
      alignItems: 'flex-start',
      marginBottom: 56,
      animation: `fadeUp 0.5s ease ${index * 0.1}s both`,
    }} className="timeline-row">

      {/* Left */}
      <div style={{ paddingRight: 32, paddingTop: 8, textAlign: 'right' }}>
        {isLeft ? (
          <CardContent exp={exp} hovered={hovered} setHovered={setHovered} />
        ) : (
          <Meta exp={exp} align="right" />
        )}
      </div>

      {/* Center */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: 14, height: 14, borderRadius: '50%',
          background: 'var(--text-primary)',
          border: '3px solid var(--bg)',
          outline: '1.5px solid var(--border-strong)',
          flexShrink: 0, marginTop: 20, zIndex: 1,
          transition: 'transform 0.2s',
          transform: hovered ? 'scale(1.4)' : 'scale(1)',
        }} />
        <div style={{ flex: 1, width: 1, background: 'var(--border)', marginTop: 8, minHeight: 80 }} />
      </div>

      {/* Right */}
      <div style={{ paddingLeft: 32, paddingTop: 8 }}>
        {isLeft ? (
          <Meta exp={exp} align="left" />
        ) : (
          <CardContent exp={exp} hovered={hovered} setHovered={setHovered} />
        )}
      </div>
    </div>
  );
}

function CardContent({ exp, hovered, setHovered }) {
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '28px', borderRadius: 14,
        border: '1px solid',
        borderColor: hovered ? 'var(--border-strong)' : 'var(--border)',
        background: 'var(--surface)',
        boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all 0.25s ease', textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          border: '1px solid var(--border)', background: 'var(--surface-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', flexShrink: 0,
        }}>
          {exp.logo ? (
            <img src={exp.logo} alt={exp.company}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={e => e.target.style.display = 'none'}
            />
          ) : (
            <Briefcase size={18} style={{ color: 'var(--text-muted)' }} />
          )}
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-primary)', lineHeight: 1.2 }}>{exp.role}</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-secondary)', marginTop: 3 }}>{exp.company}</div>
        </div>
      </div>

      <span style={{
        display: 'inline-block', fontSize: 10, fontWeight: 600,
        fontFamily: 'var(--font-body)', letterSpacing: '0.1em', textTransform: 'uppercase',
        padding: '3px 10px', borderRadius: 5,
        background: 'var(--surface-2)', color: 'var(--text-muted)',
        border: '1px solid var(--border)', marginBottom: 16,
      }}>{exp.type}</span>

      <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.75, color: 'var(--text-secondary)', margin: '0 0 18px' }}>{exp.description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {exp.skills.map(s => <span key={s} className="tag-pill">{s}</span>)}
      </div>
    </div>
  );
}

function Meta({ exp, align }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: align === 'right' ? 'flex-end' : 'flex-start', paddingTop: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Calendar size={13} style={{ color: 'var(--text-muted)' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>{exp.duration}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <MapPin size={13} style={{ color: 'var(--text-muted)' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)' }}>{exp.location}</span>
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetch('/data/experience.json').then(r => r.json()).then(setExperiences).catch(() => {});
  }, []);

  return (
    <>
      <main style={{ minHeight: '100vh', paddingTop: 64 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>

          <div style={{ marginBottom: 72 }}>
            <span className="section-label" style={{ display: 'block', marginBottom: 12, fontSize: 18, border: 'none' }}>Experience</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 60px)', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-primary)', margin: '0 0 16px' }}>
              Career timeline
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-secondary)', margin: 0 }}>
              My professional journey so far.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {experiences.map((exp, i) => (
              <TimelineCard key={exp.company + exp.role} exp={exp} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .timeline-row { grid-template-columns: 24px 1fr !important; gap: 0 16px !important; }
          .timeline-row > div:first-child { display: none !important; }
          .timeline-row > div:last-child { padding-left: 0 !important; }
        }
      `}</style>
    </>
  );
}
