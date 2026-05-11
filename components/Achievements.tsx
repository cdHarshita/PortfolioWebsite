/**
 * Achievements.tsx
 * Component styles defined in globals.css with ac-* class prefixes
 */
'use client';

const hackathons = [
  {
    badge: "TOP 15 FINALIST",
    event: "Tech Abhivyakti Hackathon",
    title: "Library Management System",
    desc: "Among 600+ teams · First year of college",
    tags: ["Python", "MySQL"],
    linkedinUrl: "https://www.linkedin.com/posts/harshita-6a4853265_learnings-innovation-brain-activity-7044197411090513920-3UCh",
  },
  {
    badge: "2ND RUNNER UP",
    event: "Avnya Capstone Display Hackathon",
    title: "Video Call with Sign Language Detection",
    desc: null,
    tags: ["Python", "ML", "WebRTC", "Flask"],
    linkedinUrl: "https://www.linkedin.com/posts/harshita-6a4853265_hackathon-innovation-technology-activity-7200387906572570624-74dd",
  },
  {
    badge: "FINALIST",
    event: "Smart India Hackathon",
    title: "College Finalists",
    desc: null,
    tags: [],
    linkedinUrl: "https://www.linkedin.com/posts/preksha-mahajan-090359214_sih-smartindiahackathon-innovation-ugcPost-7245763456212090880-6l0r",
  },
  {
    badge: "TOP 8 FINALIST",
    event: "Shop Clues Hackathon",
    title: "Among Top 8 Finalist Teams",
    desc: null,
    tags: [],
    linkedinUrl: "https://www.linkedin.com/posts/harshita-6a4853265_smartcataloguinghackathon-innovation-teamwork-activity-7180204633728905216-3vxk",
  },
];

const softSkills = ["Better self-control", "Discipline", "Ownership mindset"];

const GradCapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{color:"var(--accent-primary)"}}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5"/>
  </svg>
);

export const Achievements: React.FC = () => {
  return (
    <>
      <section className="relative px-6 py-8 max-w-3xl mx-auto overflow-hidden"
        style={{background:"var(--bg-base)",fontFamily:"var(--font-body)",color:"var(--text-primary)"}}>

        <div className="ac-blob" style={{width:280,height:280,top:-60,right:-60}} />
        <div className="ac-blob" style={{width:160,height:160,bottom:100,left:-40}} />
        <div className="ac-dots" />

        {/* Header */}
        <div className="text-center mb-6 ac-in" style={{animationDelay:"0s"}}>
          <h1 style={{fontFamily:"var(--font-heading)",fontSize:"clamp(28px,5vw,42px)",color:"#50378a",letterSpacing:"-0.5px",margin:"0 0 6px"}}>
            things I'm proud of
          </h1>
          <p style={{fontFamily:'"Georgia", serif',fontStyle:"italic",fontSize:13,color:"#50378a",margin:0}}>
            earned, not given.
          </p>
        </div>

        {/* Hackathon Cards */}
        <div className="flex flex-col gap-4 mb-4">
          {hackathons.map((h, i) => (
            <div 
              key={h.title} 
              className="ac-card ac-in" 
              style={{animationDelay:`${0.1 + i * 0.1}s`,cursor:h.linkedinUrl?'pointer':'default',transition:'transform 0.2s, box-shadow 0.2s'}}
              onClick={() => h.linkedinUrl && window.open(h.linkedinUrl, '_blank')}
              onMouseEnter={(e) => h.linkedinUrl && (e.currentTarget.style.transform = 'translateY(-2px)', e.currentTarget.style.boxShadow = '0 8px 16px rgba(80, 55, 138, 0.15)')}
              onMouseLeave={(e) => h.linkedinUrl && (e.currentTarget.style.transform = 'translateY(0)', e.currentTarget.style.boxShadow = '')}
            >
              <span className="ac-badge">{h.badge}</span>
              <div style={{fontSize:12,color:"var(--text-muted)",marginBottom:4,fontFamily:"var(--font-mono)"}}>{h.event}</div>
              <h2 style={{fontSize:20,fontWeight:600,color:"var(--text-primary)",marginBottom:6}}>
                {h.title}
              </h2>
              {h.desc && <p style={{fontSize:13,color:"var(--text-muted)",margin:"0 0 12px"}}>{h.desc}</p>}
              {h.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {h.tags.map(t => <span key={t} className="ac-chip">{t}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Best DSA Peer Tutor */}
        <div 
          className="ac-card ac-in flex items-center justify-between gap-4 mb-6"
          style={{background:"var(--bg-muted)",animationDelay:"0.3s",cursor:'pointer',transition:'transform 0.2s, box-shadow 0.2s'}}
          onClick={() => window.open('https://www.linkedin.com/posts/harshita-6a4853265_learningjourney-dynamicprogramming-peertutor-activity-7279188133525536770-Jl7Q', '_blank')}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)', e.currentTarget.style.boxShadow = '0 8px 16px rgba(80, 55, 138, 0.15)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)', e.currentTarget.style.boxShadow = '')}
        >
          <div>
            <h2 style={{fontSize:20,fontWeight:600,color:"var(--text-primary)",marginBottom:6}}>
              Best DSA Peer Tutor
            </h2>
            <p style={{fontSize:13,color:"var(--text-secondary)",margin:0,maxWidth:360,lineHeight:1.6}}>
              Mentored students in Data Structures &amp; Algorithms and was recognised as the best peer tutor.
            </p>
          </div>
          <div className="ac-icon-wrap"><GradCapIcon /></div>
        </div>

        {/* Beyond the Screen */}
        <div className="text-center ac-in" style={{animationDelay:"0.35s"}}>
          <div style={{fontFamily:"var(--font-mono)",fontSize:11,letterSpacing:2,color:"#50378a",marginBottom:16}}>
            BEYOND THE SCREEN
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {softSkills.map(s => (
              <div key={s} className="ac-soft">
                <span style={{color:"var(--accent-primary)",fontSize:12}}>◎</span> {s}
              </div>
            ))}
          </div>
          <p style={{fontFamily:'"Georgia", serif',fontStyle:"italic",fontSize:13,color:"#50378a"}}>
            because the person behind the code matters too.
          </p>
        </div>
      </section>
    </>
  );
}