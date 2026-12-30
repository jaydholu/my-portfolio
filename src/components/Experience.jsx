import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, Briefcase } from 'lucide-react';
import { useInView } from '../hooks/useInView';

function TimelineCard({ exp, index, inView, side }) {
  const [hovered, setHovered] = useState(false);
  const isLeft = side === 'left';

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 48px 1fr',
      gap: 0,
      alignItems: 'flex-start',
      marginBottom: 48,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
    }} className="timeline-row">

      {/* Left side */}
      <div style={{ paddingRight: 32, paddingTop: 8, textAlign: 'right' }}>
        {isLeft ? (
          <TimelineContent exp={exp} hovered={hovered} setHovered={setHovered} />
        ) : (
          <TimelineMeta exp={exp} align="right" />
        )}
      </div>

      {/* Center line + dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <div style={{
          width: 14, height: 14,
          borderRadius: '50%',
          background: 'var(--text-primary)',
          border: '3px solid var(--bg)',
          outline: '1.5px solid var(--border-strong)',
          flexShrink: 0,
          marginTop: 18,
          zIndex: 1,
          transition: 'transform 0.2s',
          transform: hovered ? 'scale(1.4)' : 'scale(1)',
        }} />
        <div style={{
          flex: 1, width: 1,
          background: 'var(--border)',
          marginTop: 8,
          minHeight: 80,
        }} />
      </div>

      {/* Right side */}
      <div style={{ paddingLeft: 32, paddingTop: 8 }}>
        {isLeft ? (
          <TimelineMeta exp={exp} align="left" />
        ) : (
          <TimelineContent exp={exp} hovered={hovered} setHovered={setHovered} />
        )}
      </div>
    </div>
  );
}

function TimelineContent({ exp, hovered, setHovered }) {
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '24px 26px',
        borderRadius: 14,
        border: '1px solid',
        borderColor: hovered ? 'var(--border-strong)' : 'var(--border)',
        background: 'var(--surface)',
        boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all 0.25s ease',
        textAlign: 'left',
      }}
    >
      {/* Company + logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          border: '1px solid var(--border)',
          background: 'var(--surface-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', flexShrink: 0,
        }}>
          {exp.logo ? (
            <img src={exp.logo} alt={exp.company}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={e => { e.target.style.display = 'none' }}
            />
          ) : (
            <Briefcase size={16} style={{ color: 'var(--text-muted)' }} />
          )}
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-primary)', lineHeight: 1.2 }}>
            {exp.role}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
            {exp.company}
          </div>
        </div>
      </div>

      {/* Type badge */}
      <span style={{
        display: 'inline-block',
        fontSize: 10, fontWeight: 600, fontFamily: 'var(--font-body)',
        letterSpacing: '0.1em', textTransform: 'uppercase',
        padding: '3px 10px', borderRadius: 5,
        background: 'var(--surface-2)', color: 'var(--text-muted)',
        border: '1px solid var(--border)',
        marginBottom: 14,
      }}>
        {exp.type}
      </span>

      {/* Description */}
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, lineHeight: 1.7, color: 'var(--text-secondary)', margin: '0 0 16px' }}>
        {exp.description}
      </p>

      {/* Skills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {exp.skills.map(s => (
          <span key={s} className="tag-pill">{s}</span>
        ))}
      </div>
    </div>
  );
}

function TimelineMeta({ exp, align }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: align === 'right' ? 'flex-end' : 'flex-start', paddingTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Calendar size={12} style={{ color: 'var(--text-muted)' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>{exp.duration}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <MapPin size={12} style={{ color: 'var(--text-muted)' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-muted)' }}>{exp.location}</span>
      </div>
    </div>
  );
}

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [ref, inView] = useInView();

  useEffect(() => {
    fetch('/data/experience.json').then(r => r.json()).then(setExperiences).catch(() => {});
  }, []);

  return (
    <section id="experience" style={{ padding: '120px 0', borderTop: '1px solid var(--border)' }}>
      <div ref={ref} style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          marginBottom: 72, flexWrap: 'wrap', gap: 16,
          opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <span className="section-label" style={{ padding: '4px 12px', border: '1px solid var(--border-strong)', borderRadius: 6, flexShrink: 0 }}>Experience</span>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-primary)', margin: 0 }}>
              Career timeline
            </h2>
          </div>
          <Link to="/experience"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-body)', color: 'var(--text-secondary)', textDecoration: 'none', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 16px', transition: 'color 0.2s, border-color 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--text-primary)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            Full timeline <ArrowRight size={13} />
          </Link>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', minHeight: 200 }}>
          {experiences.map((exp, i) => (
            <TimelineCard
              key={exp.company + exp.role}
              exp={exp}
              index={i}
              inView={inView}
              side={i % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-row {
            grid-template-columns: 24px 1fr !important;
            gap: 0 16px !important;
          }
          .timeline-row > div:first-child { display: none !important; }
          .timeline-row > div:last-child { padding-left: 0 !important; }
          .timeline-row > div:nth-child(2) { align-items: flex-start !important; }
        }
      `}</style>
    </section>
  );
}
