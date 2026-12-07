"use client";

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FaSpinner, FaCheckCircle, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter, FaWhatsapp } from 'react-icons/fa';

/* shared input class — CSS focus ring, works on mobile */
const inputCls =
  'w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors duration-200 ' +
  'bg-white/[0.04] border border-white/[0.08] text-[#E8E8F0] ' +
  'focus:border-[#00D4FF] focus:bg-white/[0.06] ' +
  'placeholder:text-white/20';

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd    = new FormData(e.currentTarget);
    const name  = fd.get('name') as string;
    const email = fd.get('email') as string;
    const msg   = fd.get('message') as string;

    if (!name || name.trim().length < 2)                       { toast.error('Please enter your full name.'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))  { toast.error('Please enter a valid email.'); return; }
    if (!msg   || msg.trim().length < 10)                      { toast.error('Message must be at least 10 characters.'); return; }

    setBusy(true);
    const apiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!apiKey) { toast.error('Form not configured. Email me directly.'); setBusy(false); return; }

    fd.append('access_key', apiKey);

    try {
      const res    = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });
      const result = await res.json();
      if (result.success) {
        setDone(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setDone(false), 6000);
      } else {
        toast.error('Something went wrong. Try emailing directly.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-16 sm:pb-24">

        {/* Header */}
        <div className="mb-10 sm:mb-14">
          <p className="section-label mb-3 sm:mb-4">06 — Contact</p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white leading-tight mb-3 sm:mb-4">
            Let&apos;s build something<span className="gradient-text"> real.</span>
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'rgba(232,232,240,0.45)' }}>
            Got a project, an idea, or a painful manual operation? I&apos;m all ears.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 lg:gap-8">

          {/* ── Form ── */}
          <div className="glass rounded-2xl p-5 sm:p-7 md:p-10">
            <h2 className="text-base sm:text-lg font-black text-white mb-5 sm:mb-7">Send a message</h2>

            {done && (
              <div className="mb-5 p-4 rounded-xl flex items-start gap-3 animate-slide-down"
                style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
                <FaCheckCircle className="w-5 h-5 text-[#00ff88] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#00ff88]">Sent!</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(232,232,240,0.5)' }}>
                    I&apos;ll reply within 24 hours.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,232,240,0.5)' }}>
                    Your name *
                  </label>
                  <input id="name" name="name" type="text" required autoComplete="name"
                    placeholder="e.g. Ahmed Khan" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,232,240,0.5)' }}>
                    Email *
                  </label>
                  <input id="email" name="email" type="email" required autoComplete="email"
                    placeholder="you@example.com" className={inputCls} />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,232,240,0.5)' }}>
                  Subject
                </label>
                <input id="subject" name="subject" type="text"
                  placeholder="What is this about?" className={inputCls} />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,232,240,0.5)' }}>
                  Message *
                </label>
                <textarea id="message" name="message" required rows={5}
                  placeholder="Describe your project or the problem you want to solve…"
                  className={`${inputCls} resize-none`} />
              </div>

              <button type="submit" disabled={busy}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-[#0A0A0F] transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: busy ? 'rgba(0,212,255,0.5)' : 'linear-gradient(135deg,#00D4FF,#0099CC)',
                  boxShadow: busy ? 'none' : '0 0 24px rgba(0,212,255,0.3)',
                }}>
                {busy
                  ? <><FaSpinner className="animate-spin w-4 h-4" /> Sending…</>
                  : <>Send message
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                }
              </button>
            </form>
          </div>

          {/* ── Sidebar ── */}
          <div className="flex flex-col gap-3 sm:gap-4">

            {/* Email */}
            <div className="glass rounded-2xl p-4 sm:p-5 flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                <FaEnvelope className="w-4 h-4 text-[#00D4FF]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium mb-0.5" style={{ color: 'rgba(232,232,240,0.4)' }}>Email</p>
                <a href="mailto:memonbisma22@gmail.com"
                  className="text-sm font-semibold text-white hover:text-[#00D4FF] transition-colors truncate block">
                  memonbisma22@gmail.com
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923708625821?text=Hi%20Khanzadi!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-200 hover:scale-[1.02]"
              style={{ border: '1px solid rgba(37,211,102,0.2)' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}>
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: 'rgba(232,232,240,0.4)' }}>WhatsApp</p>
                <p className="text-sm font-semibold text-white">Chat directly</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(232,232,240,0.35)' }}>Quick response guaranteed</p>
              </div>
            </a>

            {/* Location */}
            <div className="glass rounded-2xl p-4 sm:p-5 flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <FaMapMarkerAlt className="w-4 h-4 text-white/50" />
              </div>
              <div>
                <p className="text-xs font-medium mb-0.5" style={{ color: 'rgba(232,232,240,0.4)' }}>Location</p>
                <p className="text-sm font-semibold text-white">Karachi, Pakistan</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(232,232,240,0.35)' }}>Available globally · Remote</p>
              </div>
            </div>

            {/* Socials */}
            <div className="glass rounded-2xl p-4 sm:p-5">
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(232,232,240,0.25)' }}>Connect</p>
              <div className="flex gap-2">
                {[
                  { href: 'https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/', Icon: FaLinkedin, color: '#0077B5', label: 'LinkedIn' },
                  { href: 'https://github.com/khanzadigithubid/',                       Icon: FaGithub,   color: '#E8E8F0', label: 'GitHub'   },
                  { href: 'https://x.com/Khanzadi0099',                                Icon: FaTwitter,  color: '#1DA1F2', label: 'Twitter'  },
                ].map(({ href, Icon, color, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl glass glass-hover transition-all duration-200"
                    style={{ color }}>
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="glass rounded-2xl overflow-hidden flex-1" style={{ minHeight: 160 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.790343352196!2d67.0282!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f0a0a0a0a0a%3A0x0!2zMjTCsDUxJzM4LjUiTiA2N8KwMDEnNDEuNSJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                width="100%" height="160" style={{ border: 0, display: 'block', filter: 'grayscale(80%) invert(90%)' }}
                loading="lazy" title="Karachi, Pakistan"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
