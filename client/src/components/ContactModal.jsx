import { useEffect, useState } from 'react';
import { Close, ArrowRight } from './Icons.jsx';

const META = {
  message: { label: 'Message', title: 'Leave a message', msg: 'Your message', hint: 'Tell me about your idea or question…', send: 'Send message', subj: 'Message' },
  offer: { label: 'Offer', title: 'Send an offer', msg: 'The offer', hint: 'Role or project, scope, timeline and budget…', send: 'Send offer', subj: 'Offer' },
  consult: { label: 'Free consultation', title: 'Book a free consultation', msg: 'What should we talk about?', hint: 'Your idea, your current stage and 2–3 times that suit you…', send: 'Request consultation', subj: 'Free consultation request' },
};

export default function ContactModal({ initialType = 'consult', email = 'merebashvilimariam04@gmail.com', onClose }) {
  const [type, setType] = useState(initialType);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setSent(false); };

  const m = META[type];
  const subject = m.subj + (form.name ? ' from ' + form.name : '') + ' — Mariam for Business';
  const body = (form.message || '') + '\n\n—\nName: ' + (form.name || '') + '\nEmail: ' + (form.email || '') + (form.company ? '\nCompany: ' + form.company : '');
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Contact Mariam">
        <div className="modal-head">
          <span className="modal-title">{m.title}</span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><Close /></button>
        </div>

        <div className="type-tabs">
          {Object.keys(META).map((k) => (
            <button key={k} type="button" className={k === type ? 'type-tab on' : 'type-tab'} onClick={() => setType(k)}>
              {META[k].label}
            </button>
          ))}
        </div>

        <div className="field-row">
          <label className="field">Your name
            <input className="input" type="text" value={form.name} onChange={set('name')} placeholder="Jane Doe" />
          </label>
          <label className="field">Email
            <input className="input" type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />
          </label>
        </div>
        <label className="field">Company (optional)
          <input className="input" type="text" value={form.company} onChange={set('company')} placeholder="Company name" />
        </label>
        <label className="field">{m.msg}
          <textarea className="input" rows={5} value={form.message} onChange={set('message')} placeholder={m.hint} />
        </label>

        <a className="send" href={mailto} target="_blank" rel="noopener" onClick={() => setSent(true)}>
          {m.send}<ArrowRight />
        </a>
        <span className="send-note">
          {sent ? 'Your email app should open with everything filled in. Hit send there.' : 'Opens your email app with the message ready to send.'}
        </span>
      </div>
    </div>
  );
}
