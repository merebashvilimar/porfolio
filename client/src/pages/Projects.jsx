import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FeaturedProject from '../components/FeaturedProject.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { useContent, useModal } from '../lib/context.js';

export default function Projects() {
  const c = useContent();
  const modal = useModal();

  return (
    <div className="page">
      <Header active="projects" />

      <section id="all-projects" className="container section projects projects-page">
        <div className="section-head">
          <div className="section-title">
            <span className="eyebrow">ALL PROJECTS{c ? ` · ${c.featured.length}` : ''}</span>
            <h2 className="h2">Projects</h2>
          </div>
          <p className="section-lead">As an AI-native engineer I take the requirements from the business with AI and do everything else myself: design, code, testing and DevOps. Every public site is SEO-optimized. Projects marked IT Business Analyst are where I did the analysis.</p>
        </div>

        {c && (
          <div className="featured-list">
            {c.featured.map((p, i) => <FeaturedProject key={p.name} project={p} index={i} />)}
          </div>
        )}

        <div className="all-projects">
          <button type="button" className="cta-btn" onClick={() => modal.open('consult')}>
            Have a project in mind? Free consultation <ArrowRight />
          </button>
          <Link to="/" className="pill-btn btn">Back to home</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
