'use client';

import Image from 'next/image';
import React from 'react';
import { useEffect, useRef } from 'react';

function FadeIn({ children, className = '', delay = 0, style }: { children: React.ReactNode; className?: string; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.transitionDelay = `${delay}s`;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} className={`ab-fade ${className}`} style={style}>{children}</div>;
}

export const About: React.FC = () => {
  return (
    <>
      <section
        id="about"
        className="relative px-6 py-8 max-w-6xl mx-auto overflow-hidden"
        style={{ background: 'var(--bg-base)', fontFamily: 'var(--font-body)', color: 'var(--text-primary)' }}
      >
        <div className="ab-blob" style={{ width: 280, height: 280, top: -60, left: -60 }} />
        <div className="ab-blob" style={{ width: 200, height: 200, bottom: 60, right: -40 }} />
        <div className="ab-dots" />

        {/* Top 2-col — equal height, both fill */}
        <div className="ab-top-row">

          {/* LEFT */}
          <FadeIn delay={0} className="flex" style={{ minHeight: 360 }}>
            <div className="ab-card ab-left w-full" style={{ position: 'relative', minHeight: 360 }}>
              <div className="ab-heart">♡</div>

              {/* Top: heading + bio */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <span style={{ color: 'var(--accent-primary)', fontSize: 14 }}>✦</span>
                  <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 36, letterSpacing: '-0.5px', color: '#50378a', margin: 0 }}>
                    About Me
                  </h1>
                  <span style={{ color: 'var(--accent-primary)', fontSize: 14 }}>+</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.9, margin: 0 }}>
                  Hey - welcome to my little corner of the internet. I'm a software engineer who codes like the rest of the world doesn't exist - and honestly, that's both the curse and the superpower.
                  Engineering keeps me sharp. Every day brings a new problem to crack, a new concept to explore, a new system to break and rebuild better. It's less of a job and more of a daily brain workout - one I'm genuinely addicted to.
                  Technology genuinely excites me. When I first came across MCP (Model Context Protocol), it straight-up blew my mind - the kind of thing that makes you stop and rethink what's possible. That feeling is what keeps me going.
                  Great minds stay curious. I'm just doing my part.
                </p>
              </div>

              {/* Bottom: badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                <span className="ab-chip ab-chip-pink">◎ CGPA: 9.54</span>
                <span className="ab-chip ab-chip-mono">&lt;/&gt; Software Engineer </span>
                <span className="ab-chip ab-chip-lav">✦ Full-Stack Dev</span>
              </div>
            </div>
          </FadeIn>

          {/* RIGHT — image fills full height, status bar at bottom */}
          <FadeIn delay={0.1} className="flex">
            <div className="ab-right w-full">
              <Image
                src="/images/YourImage.jpg"
                alt="Harshita"
                fill
                className="object-cover"
                priority
              />
              {/* Status overlay */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'rgba(255,255,255,0.88)',
                backdropFilter: 'blur(10px)',
                borderTop: '1px solid var(--border)',
                padding: '14px 20px',
              }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: 'var(--text-primary)', margin: '0 0 3px' }}>
                  Status: Coding...
                </p>
                <p style={{ fontFamily: '"Georgia", serif', fontStyle: 'italic', fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>
                  "Building worlds, one bracket at a time."
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Divider */}
        <FadeIn delay={0.15} className="flex justify-center gap-3 mb-4">
          {['🌸', '🌸', '🌸'].map((s, i) => <span key={i} style={{ fontSize: 13, opacity: .6 }}>{s}</span>)}
        </FadeIn>

        {/* Bottom 3-col */}
        <div className="grid grid-cols-3 gap-5">

          <FadeIn delay={0.2}>
            <div className="ab-card h-full">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 16 }}>🖥</span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, color: 'var(--text-primary)', margin: 0 }}>Tech Philosophy</h3>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.75, margin: 0 }}>
                Ship fast. Think deep. Build things that matter - not just things that work. Driven by curiosity, grounded in craft - I believe the best code is invisible to the user and obvious to the next developer.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="ab-card h-full flex flex-col items-center justify-center text-center gap-3">
              <span style={{ fontSize: 36 }}>☕</span>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 2, color: 'var(--text-muted)', marginBottom: 4 }}>FUELLED BY</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 26, color: 'var(--text-primary)', margin: 0, lineHeight: 1.2 }}>
                  Loaded Caffeine
                </p>
                <div style={{ marginTop: 8 }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 2, color: 'var(--text-muted)', margin: 0 }}>HOBBY</p>
                  <p style={{ fontFamily: 'var(--font-heading)', fontSize: 16, color: 'var(--text-primary)', margin: 0 }}>Anime Watching</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="ab-into h-full flex flex-col justify-between">
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 2, opacity: 0.8, marginBottom: 12 }}>CURRENTLY INTO</p>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 28, lineHeight: 1.15, margin: 0, fontWeight: 600 }}>
                Reading &<br />Writing
              </p>
              <div style={{ alignSelf: 'flex-end', marginTop: 16, width: 32, height: 32, borderRadius: 999, background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                ↗
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}