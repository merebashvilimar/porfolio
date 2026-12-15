import { ArrowUpRight } from './Icons.jsx';

function Mock({ p }) {
  const inner = (
    <>
      <div
        className="mock-glow"
        aria-hidden="true"
        style={{ background: `radial-gradient(ellipse at ${p.glow}, rgba(198,136,146,0.34) 0%, ${p.glowMid}, rgba(22,20,20,0) 72%)` }}
      />
      <div className="mock-frame" style={{ background: p.imageBg }}>
        <div className="mock-bar">
          <div className="mock-dots"><span /><span /><span /></div>
          <span className="mock-url">{p.urlLabel}</span>
          <span className="mock-spacer" />
        </div>
        <img src={p.image} alt={p.imageAlt} loading="lazy" />
      </div>
      {p.badges.map((b) => (
        <span key={b.text} className="badge" style={b.pos}>
          {b.dot && <span className="badge-dot" style={{ background: b.dot, boxShadow: `0 0 10px ${b.dot}` }} />}
          {b.text}
        </span>
      ))}
    </>
  );

  return p.url ? (
    <a className="mock" href={p.url} target="_blank" rel="noopener" aria-label={`Open the ${p.name} website`}>{inner}</a>
  ) : (
    <div className="mock">{inner}</div>
  );
}

function Copy({ p, index }) {
  return (
    <div className="featured-copy">
      <span className="featured-num">{String(index + 1).padStart(2, '0')}</span>
      <div className="featured-titles">
        <h3>{p.name}</h3>
        <span className="featured-sub">{p.subtitle}</span>
      </div>
      <p className="featured-desc">{p.desc}</p>
      <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
      <div className="stack">
        <span className="stack-label">STACK</span>
        <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </div>
      {p.url && (
        <div className="actions">
          <a className="pill-btn btn" href={p.url} target="_blank" rel="noopener">Visit live site <ArrowUpRight /></a>
        </div>
      )}
    </div>
  );
}

export default function FeaturedProject({ project, index }) {
  return (
    <article className={project.reverse ? 'featured reverse' : 'featured'}>
      {project.reverse
        ? <><Copy p={project} index={index} /><Mock p={project} /></>
        : <><Mock p={project} /><Copy p={project} index={index} /></>}
    </article>
  );
}
