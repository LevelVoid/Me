import { stats } from '../data/portfolioData';

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="container">
        <div className="stats-bar__grid">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-item__value">{s.value}</div>
              <div className="stat-item__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
