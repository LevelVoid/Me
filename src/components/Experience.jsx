import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <p className="label">Work Experience</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '2.5rem' }}>
          Where I've shipped real products.
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {experience.map((exp, i) => (
            <div key={i} className="experience__card">
              <div className="experience__header">
                <div>
                  <div className="experience__role">{exp.role}</div>
                  <div className="experience__company">{exp.company} — {exp.project}</div>
                  <div className="experience__meta">
                    {exp.location} · {exp.period}
                  </div>
                </div>
                <span className="experience__tag">Internship</span>
              </div>
              <ul className="experience__bullets">
                {exp.bullets.map((b, j) => (
                  <li key={j}>
                    <span className="experience__bullet-dot" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Philosophy quote */}
        <div className="quote-section" style={{ marginTop: '3rem' }}>
          <div className="quote-section__mark">"</div>
          <blockquote className="quote-section__text">
            "The role of an architect is not just to build structures, but to design the flow of human interaction with the digital world."
          </blockquote>
          <div className="quote-section__author">
            <div className="quote-section__author-line" />
            <span className="quote-section__author-name">Philosophy of Solution Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}
