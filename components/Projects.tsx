'use client';

/**
 * Projects.tsx
 * Layout: asymmetric — featured project left (image + content stacked),
 * other 3 projects in a right column grid (1 top-right + 2 bottom-right)
 * Clicking any right card expands it to fill the full right column.
 * Component styles defined in globals.css with pj-* class prefixes
 */

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Github } from 'lucide-react';

function FadeIn({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.transitionDelay = `${delay}s`;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} className={`pj-fade ${className}`}>{children}</div>;
}

const projects = [
  {
    title: 'JalJira - Agile Project Management System (Feb 2026 - Present)',
    description: 'JalJira is a production-grade agile platform built for real engineering teams. At its core is a secure auth layer using OAuth2/OIDC with role-based access control (Admin / Manager / Member) — every action is permission-gated by design. Task hierarchies are managed via materialized paths, making recursive queries fast even at scale. The most ambitious piece: an embedded Junior Dev Agent — an AI agent that autonomously resolves minor code issues using MCP for tool execution and RAG via pgvector for codebase-aware context.',
    tags: ['Next.js', 'Tailwind CSS', 'Spring Boot', 'Spring AI', 'MCP', 'LLMs', 'PostgreSQL', 'Supabase', 'pgvector'],
    featured: true,
    image: '/images/JalJira.png',
    github: 'https://github.com/cdHarshita/jaljira',
  },
  {
    title: 'Ampskill - Online Assessment Platform (Aug 2024 - Jan 2025)',
    description: 'Ampskill reimagines how assessments are created and evaluated. The platform uses the Gemini API to auto-generate contextual questions, reducing manual effort for educators while maintaining quality. Built with a backend-first architecture, it handles concurrent assessments reliably with analytics surfaced to track performance trends over time.',
    tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    featured: false,
    image: '/images/Ampskill.png',
    github: 'https://github.com/cdHarshita/ampskill',
  },
  {
    title: 'SignSpeak - Video Call with Sign Language Detection (Apr 2024 - May 2024)',
    description: 'SignSpeak is an accessibility-first video communication tool. It integrates real-time sign language detection directly into a live video call — no post-processing, no delay. The ML model built with Scikit-learn achieved 90% detection accuracy during live sessions. The stack combines a Flask backend, WebRTC for peer-to-peer video, and a Python inference pipeline — all running in real time.',
    tags: ['Python', 'Scikit-learn', 'WebRTC', 'Flask'],
    featured: false,
    image: '/images/VideoCallSignLangDetect.png',
    github: 'https://github.com/cdHarshita/signspeak',
  },
  {
    title: 'ToothRush - Alarm App That Won\'t Let You Cheat (Apr 2024 - May 2024)',
    description: 'ToothRush solves the oldest problem in mornings — hitting snooze. The alarm won\'t stop until you take a photo with a toothbrush in your mouth, verified through the front camera. It\'s a small app with a sharp idea: enforce a healthy habit by making the exit condition the habit itself. Built in React Native for cross-platform mobile.',
    tags: ['React Native'],
    featured: false,
    image: '/images/ToothBrushAlarm.png',
    github: 'https://github.com/cdHarshita/toothrush',
  },
];

const [featured, ...rest] = projects;

export const Projects: React.FC = () => {
  // null = default grid; 0|1|2 = index in `rest` that is expanded
  const [expanded, setExpanded] = useState<number | null>(null);

  const expandedProject = expanded !== null ? rest[expanded] : null;

  return (
    <>
      <section
        id="projects"
        className="relative px-6 py-8 max-w-6xl mx-auto overflow-hidden"
        style={{ background: 'var(--bg-base)', fontFamily: 'var(--font-body)', color: 'var(--text-primary)' }}
      >
        <div className="pj-blob" style={{ width: 'clamp(12rem, 24vw, 22rem)', aspectRatio: '1 / 1', top: '-6vw', right: '-5vw' }} />
        <div className="pj-blob" style={{ width: 'clamp(8rem, 16vw, 14rem)', aspectRatio: '1 / 1', bottom: '8vw', left: '-4vw' }} />
        <div className="pj-dots" />

        {/* Header */}
        <FadeIn className="text-center mb-8">
          <span style={{ color: 'var(--accent-primary)', fontSize: 14 }}>✦ ✦</span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px,5vw,42px)', letterSpacing: '-0.5px', margin: '6px 0 12px', color: '#50378a' }}>
            Projects
          </h1>
          <p style={{ color: '#50378a', fontSize: 15, maxWidth: 460, margin: '0 auto 8px', lineHeight: 1.65 }}>
            Real systems, production thinking, and engineering that scales.
          </p>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent-primary)' }}>⚙_ᵂRK</span>
        </FadeIn>

        {/* Asymmetric Grid */}
        <div className="grid gap-3 mb-8 w-fit" style={{ gridTemplateColumns: '1fr 1fr' }}>

          {/* LEFT — Featured card */}
          <FadeIn delay={0.05}>
            <div className="pj-card flex flex-col h-full max-w-md">
              <div className="pj-img-box mb-5" style={{ aspectRatio: '4 / 3', minHeight: 'clamp(12rem, 28vw, 24rem)' }}>
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-contain"
                  style={{ padding: 12 }}
                />
              </div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, letterSpacing: '-0.5px', marginBottom: 8, color: '#5B4FCF', display: 'flex', alignItems: 'center', gap: 10 }}>
                {featured.title}
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-heading-btn)';
                    e.currentTarget.style.color = 'var(--color-heading-btn)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  <Github size={18} />
                </a>
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 14, flex: 1 }}>
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {featured.tags.map(t => <span key={t} className="pj-chip">{t}</span>)}
              </div>
              <button className="pj-btn-primary w-fit">
                View Project <span>→</span>
              </button>
            </div>
          </FadeIn>

          {/* RIGHT — expanded single card OR default 3-card grid */}
          <div className="flex flex-col gap-3">
            {expandedProject ? (
              /* ── EXPANDED STATE ── */
              <div
                className="pj-card flex flex-col h-full"
                style={{
                  transition: 'all 0.3s ease',
                  animation: 'pj-expand 0.25s ease',
                }}
              >
                {/* Close button */}
                <button
                  onClick={() => setExpanded(null)}
                  style={{
                    alignSelf: 'flex-end',
                    background: 'none',
                    border: '1px solid var(--border)',
                    borderRadius: '50%',
                    width: '1.9rem',
                    height: '1.9rem',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    fontSize: '0.875rem',
                    lineHeight: 1,
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  aria-label="Close"
                >
                  ✕
                </button>

                {/* Image — same height as featured */}
                <div className="pj-img-box mb-5" style={{ aspectRatio: '16 / 10', minHeight: 'clamp(10rem, 24vw, 18rem)', position: 'relative' }}>
                  <Image
                    src={expandedProject.image}
                    alt={expandedProject.title}
                    fill
                    className="object-contain"
                    style={{ padding: 12 }}
                  />
                </div>

                {/* Content — mirrors featured card */}
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 28, letterSpacing: '-0.5px', marginBottom: 8, color: '#50378a', display: 'flex', alignItems: 'center', gap: 10 }}>
                  {expandedProject.title}
                  <a
                    href={expandedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-heading-btn)';
                      e.currentTarget.style.color = 'var(--color-heading-btn)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                  >
                    <Github size={18} />
                  </a>
                </h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 14, flex: 1 }}>
                  {expandedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {expandedProject.tags.map(t => <span key={t} className="pj-chip">{t}</span>)}
                </div>
                <button className="pj-btn-primary w-fit">
                  View Project <span>→</span>
                </button>
              </div>
            ) : (
              /* ── DEFAULT 3-CARD GRID ── */
              <>
                {/* Top card — horizontal */}
                <FadeIn delay={0.1}>
                  <div
                    className="pj-card flex flex-col gap-1 items-center"
                    onClick={() => setExpanded(0)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="pj-img-box flex-shrink-0" style={{ width: 'clamp(4.75rem, 10vw, 7.25rem)', aspectRatio: '1 / 1', position: 'relative' }}>
                      <Image src={rest[0].image} alt={rest[0].title} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, color: '#50378a', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                        {rest[0].title}
                        <a
                          href={rest[0].github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: '1px solid var(--border)',
                            color: 'var(--text-secondary)',
                            transition: 'all 0.2s ease',
                            cursor: 'pointer',
                            flexShrink: 0,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--color-heading-btn)';
                            e.currentTarget.style.color = 'var(--color-heading-btn)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)';
                            e.currentTarget.style.color = 'var(--text-secondary)';
                          }}
                        >
                          <Github size={14} />
                        </a>
                      </h3>
                      <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}>{rest[0].description}</p>
                      <div className="flex flex-wrap gap-2">
                        {rest[0].tags.map(t => <span key={t} className="pj-chip">{t}</span>)}
                      </div>
                    </div>
                  </div>
                </FadeIn>

                {/* Bottom 2 cards */}
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {rest.slice(1).map((p, i) => (
                    <FadeIn key={p.title} delay={0.15 + i * 0.08}>
                      <div
                        className="pj-card flex flex-col h-full"
                        onClick={() => setExpanded(i + 1)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="pj-img-box mb-4" style={{ aspectRatio: '1/1', position: 'relative' }}>
                          <Image src={p.image} alt={p.title} fill className="object-cover" />
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: '#50378a', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                          {p.title}
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              border: '1px solid var(--border)',
                              color: 'var(--text-secondary)',
                              transition: 'all 0.2s ease',
                              cursor: 'pointer',
                              flexShrink: 0,
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'var(--color-heading-btn)';
                              e.currentTarget.style.color = 'var(--color-heading-btn)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--border)';
                              e.currentTarget.style.color = 'var(--text-secondary)';
                            }}
                          >
                            <Github size={14} />
                          </a>
                        </h3>
                        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10, flex: 1 }}>{p.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map(t => <span key={t} className="pj-chip">{t}</span>)}
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Divider */}
        <FadeIn delay={0.25} className="flex items-center justify-center gap-3 mb-10">
          <div style={{ height: '1px', width: 'clamp(3rem, 9vw, 6.5rem)', background: 'var(--border)' }} />
          <span style={{ color: 'var(--accent-primary)', letterSpacing: 6, fontSize: 12 }}>✦ ✦ ✦</span>
          <div style={{ height: '1px', width: 'clamp(3rem, 9vw, 6.5rem)', background: 'var(--border)' }} />
        </FadeIn>
        {/* Expand animation */}
        <style>{`
          @keyframes pj-expand {
            from { opacity: 0; transform: scale(0.97); }
            to   { opacity: 1; transform: scale(1); }
          }
        `}</style>
      </section>
    </>
  );
}