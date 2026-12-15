import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { useContent, useModal } from '../lib/context.js';

export default function About() {
  const c = useContent();
  const modal = useModal();

  return (
    <div className="page">
      <Header active="about" />

      {/* ABOUT */}
      <section id="about" className="container section about">
        <div className="about-head">
          <div className="section-title">
            <span className="eyebrow">01 — ABOUT</span>
            <h2 className="h2">An AI-native engineer who speaks business.</h2>
          </div>
          <p>{c?.about.intro}</p>
        </div>
        <div className="steps-grid">
          {c?.about.steps.map((s, i) => (
            <div key={s.title} className="step">
              <span className="mono-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="container section experience">
        <div className="section-title">
          <span className="eyebrow">02 — EXPERIENCE</span>
          <h2 className="h2">Curriculum vitae</h2>
        </div>
        <div className="jobs">
          {c?.jobs.map((job) => (
            <article key={job.company} className="job">
              <div className="job-meta">
                <span className="job-when">{job.when}</span>
                <span className="job-company">{job.company}</span>
                <span className="job-role">{job.role}</span>
              </div>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="edu-grid">
          {c?.education.map((e) => (
            <div key={e.label} className="edu">
              <span className="edu-label">{e.label}</span>
              <span className="edu-title">{e.title}</span>
              <span className="edu-text">{e.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="container section skills">
        <div className="section-title">
          <span className="eyebrow">03 — SKILLS</span>
          <h2 className="h2">Toolkit</h2>
        </div>
        <div className="skills-grid">
          {c?.skills.map((g) => (
            <div key={g.title} className="skill-group">
              <span className="skill-title">{g.title}</span>
              <div className="chips">{g.items.map((s) => <span key={s} className="skill">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container cta">
        <div className="cta-box">
          <h2>Have an idea? Let's turn it into a product.</h2>
          <button type="button" className="cta-btn" onClick={() => modal.open('message')}>
            Get in touch <ArrowRight />
          </button>
        </div>
      </section>

      <Footer short />
    </div>
  );
}
