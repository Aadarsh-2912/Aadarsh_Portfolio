import React, { useState } from 'react';
import Reveal from './Reveal';
import { Magnetic } from './FX';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const change = (e) => {
    setF({ ...f, [e.target.name]: e.target.value });
    setErr({ ...err, [e.target.name]: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const next = {};
    if (!f.name.trim()) next.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) next.email = 'Please enter a valid email';
    if (!f.message.trim()) next.message = 'Please write a message';
    setErr(next);
    if (Object.keys(next).length) return;
    // Spam trap: real visitors never see or fill this field.
    if (e.currentTarget.elements._honey?.value) return;

    setStatus('sending');
    try {
      // With VITE_CONTACT_API set, mail goes through our Google SMTP endpoint;
      // otherwise fall back to FormSubmit so the static site still works.
      const api = import.meta.env.VITE_CONTACT_API;
      const res = await fetch(api || `https://formsubmit.co/ajax/${profile.formAlias || profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          message: f.message,
          _subject: `Portfolio message from ${f.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send failed');
      setStatus('sent');
      setF({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${f.name || 'a visitor'}`)}&body=${encodeURIComponent(f.message)}`;

  return (
    <section id="contact" className="section finale" data-ch="6">
      <div className="wrap contact">
        <Reveal className="contact__intro">
          <p className="eyebrow">06 · Epilogue</p>
          <h2 className="h2 h2--xl">Let&apos;s build <span className="grad">something</span>.</h2>
          <p className="lead">Have a project, a role or just a question? I usually reply within a day.</p>
          <ul className="contact__list">
            <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span>Phone</span><a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
            <li><span>Based in</span><b>{profile.location}</b></li>
            <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">Aadarsh-2912</a></li>
          </ul>
        </Reveal>

        <Reveal as="form" className="form" delay={100} onSubmit={submit} noValidate>
          <label>
            <span>Name</span>
            <input name="name" value={f.name} onChange={change} autoComplete="name" placeholder="Your name" aria-invalid={!!err.name} />
            {err.name && <em>{err.name}</em>}
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" value={f.email} onChange={change} autoComplete="email" placeholder="you@company.com" aria-invalid={!!err.email} />
            {err.email && <em>{err.email}</em>}
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="5" value={f.message} onChange={change} placeholder="Tell me about your project" aria-invalid={!!err.message} />
            {err.message && <em>{err.message}</em>}
          </label>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="form__trap" aria-hidden="true" />
          <Magnetic>
            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'} <span aria-hidden="true">&rarr;</span>
            </button>
          </Magnetic>
          <div className="form__status" role="status" aria-live="polite">
            {status === 'sent' && <p className="form__ok">Thanks! Your message is on its way and I will reply soon.</p>}
            {status === 'error' && (
              <p className="form__fail">
                Could not send that just now. <a href={mailtoHref}>Email me directly</a> instead.
              </p>
            )}
            {(status === 'idle' || status === 'sending') && <p className="form__note">Your message goes straight to my inbox.</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
