import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ContentContext, ModalContext } from './lib/context.js';
import { fetchContent } from './lib/api.js';
import ContactModal from './components/ContactModal.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef(null);
  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;
    const el = hash && document.getElementById(hash.slice(1));
    if (el && samePage) { el.scrollIntoView({ behavior: 'smooth' }); return undefined; }
    if (el) {
      // New page: jump instantly (a smooth scroll gets cut short while the page and menu settle),
      // then aim again once images have taken their space.
      const go = () => el.scrollIntoView({ behavior: 'instant' });
      const raf = requestAnimationFrame(go);
      const t = setTimeout(go, 350);
      return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [content, setContent] = useState(null);
  const [modal, setModal] = useState({ open: false, type: 'consult' });

  useEffect(() => { fetchContent().then(setContent).catch(console.error); }, []);

  const modalApi = {
    open: (type) => setModal({ open: true, type }),
    close: () => setModal((m) => ({ ...m, open: false })),
  };

  return (
    <ContentContext.Provider value={content}>
      <ModalContext.Provider value={modalApi}>
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<Home />} />
        </Routes>
        {modal.open && (
          <ContactModal
            initialType={modal.type}
            email={content?.contact.email}
            onClose={modalApi.close}
          />
        )}
      </ModalContext.Provider>
    </ContentContext.Provider>
  );
}
