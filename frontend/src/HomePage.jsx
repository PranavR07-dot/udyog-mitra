import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LuArrowDown, LuArrowRight, LuArrowUpRight, LuBuilding2, LuHandshake, LuLandmark, LuUniversity } from 'react-icons/lu';
import './home.css';

const collaborationAreas = [
  'Government & MSME institutions',
  'Universities & colleges',
  'Banks & financial institutions',
  'Corporate & CSR organisations',
  'Industry associations',
  'Incubators & mentors',
];

const stepNotes = [
  'Think', 'Identify', 'Validate', 'Build', 'Launch', 'Grow',
];

const artPaths = {
  school: 'M54 89h39a10 10 0 0 1 10 10v20H64a10 10 0 0 1-10-10z M103 99a10 10 0 0 1 10-10h39v20a10 10 0 0 1-10 10h-39z',
  'startup-growth': 'M62 116h24V96H62z M91 116h24V80H91z M120 116h24V64h-24z M150 65l17-17 14 14',
  'msme-clinic': 'M72 87h36l12 12-12 12H72a12 12 0 0 1 0-24z M120 99h25l12-12 M120 99l12 12h17',
  'msme-mentorship': 'M74 78a13 13 0 1 0 0 26 13 13 0 0 0 0-26z M144 78a13 13 0 1 0 0 26 13 13 0 0 0 0-26z M88 91h42 M62 121c1-13 8-19 20-19 M136 102c12 0 19 6 20 19',
  'innovation-club': 'M106 58c-16 0-27 12-27 27 0 11 7 18 14 24 4 3 5 7 5 11h17c0-4 1-8 5-11 7-6 14-13 14-24 0-15-12-27-28-27z M98 128h17 M99 137h15 M106 44V31 M65 58 55 48 M148 58l10-10 M57 90H43 M169 90h-14',
};

function ActionLink({ to, children, primary = false }) {
  return <Link className={primary ? 'home-action home-action-primary' : 'home-action home-action-secondary'} to={to}>{children}<LuArrowRight size={17}/></Link>;
}

function AreaArtwork({ area, index }) {
  const colors = [
    ['#f3cf4b', '#e58a52'], ['#94bca1', '#2b7690'], ['#f0a26e', '#d35446'],
    ['#a8a0d4', '#e0a971'], ['#f4cf60', '#ee915d'],
  ][index];
  const Icon = area.icon;
  const gradientId = `area-gradient-${area.id}`;
  return <div className={`program-art program-art-${area.id}`} aria-hidden="true">
    <svg viewBox="0 0 240 150" role="presentation">
      <defs><linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1"><stop stopColor={colors[0]}/><stop offset="1" stopColor={colors[1]}/></linearGradient></defs>
      <rect x="0" y="0" width="240" height="150" rx="18" fill={`url(#${gradientId})`}/>
      <circle cx="193" cy="34" r="47" fill="#fff" opacity=".19"/>
      <circle cx="205" cy="20" r="5" fill="#fff" opacity=".75"/>
      <path d="M0 120c44-24 69 13 115-6s64-36 125-16v52H0z" fill="#fff" opacity=".22"/>
      <path d={artPaths[area.id]} fill="none" stroke="#102a4c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".85"/>
      <path d="M26 130h184" stroke="#102a4c" strokeWidth="1" opacity=".22"/>
      <circle cx="181" cy="114" r="4" fill="#102a4c" opacity=".45"/>
    </svg>
    <span className="program-art-icon"><Icon size={19}/></span>
  </div>;
}

function Journey({ stages }) {
  const journeyRef = useRef(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ['start 75%', 'end 55%'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <section className="home-journey" ref={journeyRef}>
    <div className="container">
      <div className="home-section-heading journey-heading">
        <div><span className="home-kicker">A clear path forward</span><h2>Every enterprise<br/><em>starts somewhere.</em></h2></div>
        <p>The Foundation’s six-stage enterprise journey creates a simple path from the first thought to sustainable growth.</p>
      </div>
      <div className="journey-flow">
        <motion.div className="journey-progress" style={{ scaleX: reduce ? 1 : scaleX }} />
        {stages.map((stage, i) => <motion.button key={stage} className={`journey-node ${active === i ? 'is-active' : ''}`} onClick={() => setActive(i)} aria-pressed={active === i} initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .65 }} transition={{ duration: .35, delay: i * .045 }}>
          <span className="journey-node-number">0{i + 1}</span><span className="journey-node-dot"/><span className="journey-node-label">{stage}</span>
        </motion.button>)}
      </div>
      <div className="journey-hint"><LuArrowDown size={15}/><span>{stepNotes[active]} · Six stages, one enterprise journey</span><span className="journey-hint-tag">Tap a stage to highlight</span></div>
    </div>
  </section>;
}

function DevelopmentModel({ model }) {
  const [active, setActive] = useState(0);
  const selected = model[active];
  return <section className="home-model-section"><div className="container home-model-grid">
    <div className="home-model-intro"><span className="home-kicker">How we work</span><h2>Seven steps.<br/><em>One connected model.</em></h2><p>Support adapts to the needs and stage of each entrepreneur—from discovering potential to enabling sustainable business growth.</p><Link className="home-inline-link" to="/initiatives">Explore the integrated model <LuArrowUpRight size={16}/></Link></div>
    <div className="model-interactive">
      <div className="model-steps" role="tablist" aria-label="Integrated development model steps">{model.map(([name], i) => <button key={name} role="tab" aria-selected={active === i} className={active === i ? 'model-step is-active' : 'model-step'} onClick={() => setActive(i)}><span>0{i + 1}</span><b>{name}</b><LuArrowUpRight size={15}/></button>)}</div>
      <motion.div key={selected[0]} className="model-reveal" initial={{ opacity: .55, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .22 }} role="tabpanel"><span className="model-reveal-no">STEP 0{active + 1}</span><h3>{selected[0]}</h3><p>{selected[1]}</p><div className="model-reveal-mark"><LuArrowRight size={23}/></div></motion.div>
    </div>
  </div></section>;
}

export default function HomePage({ areas, stages, model }) {
  const reduce = useReducedMotion();
  return <>
    <section className="hero-new">
      <div className="hero-new-background" aria-hidden="true"><div className="hero-new-glow"/><svg className="hero-contour" viewBox="0 0 700 620" preserveAspectRatio="xMidYMid slice"><motion.path d="M-40 450C90 360 150 400 225 320s125-200 245-156 145 60 250-18" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.5, ease: 'easeInOut' }}/><motion.path d="M-40 520C80 430 180 475 260 390s120-170 227-122 131 53 231-25" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : .12, ease: 'easeInOut' }}/><motion.path d="M-40 590C85 505 205 545 300 464s105-141 213-95 123 40 211-22" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 2, delay: reduce ? 0 : .22, ease: 'easeInOut' }}/></svg><div className="hero-sun"/><div className="hero-grid-lines"/></div>
      <div className="container hero-new-inner">
        <motion.div className="hero-new-copy" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .55 }}>
          <span className="hero-new-eyebrow"><i/> Nashik, Maharashtra <b>·</b> 2026–27</span>
          <h1>Build an enterprise.<br/><em>Grow an opportunity.</em></h1>
          <p className="hero-new-lede">Education, mentorship and practical business support for the people shaping India’s next generation of enterprises.</p>
          <p className="hero-initiative">Pradeep Peshkar’s Initiative</p>
          <div className="hero-new-actions"><ActionLink to="/book" primary>Book an appointment</ActionLink><ActionLink to="/initiatives">Explore our programmes</ActionLink></div>
          <div className="hero-signature"><span className="signature-icon"><LuBuilding2 size={17}/></span><span><b>From first idea to lasting growth</b><small>A connected path for entrepreneurs and MSMEs</small></span></div>
        </motion.div>
        <motion.div className="hero-new-art" initial={reduce ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : .7, delay: reduce ? 0 : .12 }} aria-label="Abstract illustration of an enterprise journey">
          <div className="art-sun-disc"/><svg className="enterprise-drawing" viewBox="0 0 560 480" role="img" aria-label="A rising path connects an idea to business growth"><defs><linearGradient id="path-gradient" x1="0" x2="1" y1="1" y2="0"><stop stopColor="#f0bd1b"/><stop offset="1" stopColor="#f08c50"/></linearGradient></defs><path className="art-path-halo" d="M73 354C136 347 153 267 221 284s69 73 137 21 65-145 138-160"/><motion.path className="art-path-line" d="M73 354C136 347 153 267 221 284s69 73 137 21 65-145 138-160" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : .3, ease: 'easeInOut' }}/><path className="art-ground" d="M25 405c75-44 135 7 197-12s114-53 189-26 93 27 139-4v117H25z"/><circle cx="73" cy="354" r="17" className="art-node"/><circle cx="221" cy="284" r="17" className="art-node"/><circle cx="358" cy="305" r="17" className="art-node"/><circle cx="496" cy="145" r="25" className="art-node-large"/><path d="M468 176l28-31 20 18 40-52" className="art-arrow"/><path d="M528 111h28v28" className="art-arrow"/></svg>
          <div className="art-label art-label-one"><span>01</span><b>Potential</b><small>Think · Identify</small></div><div className="art-label art-label-two"><span>02</span><b>Enterprise</b><small>Build · Launch</small></div><div className="art-label art-label-three"><span>03</span><b>Progress</b><small>Grow together</small></div><div className="art-caption"><span className="caption-emblem">UM</span><span>Way to Atmanirbhar…</span></div>
        </motion.div>
      </div>
      <a className="hero-new-scroll" href="#programmes"><LuArrowDown size={15}/> Discover the programmes</a>
    </section>

    <section className="collaboration-strip"><div className="container collaboration-inner"><div className="collaboration-label"><span>Working together</span><b>Collaboration across<br/>the enterprise ecosystem</b></div><div className="collaboration-confirmed"><LuUniversity size={20}/><span><small>Academic collaboration</small><b>YCMOU</b></span></div><div className="collaboration-areas"><span><LuLandmark size={15}/> Government & MSME institutions</span><span><LuUniversity size={15}/> Universities & colleges</span><span><LuBuilding2 size={15}/> Finance, CSR & industry</span><span><LuHandshake size={15}/> Incubators & mentors</span></div></div></section>

    <section className="home-programmes" id="programmes"><div className="container"><div className="home-section-heading"><div><span className="home-kicker">One connected platform</span><h2>Support for every<br/><em>stage of enterprise.</em></h2></div><div className="home-heading-side"><p>Five focus areas bring education, business support, mentorship, innovation and market access together.</p><Link className="home-inline-link" to="/initiatives">See the full model <LuArrowUpRight size={16}/></Link></div></div><div className="programmes-grid">{areas.map((area, index) => <motion.article key={area.id} className={`programme-card programme-card-${index + 1}`} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: reduce ? 0 : .45, delay: reduce ? 0 : index * .06 }}><Link to={`/focus/${area.id}`} className="programme-card-link"><AreaArtwork area={area} index={index}/><div className="programme-meta"><span>FOCUS AREA 0{index + 1}</span><LuArrowUpRight size={17}/></div><h3>{area.title}</h3><p>{area.short}</p><span className="programme-learn">Discover this programme <LuArrowRight size={15}/></span></Link></motion.article>)}</div></div></section>

    <Journey stages={stages}/>
    <DevelopmentModel model={model}/>

    <section className="home-potential"><div className="container home-potential-inner"><div className="potential-orbit" aria-hidden="true"><span/><span/><span/><i/></div><div className="potential-copy"><span className="home-kicker">Proposed / potential indicators</span><h2>Progress that<br/><em>can be measured.</em></h2><p>Future programme impact may be understood through indicators such as people trained, ideas validated, enterprises established and market connections facilitated.</p><Link className="home-inline-link" to="/impact">Explore the proposed impact framework <LuArrowUpRight size={16}/></Link></div><div className="potential-tags">{['People trained','Ideas validated','Enterprises established','MSMEs supported','Women and youth reached','Connections facilitated'].map((item, i) => <span key={item}><b>0{i + 1}</b>{item}</span>)}</div></div></section>

    <section className="home-partner-cta"><div className="container home-partner-inner"><div className="partner-seal"><LuHandshake size={43}/><span>Shared<br/>purpose</span></div><div><span className="home-kicker">Partnerships & CSR</span><h2>Build more opportunity,<br/><em>together.</em></h2><p>Connect institutional knowledge, practical guidance and industry networks to support enterprise growth.</p></div><Link className="home-action home-action-primary" to="/partnerships">Partner with us <LuArrowRight size={17}/></Link></div></section>
  </>;
}
