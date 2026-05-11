/**
 * Contact.tsx
 * Component styles defined in globals.css with ct-* class prefixes
 */
'use client';

const handleScrollToContact = () => {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
};

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--accent-primary)"}}>
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--accent-primary)"}}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--accent-primary)"}}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

export const Contact: React.FC = () => {
  return (
    <>
      <section id="contact" className="relative px-6 py-8 max-w-3xl mx-auto overflow-hidden"
        style={{background:"var(--bg-base)",fontFamily:"var(--font-body)",color:"var(--text-primary)"}}>

        <div className="ct-blob" style={{width:300,height:300,top:-60,right:-60}} />
        <div className="ct-blob" style={{width:180,height:180,bottom:80,left:-40}} />
        <div className="ct-dots" />

        {/* Header */}
        <div className="text-center mb-6 ct-in" style={{animationDelay:"0s"}}>
          <span style={{color:"var(--accent-primary)",fontSize:14}}>✦ ✦</span>
          <h1 style={{fontFamily:"var(--font-heading)",fontSize:"clamp(30px,6vw,46px)",color:"#50378a",letterSpacing:"-0.5px",margin:"6px 0 12px"}}>
            Let's Create Magic Together
          </h1>
          <p style={{color:"var(--text-secondary)",fontSize:15,lineHeight:1.65,maxWidth:420,margin:"0 auto",textAlign:"justify"}}>
            Whether you have a question, a project idea, or just want to say hi,<br/>
            my inbox is always open. Let's connect and build something beautiful.
          </p>
          <div style={{fontFamily:"var(--font-mono)",fontSize:12,color:"var(--accent-primary)",marginTop:8}}>⚙_ᵂRK</div>
        </div>

        {/* CTA Card */}
        <div className="ct-card ct-in flex items-center justify-between mb-4"
          style={{animationDelay:"0.1s"}}>
          <div>
            <h2 style={{fontFamily:"var(--font-heading)",fontSize:26,color:"#50378a",marginBottom:4}}>
              Start a Conversation
            </h2>
            <p style={{color:"var(--text-muted)",fontSize:13,margin:0}}>I usually respond within 24 hours.</p>
          </div>
          <button className="ct-btn" onClick={handleScrollToContact}>Get in Touch</button>
        </div>

        {/* Email + Socials */}
        <div className="grid gap-4 mb-2 ct-in" style={{gridTemplateColumns:"1fr 1fr 1fr",animationDelay:"0.15s"}}>
          <div className="ct-card flex items-center gap-3">
            <div className="ct-icon"><MailIcon /></div>
            <div>
              <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:1,color:"var(--text-muted)",marginBottom:2}}>EMAIL</div>
              <a href="mailto:harshita19062004@gmail.com" style={{fontSize:13,fontWeight:600,color:'inherit',textDecoration:'none',cursor:'pointer'}} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>harshita19062004@gmail.com</a>
            </div>
          </div>
          <a href="https://www.linkedin.com/in/harshita-6a4853265/" target="_blank" rel="noopener noreferrer" className="ct-social" style={{textDecoration:'none',color:'inherit'}}>
            <div className="ct-icon"><LinkedInIcon /></div>
            <span style={{fontSize:13,color:"var(--text-secondary)"}}>LinkedIn</span>
          </a>
          <a href="https://github.com/cdHarshita" target="_blank" rel="noopener noreferrer" className="ct-social" style={{textDecoration:'none',color:'inherit'}}>
            <div className="ct-icon"><GitHubIcon /></div>
            <span style={{fontSize:13,color:"var(--text-secondary)"}}>GitHub</span>
          </a>
        </div>

        {/* Divider */}
        <div className="flex justify-center gap-4 my-6 ct-in" style={{animationDelay:"0.2s"}}>
          {["🌸","🌸","🌸"].map((s,i) => <span key={i} style={{fontSize:14,opacity:.65}}>{s}</span>)}
        </div>

        {/* Location + Fun Fact */}
        <div className="grid gap-4 ct-in" style={{gridTemplateColumns:"1fr 1fr",animationDelay:"0.25s"}}>
          {/* Location */}
          <div style={{
            borderRadius:20,overflow:"hidden",position:"relative",minHeight:160,
            background:"linear-gradient(135deg,#e8d5c4 0%,#c9a99a 50%,#b8a0a0 100%)",
            display:"flex",flexDirection:"column",justifyContent:"flex-end",padding:20,
          }}>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.4) 0%,transparent 60%)"}} />
            <div style={{position:"absolute",top:14,left:14,fontSize:26,opacity:.7}}>🌸</div>
            <div style={{position:"relative",zIndex:1}}>
              <div style={{fontFamily:"var(--font-heading)",fontSize:22,color:"#fff"}}>Current Location</div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.8)"}}>Bengaluru, India</div>
            </div>
          </div>

          {/* Fun Fact */}
          <div style={{background:"var(--bg-muted)",border:"1px solid var(--border)",borderRadius:20,padding:24,boxShadow:"var(--shadow-card)"}}>
            <h3 style={{fontFamily:"var(--font-heading)",fontSize:26,color:"#50378a",marginBottom:10}}>Fun Fact</h3>
            <p style={{fontSize:14,color:"var(--text-secondary)",lineHeight:1.65,margin:0}}>
              I forget to eat when I'm deep in a problem, laugh too loud at my own jokes, and genuinely believe every bad day is just a bug waiting to be fixed.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}