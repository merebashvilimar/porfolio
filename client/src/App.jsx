import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ContentContext, ModalContext } from './lib/context.js';
import { fetchContent } from './lib/api.js';
import ContactModal from './components/ContactModal.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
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
