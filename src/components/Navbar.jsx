import { useState, useEffect } from 'react';
import { personal } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? '0 4px 24px -4px rgba(0,0,0,0.08)' : 'none' }}>
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo">
          <span>Pradeep</span>Biswas
        </a>

        <ul className="navbar__links">
          {[['#about', 'About'], ['#experience', 'Experience'], ['#projects', 'Projects'], ['#publications', 'Publications'], ['#contact', 'Contact']].map(([href, label]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>

        <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.82rem' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
          </svg>
          Resume
        </a>
      </div>
    </nav>
  );
}
