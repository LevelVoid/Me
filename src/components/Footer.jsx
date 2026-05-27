import { personal } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <div className="footer__brand">Pradeep<span style={{ color: 'var(--text)' }}>Biswas</span></div>
          <div className="footer__copy">© {year} · Built with React + Vite · Pune, Maharashtra</div>
        </div>

        <div className="footer__links">
          <a href={personal.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${personal.email}`}>Email</a>
          <a href={personal.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  );
}
