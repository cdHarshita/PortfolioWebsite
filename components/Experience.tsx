'use client';

/**
 * Experience.tsx
 * Component styles defined in globals.css with ex-* class prefixes
 */

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/Button';

const experiences = [
  { number:'01', title:'Policy-driven exception workflow for AI Skills', description:'Designed and built a workflow that allows controlled execution of non-compliant AI services under defined policy exceptions — built with UI Builder and ES6, ensuring organizational guardrails are never bypassed silently.', tags:['UI Builder','ES6','AI Governance'] },
  { number:'02', title:'AI Steward review pipeline with time-bound renewals', description:'Engineered a structured review pipeline requiring risk-based approvals and periodic revalidation of AI exceptions — preventing policy drift through auditability and enforced renewal windows.', tags:['Workflow Design','Risk Management','Auditability'] },
  { number:'03', title:'n8n automation — discovering & registering hyperscaler AI agents', description:'Built n8n-based automation workflows to discover and register hyperscaler AI agents and systems directly within ServiceNow\'s Discovery framework — reducing manual onboarding overhead.', tags:['n8n','ServiceNow Discovery','Automation'] },
  { number:'04', title:'Extended discovery to provider-agnostic AI workflows', description:'Expanded discovery support beyond provider-specific agents to provider-agnostic AI workflows — significantly improving scalability and onboarding flexibility across diverse AI systems.', tags:['System Design','Scalability','AI Ops'] },
  { number:'05', title:'Modular UI components for HiveMap', description:'Developed reusable, modular UI components for HiveMap using the Seismic design framework — maintaining consistency across the platform while accelerating future feature development.', tags:['Seismic','Component Design','UI Development'] },
  { number:'06', title:'AI Control Tower — centralized AI governance', description:'Contributed to ServiceNow\'s AI Control Tower — a centralized governance layer that brings visibility, control, and policy enforcement across all AI systems within an organization.', tags:['AI Governance','Control Tower','Enterprise AI'] },
];

const challenges = [
  { title:'Where open-source flexibility meets enterprise scale — building bridges, not workarounds.', subtitle:'Bridge building' },
  { title:'Unlocking new skills', subtitle:'Leveling up daily' }
];

const motivations = [
  { title:'Meme 1', description:'Infinite code, one final build, one disciplined architect. (infinity : 1 : 1)' },
  { title:'Meme 2', description:'Infinite humility to learn, one standard of respect, one voice that says: "My bad." (infinity : 1 : 1)' },
];

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeIn({ children, className = '', delay = 0, slide = false }: { children: React.ReactNode; className?: string; delay?: number; slide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.transitionDelay = `${delay}s`;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} className={`${slide ? 'ex-slide' : 'ex-fade'} ${className}`}>{children}</div>;
}

export const Experience: React.FC = () =>{
  const [activeDot, setActiveDot] = useState(0);

  return (
    <>
      <section id="experience" className="relative px-6 py-8 max-w-7xl mx-auto overflow-hidden"
        style={{ background:'var(--bg-base)', fontFamily:'var(--font-body)', color:'var(--text-primary)' }}>

        <div className="ex-blob" style={{ width:320,height:320,top:-80,right:-80 }} />
        <div className="ex-blob" style={{ width:200,height:200,bottom:120,left:-60 }} />
        <div className="ex-dots-bg" />

        {/* Header */}
        <FadeIn className="text-center mb-2">
          <h1 style={{ fontFamily:'var(--font-heading)',fontSize:'clamp(32px,6vw,52px)',letterSpacing:'-0.5px',color:'#50378a',margin:'0 0 6px' }}>
            ServiceNow - Associate Software Engineering Intern
          </h1>
          <p style={{ color:'#50378a',fontSize:15 }}>
            On-site - Hyderabad, India - August 2025 - June 2026
          </p>
        </FadeIn>

        {/* Label */}
        <FadeIn delay={0.05}>
          <div className="flex justify-center mb-6">
            <span style={{ fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:2,color:'var(--text-muted)',background:'var(--bg-muted)',border:'1px solid var(--border)',borderRadius:999,padding:'5px 16px' }}>
              Experience
            </span>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto mb-10">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.number} delay={i * 0.08} slide className="flex gap-5 mb-6">
              <div className="flex flex-col items-center" style={{ width:52 }}>
                <div className="ex-num">{exp.number}</div>
                {i < experiences.length - 1 && <div className="ex-connector" style={{ height:32, marginTop:4 }} />}
              </div>
              <div className="ex-card flex-1">
                <h3 style={{ fontSize:15,fontWeight:600,marginBottom:6 }}>{exp.title}</h3>
                <p style={{ fontSize:13,color:'var(--text-secondary)',marginBottom:12,lineHeight:1.6 }}>{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(t => <span key={t} className="ex-chip">{t}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Challenges Grid */}
        <FadeIn className="mb-20">
          <div className="grid grid-cols-2 gap-5 ">
            {challenges.map((c, i) => (
              <div key={c.title} className="ex-card text-center flex flex-col">
                <div className="relative mb-4 rounded-xl overflow-hidden" style={{ aspectRatio:'3/2' }}>
                  <Image
                    src={i === 1 ? '/images/ServiceNowSkills.png' : '/images/BridgeBuilding.png'}
                    alt={c.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 style={{ fontSize:14,fontWeight:600,marginBottom:4 }}>{c.title}</h3>
                <p style={{ fontFamily:'"Georgia", serif',fontStyle:'italic',fontSize:12,color:'var(--text-muted)',margin:0 }}>{c.subtitle}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* What Keeps Me Going */}
        <FadeIn>
          <div className="ex-card mb-20" style={{ background:'var(--bg-muted)',padding:48 }}>
            <h2 className="text-center mb-8"
              style={{ fontFamily:'var(--font-heading)',fontSize:36,letterSpacing:'-0.5px',color:'#50378a' }}>
              what keeps me going
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {motivations.map((m, i) => (
                <div key={m.title}>
                  <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio:'3/2' }}>
                    <Image
                      src={i === 0 ? '/images/Meme1.png' : '/images/Meme2.png'}
                      alt={m.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p style={{ fontSize:12,color:'var(--text-secondary)',marginTop:8,textAlign:'center',fontStyle:'italic' }}>{m.description}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button variant="secondary" size="md" onClick={() => {
                const url = '/docs/LatestHarshitaResume.pdf';
                const a = document.createElement('a');
                a.href = url;
                a.download = 'LatestHarshitaResume.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
              }}>
                View Detailed Resume (PDF)
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Dot nav */}
        <div className="flex justify-center gap-3">
          {[0,1,2].map(i => (
            <button key={i} className={`ex-dot-nav${activeDot === i ? ' active' : ''}`} onClick={() => setActiveDot(i)} />
          ))}
        </div>
      </section>
    </>
  );
}