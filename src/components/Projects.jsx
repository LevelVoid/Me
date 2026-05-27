import { useState } from 'react';
import { projects } from '../data/portfolioData';

const FILTERS = ['All', 'iOS', 'Web', 'AI', 'Blockchain', 'Systems'];

function categoryMatch(project, filter) {
  if (filter === 'All') return true;
  const cat = project.category.toLowerCase();
  const map = {
    'iOS': 'ios',
    'Web': ['web', 'full-stack', 'real-time'],
    'AI': ['ai', 'agentic', 'ml', 'data'],
    'Blockchain': 'blockchain',
    'Systems': ['systems', 'cli', 'compiler'],
  };
  const v = map[filter];
  if (Array.isArray(v)) return v.some(k => cat.includes(k));
  return cat.includes(v);
}

const EMOJI_MAP = {
  'iOS / Mobile': '📱',
  'iOS / HealthTech / AI': '🩺',
  'iOS / AR / Outdoor': '🏔️',
  'iOS / eCommerce / AI': '🛍️',
  'Real-time Web / IoT': '🚗',
  'Full-Stack Web / Real-Time': '⚡',
  'Full-Stack / Developer Tools': '💻',
  'AI / Fintech / Backend': '🤖',
  'Data Engineering / ML': '📊',
  'Blockchain / Fintech': '⛓️',
  'Blockchain / Finance': '💰',
  'AI / Finance': '📈',
  'Backend / EdTech': '📚',
  'Blockchain / HR Tech': '✅',
  'Systems / Compiler Design': '⚙️',
  'CLI / Developer Tools': '🔧',
};

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = projects.filter(p => categoryMatch(p, active));

  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="label">Portfolio</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>
          Featured Architecture
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '540px', marginBottom: '2rem', lineHeight: 1.7 }}>
          A curated selection of iOS apps, real-time web applications, AI systems, and blockchain platforms — each solving a real problem.
        </p>

        {/* Filter pills */}
        <div className="projects__filter">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p }) {
  const isFeatured = p.featured;
  const emoji = EMOJI_MAP[p.category] || '🔷';

  return (
    <div className={`project-card${isFeatured ? ' project-card--featured' : ''}`}>
      {/* Accent stripe */}
      <div className="project-card__stripe" style={{ background: p.accent }} />

      {/* Top row */}
      <div className="project-card__top">
        <div className="project-card__icon" style={{ background: p.categoryBg }}>
          <span style={{ fontSize: '1.3rem' }}>{emoji}</span>
        </div>
        <span className="project-card__cat" style={{ background: p.categoryBg, color: p.categoryColor }}>
          {p.category}
        </span>
      </div>

      <div className="project-card__name">{p.name}</div>
      <div className="project-card__subtitle">{p.subtitle}</div>
      <p className="project-card__desc">{p.description}</p>

      {/* Highlights for featured */}
      {isFeatured && p.highlights && (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
          {p.highlights.map((h, i) => (
            <li key={i} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.82rem', color: 'var(--text-muted)', alignItems: 'flex-start' }}>
              <span style={{ color: p.categoryColor, marginTop: '0.2rem', flexShrink: 0 }}>✓</span>
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* Stack chips */}
      <div className="project-card__stack">
        {p.stack.slice(0, isFeatured ? 6 : 4).map((t) => (
          <span key={t} className="chip chip-neutral">{t}</span>
        ))}
        {p.stack.length > (isFeatured ? 6 : 4) && (
          <span className="chip chip-neutral">+{p.stack.length - (isFeatured ? 6 : 4)}</span>
        )}
      </div>

      {/* Footer */}
      <div className="project-card__footer">
        <span className="project-card__status">{p.status}</span>
        {p.github && (
          <a href={p.github} target="_blank" rel="noreferrer" className="project-card__link">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.57v-2.2c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}
