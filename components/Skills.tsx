/**
 * Skills.tsx — Portfolio Skills section
 * Theme: rose-pink / lavender design system
 *
 * Add to globals.css:
 * @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;700&display=swap');
 *
 * Add to tailwind.config.js fontFamily:
 *   heading: ['Caveat', 'cursive'],
 *   body: ['DM Sans', 'sans-serif'],
 *   mono: ['JetBrains Mono', 'monospace'],
 */
'use client';

import React from 'react';
import Image from 'next/image';

const languages = [
  { icon: "JV", label: "Java" },
  { icon: "PY", label: "Python" },
  { icon: "JS", label: "JavaScript" },
  { icon: "TS", label: "TypeScript" },
];

const frameworks = [
  "Next.js",
  "React",
  "React Native",
  "Spring Boot",
  "Spring AI",
  "Node.js",
  "Express",
  "Flask",
  "Tailwind CSS",
  "Scikit-learn",
  "TensorFlow",
  "WebRTC",
];
const tools = [
  "PostgreSQL",
  "MongoDB",
  "MongoDB Atlas",
  "Supabase",
  "pgvector",
  "Redis",
  "n8n",
  "MCP",
  "Gemini API",
  "LLMs",
  "RAG",
  "Git",
  "ServiceNow UI Builder",
  "Seismic",
];
const csCore = [
  { title:"ALGORITHMS", desc:"Complex problem solving and data structure optimization." },
  { title:"DATABASE",   desc:"SQL/NoSQL architecture and performance tuning." },
  { title:"SYSTEMS",    desc:"Distributed systems and cloud-native infrastructure." },
  { title:"SECURITY",   desc:"Best practices in encryption and web vulnerability protection." },
];

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontFamily:"var(--font-heading)",fontSize:24,letterSpacing:"-0.5px",marginBottom:16,color:"var(--color-heading-btn)" }}>
    <span style={{ color:"var(--color-heading-btn)" }}>✦ </span>{children}
  </h2>
);

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
        className="relative px-6 py-8 max-w-4xl mx-auto overflow-hidden"
        style={{ background:"var(--bg-base)",fontFamily:"var(--font-body)",color:"var(--text-primary)" }}
      >
        <div className="sk-blob" style={{ width:320,height:320,top:-80,right:-80 }} />
        <div className="sk-blob" style={{ width:200,height:200,bottom:60,left:-60 }} />
        <div className="sk-dots" />

        {/* Header */}
        <div className="text-center mb-6 sk-in" style={{ animationDelay:"0s" }}>
          <span style={{ color:"var(--color-heading-btn)",fontSize:14 }}>✦</span>
          <h1 style={{ fontFamily:"var(--font-heading)",fontSize:32,letterSpacing:"-0.5px",margin:"4px 0 12px",color:"var(--color-heading-btn)" }}>
            Skills
            <span style={{ fontFamily:"var(--font-mono)",fontSize:12,color:"var(--color-heading-btn)",marginLeft:8,verticalAlign:"super" }}>⚙_ᵂRK</span>
          </h1>
          <p className="mx-auto" style={{ color:"#50378a",fontSize:15,maxWidth:440,lineHeight:1.6 }}>
            Languages, frameworks, and tools I use to build systems that last.
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div style={{ height:1,width:80,background:"var(--border)" }} />
            <span style={{ color:"var(--color-heading-btn)",letterSpacing:8,fontSize:12 }}>✦ ✦ ✦</span>
            <div style={{ height:1,width:80,background:"var(--border)" }} />
          </div>
        </div>

        {/* Languages + Frameworks */}
        <div className="grid grid-cols-2 gap-4 mb-2 sk-in" style={{ animationDelay:"0.1s" }}>
          <div className="sk-card">
            <H>Languages</H>
            <div className="grid grid-cols-3 gap-4 text-center">
              {languages.map((l) => (
                <div key={l.label} className="flex flex-col items-center gap-1">
                  <div className="sk-lang-icon">{l.icon}</div>
                  <span style={{ fontSize:13,color:"var(--text-secondary)" }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sk-card">
            <H>Frameworks</H>
            <div className="flex flex-wrap gap-2">
              {frameworks.map((f) => <span key={f} className="sk-chip">{f}</span>)}
            </div>
          </div>
        </div>

        {/* Tools + CS Core */}
        <div className="sk-card mb-2 sk-in" style={{ animationDelay:"0.2s" }}>
          <div className="flex gap-6">
            <div style={{ minWidth:148 }}>
              <H>Tools</H>
              <ul className="flex flex-col gap-2 p-0 m-0" style={{ listStyle:"none" }}>
                {tools.map((t) => (
                  <li key={t} className="flex items-center gap-2" style={{ fontSize:13,color:"var(--text-secondary)" }}>
                    <span style={{ color:"var(--color-heading-btn)" }}>◎</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ width:1,background:"var(--border)",margin:"0 4px",flexShrink:0 }} />
            <div className="flex-1">
              <H>CS Core</H>
              <div className="grid grid-cols-4 gap-3">
                {csCore.map((c) => (
                  <div key={c.title} className="sk-cscard">
                    <span style={{ fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:1,color:"var(--text-muted)",display:"block",marginBottom:6 }}>{c.title}</span>
                    <p style={{ fontSize:13,color:"var(--text-secondary)",lineHeight:1.5,margin:0 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="flex gap-10 items-center mt-8 sk-in" style={{ animationDelay:"0.3s" }}>
          <div className="flex-1">
            <h2 style={{ fontFamily:"var(--font-heading)",fontSize:28,letterSpacing:"-0.5px",marginBottom:12,color:"var(--color-heading-btn)" }}>
              <span style={{ color:"var(--color-heading-btn)" }}>✎ </span>The Philosophy
            </h2>
            <p style={{ fontSize:15,color:"var(--text-secondary)",lineHeight:1.7,marginBottom:24 }}>
              I believe that technical proficiency is only half the battle. The other half is the{" "}
              <strong style={{ color:"var(--text-primary)" }}>thoughtful application</strong> of these tools to solve real-world problems. My stack is chosen for its scalability, maintainability, and the joy it brings to the development process.
            </p>
          </div>
          <div className="flex-1 max-w-xs">
            <div className="flex items-center justify-center" style={{ background:"var(--bg-muted)",border:"1px solid var(--border)",borderRadius:20,height:220 }}>
              <div style={{ position:'relative',width:'100%',height:'100%',borderRadius:20,overflow:'hidden' }}>
                <Image
                  src="/images/Philosophy.png"
                  alt="Philosophy illustration"
                  fill
                  sizes="(max-width: 480px) 100%, 300px"
                  style={{ objectFit:'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }