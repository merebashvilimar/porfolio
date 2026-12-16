import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Portrait from '../components/Portrait.jsx';
import FeaturedProject from '../components/FeaturedProject.jsx';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Code, Chat, Briefcase, Calendar } from '../components/Icons.jsx';
import { useContent, useModal } from '../lib/context.js';

// The projects picked for the home page, in their order; falls back to the first four.
function homeList(c) {
  const picked = (c.homeProjects || []).map((n) => c.featured.find((p) => p.name === n)).filter(Boolean);
  return picked.length ? picked : c.featured.slice(0, 4);
}

export default function Home() {
  const c = useContent();
  const modal = useModal();

  return (
    <div className="page">
      <Header />

      {/* HERO */}
      <section id="top" className="hero">
        <Portrait />
        <div className="hero-copy">
          <h1 className="hero-name">Mariam for Business</h1>
          <p className="hero-tagline">AI-native engineer who turns your idea into a product.</p>
        </div>
        <a href="#projects" className="scroll-cue" aria-label="Scroll down">
          <span className="mouse"><span className="wheel" /></span>
        </a>
      </section>

      {/* ALL PROJECTS */}
      <section id="projects" className="container section projects">
        <div className="section-head">
          <div className="section-title">
            <span className="eyebrow">01 — SELECTED PROJECTS</span>
            <h2 className="h2">Projects</h2>
          </div>
          <p className="section-lead">As an AI-native engineer I take the requirements from the business with AI and do everything else myself: design, code, testing and DevOps. Every public site is SEO-optimized. Projects marked IT Business Analyst are where I did the analysis.</p>
        </div>

        {c && (
          <>
            <div className="process-grid">
              {c.process.map((s, i) => (
                <div key={s.title} className="process-cell">
                  <span className="mono-num">{String(i + 1).padStart(2, '0')}</span>
                  <div><strong>{s.title}</strong><span className="txt">{s.text}</span></div>
                </div>
              ))}
            </div>
            <div className="featured-list">
              {homeList(c).map((p, i) => <FeaturedProject key={p.name} project={p} index={i} />)}
            </div>
            <div className="all-projects">
              <Link to="/projects" className="cta-btn">
                See all projects ({c.featured.length}) <ArrowRight />
              </Link>
            </div>
          </>
        )}
      </section>

      {/* WORKS */}
      <section id="works" className="container section works">
        <div className="section-head">
          <div className="section-title">
            <span className="eyebrow">02 — WORKS</span>
            <h2 className="h2">Works</h2>
          </div>
          <p className="section-lead">Every product I've worked on, with what I did, a link to the live product and the code where it can be shared.</p>
        </div>
        <div className="works-grid">
          {c?.works.map((p) => (
            <article key={p.num} className="card">
              <div className="card-top">
                <span className="card-org">{p.num} · {p.org}</span>
                <span className="card-role">{p.role}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="chips">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="actions">
                <a className="pill-btn btn" href={p.live} target="_blank" rel="noopener">Live product <ArrowUpRight /></a>
                <a className="pill-btn btn" href={p.code} target="_blank" rel="noopener"><Code /> View code</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container contact">
        <div className="contact-box">
          <div className="contact-head">
            <span className="eyebrow">03 — CONTACT</span>
            <h2 className="h2">Have an idea? Let's turn it into a product.</h2>
            <p>Leave a message, send an offer, or book a free 30-minute consultation about your project.</p>
          </div>
          <div className="contact-options">
            <button type="button" className="contact-option btn" onClick={() => modal.open('message')}>
              <Chat /><strong>Leave a message</strong><span>Questions, ideas, anything.</span>
            </button>
            <button type="button" className="contact-option btn" onClick={() => modal.open('offer')}>
              <Briefcase /><strong>Send an offer</strong><span>A role, a contract or a project.</span>
            </button>
            <button type="button" className="contact-option primary btn" onClick={() => modal.open('consult')}>
              <Calendar /><strong>Free consultation</strong><span>30 minutes, no strings attached.</span>
            </button>
          </div>
          {c && (
            <div className="contact-links">
              <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
              <a href={c.contact.phoneHref}>{c.contact.phone}</a>
              <a href={c.contact.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <span>{c.contact.location}</span>
            </div>
          )}
        </div>
      </section>

      <Footer />

      <button type="button" className="fab" onClick={() => modal.open('message')} aria-label="Send Mariam a message">
        <Chat size={20} sw={1.8} />
        Message me
      </button>
    </div>
  );
}
