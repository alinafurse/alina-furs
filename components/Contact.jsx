'use client';
import { useState } from 'react';
import SectionTitle from './SectionTitle';

export default function Contact({ block }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(block.formspreeUrl, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id={block.anchor} className="sec sky">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="contact-grid">
          <div className="contacts" data-aos="fade-up">
            {(block.contacts || []).map((c, i) => (
              <div key={i} className="glass contact-item">
                <div className="kicker">{c.label}</div>
                <div className="contact-val">
                  {c.link ? <a href={c.link} target="_blank" rel="noopener noreferrer">{c.value}</a> : c.value}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={onSubmit} className="glass form" data-aos="fade-up" data-aos-delay="100">
            <div className="form-row">
              <input type="text" name="name" placeholder={block.namePlaceholder} required />
              <input type="email" name="email" placeholder={block.emailPlaceholder} required />
            </div>
            <input type="text" name="subject" placeholder={block.subjectPlaceholder} required />
            <textarea name="message" rows={5} placeholder={block.messagePlaceholder} required></textarea>
            {status === 'error' && <p className="form-msg err">{block.errorMessage}</p>}
            {status === 'sent' && <p className="form-msg ok">{block.successMessage}</p>}
            <button type="submit" className="btn btn-wine" disabled={status === 'sending'}>
              {status === 'sending' ? '…' : block.buttonLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
