import { personal, education, skills } from '../data/portfolioData';

function ContactIcon({ type }) {
  if (type === 'email') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  );
  if (type === 'phone') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-.73a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  );
  if (type === 'location') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
  return null;
}

export default function About() {
  const edu = education[0];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about__grid">

          {/* Left — text */}
          <div>
            <p className="label">About Me</p>
            <h2 className="about__heading">
              A <em>generalist</em> who ships with precision.
            </h2>
            <p className="about__bio">{personal.bio}</p>
            <p className="about__bio" style={{ marginTop: '-1rem' }}>
              Currently studying at MIT World Peace University and open to internships, freelance engagements, and collaborative engineering projects across the full stack.
            </p>

            <div className="about__contact">
              <div className="about__contact-item">
                <ContactIcon type="email" />
                <a href={`mailto:${personal.email}`} style={{ color: 'var(--brand)' }}>{personal.email}</a>
              </div>
              <div className="about__contact-item">
                <ContactIcon type="phone" />
                <span>{personal.phone}</span>
              </div>
              <div className="about__contact-item">
                <ContactIcon type="location" />
                <span>{personal.location}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href={personal.github} target="_blank" rel="noreferrer" className="btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.57v-2.2c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM6.6 20.45H4.07V9H6.6v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right — card */}
          <div className="about__card">
            {/* Education */}
            <p className="label">Education</p>
            <div className="edu-item">
              <div className="edu-item__inst">{edu.institution}</div>
              <div className="edu-item__deg">{edu.degree}</div>
              <div className="edu-item__meta">
                <span>{edu.location}</span>
                <span>·</span>
                <span>{edu.period}</span>
              </div>
              <span className="edu-item__cgpa">CGPA {edu.cgpa}</span>
              <div className="coursework">
                {edu.coursework.map((c) => (
                  <span key={c} className="chip chip-neutral" style={{ fontSize: '0.72rem' }}>{c}</span>
                ))}
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }} />

            {/* Skills grid */}
            <p className="label">Skills</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.entries(skills).map(([cat, tags]) => (
                <div key={cat}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>{cat}</div>
                  <div className="skill-tags">
                    {tags.map((t) => <span key={t} className="skill-tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
