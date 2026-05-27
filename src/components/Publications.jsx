import { publications, achievements } from '../data/portfolioData';

export default function Publications() {
  return (
    <section id="publications" className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <p className="label">Research & Achievements</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '2.5rem' }}>
          Publications & Recognition
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
          {publications.map((pub, i) => (
            <div key={i} className="pub-card">
              <div className="pub-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div className="pub-card__title">{pub.title}</div>
                <div className="pub-card__journal">{pub.journal}</div>
                <div className="pub-card__date">{pub.date}</div>
                <p className="pub-card__desc">{pub.description}</p>
                <a href={pub.link} target="_blank" rel="noreferrer" className="btn-ghost" style={{ paddingLeft: 0 }}>
                  Read Paper
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <div>
            <p className="label" style={{ marginBottom: '1.25rem' }}>Achievements</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {achievements.map((ach, i) => (
                <div key={i} style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  boxShadow: 'var(--shadow-sm)',
                }}>
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: '0.75rem',
                    background: 'var(--brand-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '1.2rem',
                  }}>🏆</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.3rem' }}>{ach.title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{ach.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
