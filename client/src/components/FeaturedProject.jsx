import { ArrowUpRight } from './Icons.jsx';

const BADGE_POS = {
  bl: { left: -16, bottom: 28 },
  br: { right: -14, bottom: 28 },
  tl: { left: -16, top: 64 },
  tr: { right: -14, top: 64 },
};
const GLOWS = [
  ['40% 60%', 'rgba(229,211,213,0.10) 40%'],
  ['60% 50%', 'rgba(108,94,95,0.22) 42%'],
  ['45% 55%', 'rgba(229,211,213,0.10) 42%'],
];

function Mock({ p, index }) {
  const [at, mid] = GLOWS[index % GLOWS.length];
  const inner = (
    <>
      <div
        className="mock-glow"
        aria-hidden="true"
        style={{ background: `radial-gradient(ellipse at ${at}, rgba(198,136,146,0.34) 0%, ${mid}, rgba(22,20,20,0) 72%)` }}
      />
      <div className="mock-frame" style={{ background: p.imageBg || '#201D1D' }}>
        <div className="mock-bar">
          <div className="mock-dots"><span /><span /><span /></div>
          <span className="mock-url">{p.urlLabel}</span>
          <span className="mock-spacer" />
        </div>
        <img src={p.image} alt={p.imageAlt} loading="lazy" />
      </div>
      {p.badges.map((b) => (
        <span key={b.text} className={b.pos[1] === 'l' ? 'badge badge-l' : 'badge badge-r'} style={BADGE_POS[b.pos]}>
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
  const isBA = p.role === 'IT Business Analyst';
  return (
    <div className="featured-copy">
      <div className="featured-meta">
        <span className="featured-num">{String(index + 1).padStart(2, '0')}</span>
        <span className={isBA ? 'role-chip ba' : 'role-chip'}>{p.role}</span>
      </div>
      <div className="featured-titles">
        <h3>{p.name}</h3>
        <span className="featured-sub">{p.subtitle}</span>
      </div>
      <p className="featured-desc">{p.desc}</p>
      <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
      <div className="stack">
        <span className="stack-label">{isBA ? 'FOCUS' : 'STACK'}</span>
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
  const reverse = index % 2 === 1;
  return (
    <article className={reverse ? 'featured reverse' : 'featured'}>
      {reverse
        ? <><Copy p={project} index={index} /><Mock p={project} index={index} /></>
        : <><Mock p={project} index={index} /><Copy p={project} index={index} /></>}
    </article>
  );
}
