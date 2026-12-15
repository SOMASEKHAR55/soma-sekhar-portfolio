
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BarChart3, BrainCircuit,
  BriefcaseBusiness, BadgeCheck, Check, ChevronRight, Code2, Database,
  Download, ExternalLink, FileText, GraduationCap, Layers3, Mail,
  MapPin, Medal, Menu, Play, Sparkles, Trophy, X
} from 'lucide-react'
import './App.css'

function Github({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
  </svg>
}

function Linkedin({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 18H5V9h3v9ZM6.5 7.77a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18h-3v-4.37c0-1.04-.02-2.38-1.45-2.38-1.45 0-1.67 1.13-1.67 2.3V18h-3V9h2.88v1.23h.04a3.16 3.16 0 0 1 2.84-1.56C18.68 8.67 19 10.63 19 13.18V18Z"/>
  </svg>
}

const PROFILE = {
  name: 'Soma Sekhar Veerla',
  firstName: 'Soma Sekhar',
  email: 'vsomasekhar2005@gmail.com',
  phone: '+91 9390758861',
  linkedin: 'https://www.linkedin.com/in/veerla-soma-sekhar-398325287/',
  github: 'https://github.com/SOMASEKHAR55',
  resume: "/Somu's_newresume.pdf",
  photo: "/Somu's_profile.jpeg",
}

const projects = [
  {
    number: '01',
    title: 'E-Commerce Transaction Fraud Detection',
    category: 'MACHINE LEARNING',
    description: 'A full-stack fraud analytics platform combining neural-network models with a React interface and Flask API to identify suspicious e-commerce transactions.',
    tools: ['Python', 'TensorFlow', 'ANN / DNN', 'SMOTE', 'Flask', 'React'],
    metric: '93.96%',
    metricLabel: 'Test accuracy',
    github: 'https://github.com/SOMASEKHAR55/ecommerce-fraud-detection',
    live: 'https://ecommerce-fraud-detection-1.onrender.com',
    tone: 'violet',
    featured: true
  },
  {
    number: '02',
    title: 'Sales Performance Analytics',
    category: 'BUSINESS INTELLIGENCE',
    description: 'Explored retail sales, profit, regional performance and product trends through data preparation, KPI analysis and an interactive dashboard.',
    tools: ['Python', 'Pandas', 'Power BI', 'Streamlit', 'Excel'],
    metric: '$2.25M',
    metricLabel: 'Total sales analysed',
    github: 'https://github.com/SOMASEKHAR55/Sales-Performance-Analytics',
    live: 'https://sales-performance-analytics-4ondqsgkgg9aqyc8crc7j6.streamlit.app/',
    tone: 'cyan'
  },
  {
    number: '03',
    title: 'Customer Churn Prediction',
    category: 'PREDICTIVE ANALYTICS',
    description: 'A predictive analytics solution that studies customer behaviour and highlights churn patterns to support data-informed retention decisions.',
    tools: ['Python', 'Pandas', 'Scikit-learn', 'Power BI'],
    metric: 'LIVE',
    metricLabel: 'Prediction app',
    github: 'https://github.com/SOMASEKHAR55/customer-churn-prediction_',
    live: 'https://customer-churn-prediction-h8xssmltyn3jdvzzkenfkk.streamlit.app/',
    tone: 'pink'
  },
  {
    number: '04',
    title: 'MERN E-Commerce Application',
    category: 'FULL-STACK DEVELOPMENT',
    description: 'A full-stack shopping experience with product discovery, authentication, cart workflows and frontend-to-backend integration.',
    tools: ['MongoDB', 'Express', 'React', 'Node.js', 'Firebase'],
    metric: '130+',
    metricLabel: 'Product records',
    github: 'https://github.com/SOMASEKHAR55/ecommerce-mern-project',
    live: 'https://shopping-a514a.web.app/',
    tone: 'orange'
  },
  {
    number: '05',
    title: 'Movie Sales Visualization',
    category: 'DATA VISUALIZATION',
    description: 'An interactive Power BI report exploring movie sales and revenue patterns through visual storytelling, KPIs and filters.',
    tools: ['Power BI', 'Excel', 'Data Visualization'],
    metric: 'POWER BI',
    metricLabel: 'Interactive dashboard',
    github: 'https://github.com/SOMASEKHAR55/Movie-Sales-Visualization',
    tone: 'blue'
  },
]

const skillGroups = [
  { icon: Database, title: 'Data & Programming', subtitle: 'Working with structured data', skills: ['Python', 'SQL', 'Pandas', 'NumPy'] },
  { icon: BarChart3, title: 'Analytics & BI', subtitle: 'Turning numbers into decisions', skills: ['Data Cleaning', 'EDA', 'Statistics', 'Power BI', 'Excel'] },
  { icon: BrainCircuit, title: 'Machine Learning', subtitle: 'Learning patterns and prediction', skills: [ 'Classification', 'ANN', 'DNN', 'Model Evaluation'] },
  { icon: Code2, title: 'Development Tools', subtitle: 'Building and shipping solutions', skills: ['React', 'Node.js',  'MongoDB', 'GitHub'] },
]

const internships = [
  { role: 'Data Visualization Intern', company: 'DataValley', date: 'Nov 2025 – Mar 2026', points: ['Developed interactive Power BI dashboards to visualize business metrics.', 'Cleaned and transformed datasets using Python and Excel.'] },
  { role: 'Data Analytics Intern', company: 'TechnoHacks', date: 'May 2025 – Jun 2025', points: ['Performed data cleaning and exploratory data analysis (EDA).', 'Identified patterns and trends to generate insights.'] },
  { role: 'MERN Full Stack Trainee', company: 'APSCHE', date: 'May 2025 – Jun 2025', points: ['Built web modules using the MERN stack.', 'Developed REST APIs and integrated frontend with backend.'] },
]

const internshipDocumentsLink = 'https://drive.google.com/drive/folders/1jQKJf7xJ1hSGlC7i7HbXyIHsd20ZXMmY?usp=drive_link'

const education = [
  { degree: 'B.Tech – Computer Science Engineering', focus: 'Specialization: Data Science', college: 'Narasaraopeta Engineering College', years: '2022 – 2026', score: '8.48 CGPA' },
  { degree: 'Intermediate – MPC', focus: 'Mathematics, Physics & Chemistry', college: 'Sri Chaitanya Junior College', years: '2020 – 2022', score: '9.13 CGPA' },
  { degree: 'Secondary School Certificate', focus: 'SSC', college: 'Intel High School', years: '2019 – 2020', score: '9.42 CGPA' },
]

const certifications = [
  ['Joy of Computing using Python', 'NPTEL'],
  ['C++ Programming: Basic Skills', 'Codio'],
  ['Software Engineering and Agile', 'Infosys Spring Board'],
  ['Power BI Workshop', 'Alice Soft'],
  ['AWS – Cloud Computing', 'APSCHE'],
]

const certificatesLink = 'https://drive.google.com/drive/folders/1w-gH-fjUGZLYPZxqpsecQR3v8V93WyBp?usp=sharing'

const achievements = [
  { rank: '01', title: '1st Position in Academics', detail: 'Secured 1st position during the 3-2 semester.', year: 'ACADEMIC DISTINCTION', icon: Trophy },
  { rank: '02', title: '3rd Position in Academics', detail: 'Secured 3rd position in 2023.', year: 'ACADEMIC RECOGNITION', icon: Medal },
]

const activities = [
  'Participated in a 24-Hour MERN Stack Hackathon, collaborating with a team to build web-based solutions.',
  'Attended workshops on AWS, Power BI and Data Storytelling.'
]

const profiles = [
  { id: 'soma', title: 'Soma Sekhar', detail: 'The full story, in order', icon: 'SV', className: 'profile-red' },
  { id: 'recruiter', title: 'Recruiter', detail: 'Resume, experience & impact', icon: 'R', className: 'profile-blue' },
  { id: 'developer', title: 'Developer', detail: 'Projects, code & builds', icon: '</>', className: 'profile-green' },
  { id: 'creative', title: 'Creative', detail: 'Ideas, curiosity & growth', icon: '✦', className: 'profile-gold' },
]

const navItems = [
  ['Story', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Achievements', '#achievements'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact'],
]

function SectionTitle({ kicker, title, copy }) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <span className="section-kicker">{kicker}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  )
}

function App() {
  const [screen, setScreen] = useState('profiles')
  const [activeProfile, setActiveProfile] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)

  useEffect(() => {
    if (screen !== 'intro') return undefined
    const timer = window.setTimeout(() => setScreen('portfolio'), 4800)
    return () => window.clearTimeout(timer)
  }, [screen])

  const closeMenu = () => setMenuOpen(false)

const clearPageHash = () => {
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search
  )
}
  

  return (
    <div className="netflix-portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient-grid" />

      <AnimatePresence mode="wait">
        {screen === 'profiles' ? (
          <motion.main
            className="profile-screen netflix-profile-screen"
            key="profiles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.025 }}
            transition={{ duration: 0.55 }}
          >
            <div className="profile-topline">
              <a className="wordmark" href="#top">SV<span>.</span></a>
              <span className="profile-top-label">A PERSONAL PORTFOLIO EXPERIENCE</span>
            </div>

            <div className="netflix-profile-content">
              <motion.span className="screen-eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                WHO'S WATCHING?
              </motion.span>

              <motion.h1
                className="profile-picker-title"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
              >
                Choose your <em>experience.</em>
              </motion.h1>

              <div className="netflix-profile-grid">
                {profiles.map((profile, i) => (
                  <motion.button
                    type="button"
                    key={profile.id}
                    className={`netflix-profile-option ${profile.className} ${activeProfile === profile.id ? 'selected' : ''}`}
                    onClick={() => setActiveProfile(profile.id)}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + i * 0.1 }}
                    whileHover={{ y: -7 }}
                    whileTap={{ scale: 0.97 }}
                    aria-pressed={activeProfile === profile.id}
                  >
                    <span className="netflix-profile-avatar">
                      {profile.id === 'soma'
                        ? (!photoFailed
                          ? <img src={PROFILE.photo} alt="" onError={() => setPhotoFailed(true)} />
                          : <b>SV</b>)
                        : profile.icon}
                    </span>
                    <strong>{profile.title}</strong>
                    <small>{profile.detail}</small>
                    {activeProfile === profile.id && <span className="profile-selected-mark">✓ SELECTED</span>}
                  </motion.button>
                ))}
              </div>

              <motion.button
                className="enter-button netflix-enter-button"
                disabled={!activeProfile}
                onClick={() => {
  clearPageHash()
  setScreen('intro')
}}
                whileHover={activeProfile ? { scale: 1.04 } : {}}
                whileTap={activeProfile ? { scale: 0.97 } : {}}
              >
                <Play size={15} fill="currentColor" />
                Enter to portfolio
                <ArrowRight size={17} />
              </motion.button>

              <p className="profile-selection-hint">
                {activeProfile
                  ? `Viewing as ${profiles.find(p => p.id === activeProfile)?.title}`
                  : 'Select a profile to continue'}
              </p>
            </div>

            <div className="profile-bottom">
              <span>DESIGNED & BUILT BY SOMASHEKAR VEERLA</span>
              <span>PORTFOLIO / 2026</span>
            </div>
          </motion.main>
        ) : screen === 'intro' ? (
          
<motion.main
  className="profile-screen cinematic-intro-screen"
  key="intro"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0, scale: 1.025 }}
  transition={{ duration: 0.7 }}
>
  <div className="cinematic-intro-glow" />

  {/* Floating Data Science Symbols */}
  <div className="data-science-atmosphere" aria-hidden="true">
    <span className="data-float data-one">AI</span>
    <span className="data-float data-two">∑</span>
    <span className="data-float data-three">PYTHON</span>
    <span className="data-float data-four">01</span>
    <span className="data-float data-five">SQL</span>
    <span className="data-float data-six">ML</span>
    <span className="data-float data-seven">{"{ }"}</span>
    <span className="data-float data-eight">π</span>
  </div>

  {/* Left Side - Royal Letter Text */}
  <motion.span
    className="cinematic-overline"
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
  >
    WELCOME TO MY WORLD
  </motion.span>

  <motion.h1
    className="cinematic-name"
    initial={{ opacity: 0, x: -55, filter: "blur(10px)" }}
    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
    transition={{
      delay: 0.6,
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1]
    }}
  >
    Soma Sekhar <em>Veerla</em>
  </motion.h1>

  <motion.p
    className="cinematic-caption"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.1, duration: 1 }}
  >
    DATA ANALYTICS <span>✦</span> TECHNOLOGY <span>✦</span> CURIOSITY
  </motion.p>

  {/* Right Side - Royal Portrait */}
  <motion.div
    className="cinematic-photo-wrap"
    initial={{ opacity: 0, x: 100, scale: 0.9 }}
    animate={{ opacity: 1, x: 0, scale: 1 }}
    transition={{
      duration: 1.8,
      delay: 0.4,
      ease: [0.16, 1, 0.3, 1]
    }}
  >
    {!photoFailed ? (
      <img
        src={PROFILE.photo}
        alt="Somashekar Veerla"
        onError={() => setPhotoFailed(true)}
      />
    ) : (
      <div className="intro-photo-fallback">
        <span>SV</span>
      </div>
    )}
  </motion.div>

  {/* Bottom Progress */}
  <motion.div
    className="cinematic-progress"
    initial={{ scaleX: 0 }}
    animate={{ scaleX: 1 }}
    transition={{ duration: 4.2, ease: "linear" }}
  />
</motion.main>

        ) : (
          <motion.div
            className="site-shell"
            key="portfolio"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <header className="site-nav">
              <a className="wordmark" href="#home" onClick={closeMenu}>SV<span>.</span></a>
<nav className={menuOpen ? 'nav-menu open' : 'nav-menu'}>
  {navItems.map(([label, href]) => (
    <a
      key={label}
      href={href}
      onClick={() => {
        closeMenu()
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search + href
        )
      }}
    >
      {label}
    </a>
  ))}
</nav>

              <div className="nav-actions">
                <a className="nav-resume" href={PROFILE.resume} download>
                  <Download size={15} /> Resume
                </a>
                <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                  {menuOpen ? <X /> : <Menu />}
                </button>
              </div>
            </header>

            <main className="portfolio-main">

  {/* Main Page Data Science Background */}
  <div className="portfolio-data-atmosphere" aria-hidden="true">
    <span className="portfolio-data-symbol symbol-one">DATA</span>
    <span className="portfolio-data-symbol symbol-two">SQL</span>
    <span className="portfolio-data-symbol symbol-three">PYTHON</span>
    <span className="portfolio-data-symbol symbol-four">ML</span>
    <span className="portfolio-data-symbol symbol-five">∑</span>
    <span className="portfolio-data-symbol symbol-six">{"{ }"}</span>
    <span className="portfolio-data-symbol symbol-seven">01</span>
    <span className="portfolio-data-symbol symbol-eight">DATABASE</span>
    <span className="portfolio-data-symbol symbol-nine">λ</span>
    <span className="portfolio-data-symbol symbol-ten">AI</span>
  </div>

  <section className="hero" id="home">
                <div className="hero-copy">
                  <motion.div className="availability-pill" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                    <span /> OPEN TO ENTRY-LEVEL OPPORTUNITIES
                  </motion.div>

                  <motion.p className="hero-overline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
                    HELLO, I'M 
                  </motion.p>

                  <motion.h1 className="hero-name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
                    Soma Sekhar<br /><em>Veerla.</em>
                  </motion.h1>

                  <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                    <span className="role-analyst">Aspiring Data Analyst</span>
<span className="role-separator"> · </span>
<span className="role-ml">ML Enthusiast</span>
                  </motion.h2>

                  <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
                    I explore data, uncover meaningful patterns and build digital experiences that turn ideas into impact.
                  </motion.p>

                  <motion.div className="hero-buttons" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
                    <a className="button-primary" href="#projects"><Play size={15} fill="currentColor" /> Explore my work</a>
                    <a className="button-ghost" href={PROFILE.resume} download><Download size={16} /> Download resume</a>
                  </motion.div>

                  <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                    <span><MapPin size={15} /> India</span>
                  </motion.div>
                </div>

                <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: 0.88, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.9 }}>
                  <div className="portrait-halo" />
                  <div className="portrait-frame">
                    {!photoFailed
                      ? <img src={PROFILE.photo} alt="Portrait of Soma Sekhar Veerla" onError={() => setPhotoFailed(true)} />
                      : <div className="portrait-fallback"><span>SV</span><small>ADD YOUR PHOTO</small></div>}
                    <div className="portrait-shade" />
                  </div>
                  <div className="portrait-caption"><span className="caption-dot" /> DATA · CODE · CURIOSITY</div>
                  <div className="floating-note note-top"><Database size={16} /><span>Data Analytics<small>Insights that matter</small></span></div>
                  <div className="floating-note note-bottom"><BrainCircuit size={17} /><span>Machine Learning<small>Models with purpose</small></span></div>
                  <div className="orbit orbit-a" />
                  <div className="orbit orbit-b" />
                </motion.div>

                <a className="hero-scroll" href="#continue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
              </section>

              <section className="continue-section content-width" id="continue">
                <div className="continue-heading">
                  <div><span className="section-kicker">YOUR NEXT CHAPTER</span><h2>Continue exploring</h2></div>
                  <span className="continue-count">08 COLLECTIONS <span>↗</span></span>
                </div>

                <div className="collection-row">
                {[
  ['01', 'THE FULL STORY', 'A little about me', 'collection-violet', '#about'],
  ['02', 'MY TOOLKIT', 'Skills & technologies', 'collection-cyan', '#skills'],
  ['03', 'THE JOURNEY', 'Experience & internships', 'collection-red', '#experience'],
  ['04', 'FEATURED WORK', 'Projects & builds', 'collection-blue', '#projects'],
  ['05', 'THE FOUNDATION', 'Education & recognition', 'collection-gold', '#education'],
  ['06', 'THE HIGHLIGHTS', 'Achievements & milestones', 'collection-violet', '#achievements'],
  ['07', 'VERIFIED LEARNING', 'Certified credentials', 'collection-cyan', '#certifications'],
  ['08', 'BEYOND THE SCREEN', 'Activities & interests', 'collection-red', '#activities'],
].map(([n, title, sub, color, href]) => (
  <a className={`collection-card ${color}`} href={href} key={n}>
    <span className="collection-number">CHAPTER {n}</span>
    <strong>{title}</strong>
    <small>{sub}</small>
    <span className="collection-arrow"><ArrowUpRight size={17} /></span>
  </a>
))}
                </div>
              </section>

              
<section className="about-section content-width section-block" id="about">
  <SectionTitle
    kicker="01 / THE STORY"
    title={<>Curious by nature.<br /><em>Analytical by mindset.</em></>}
    copy="Every project starts with a question. This is the story behind the curiosity, the learning and the work."
  />

  <div className="story-feature">
    <div className="story-feature-top">
      <span className="story-episode-label">ORIGINAL SERIES · EPISODE 01</span>
      <span className="story-episode-number">01</span>
    </div>

    <div className="story-feature-content">
      <span className="story-overline">THE PERSON BEHIND THE PROJECTS</span>
      <h3>
        Making sense of data.
        <br />
        <em>Building things that matter.</em>
      </h3>

<p>
  I am a Computer Science Engineering graduate specializing in Data
  Science, passionate about data analytics, business intelligence
  and machine learning.
</p>

<p>
  I enjoy turning data into meaningful insights through dashboards
  and predictive models. I am eager to learn, contribute and grow
  as a data analytics professional.
</p>


      <a href="#contact" className="story-watch-link">
        LET'S CONNECT <ArrowUpRight size={17} />
      </a>
    </div>

    <div className="story-feature-footer">
      <span>DATA · DISCOVERY · DEVELOPMENT</span>
      <span>CONTINUE THE STORY ↓</span>
    </div>
  </div>

  <div className="story-education">
    <div className="story-education-heading">
      <div>
        <span className="section-kicker">BEHIND THE JOURNEY</span>
        <h3>The foundation</h3>
      </div>
      <span className="story-education-caption">CHAPTER 01.2</span>
    </div>

    <div className="fact-stack">
      {[
        ['01', 'EDUCATION', 'B.Tech · Computer Science'],
        ['02', 'SPECIALIZATION', 'Data Science'],
        ['03', 'CAREER FOCUS', 'Data Analyst / Associate Analyst'],
        ['04', 'ACADEMIC HIGHLIGHT', '1st Position · 3-2 Semester'],
      ].map(([n, k, v]) => (
        <div className="fact-row" key={n}>
          <span className="fact-number">{n}</span>
          <div className="fact-content">
            <small>{k}</small>
            <strong>{v}</strong>
          </div>
          <span className="fact-play">↗</span>
        </div>
      ))}
    </div>
  </div>
</section>


              <section className="skills-section section-block" id="skills">
                <div className="content-width">
                  <SectionTitle
                    kicker="02 / THE TOOLKIT"
                    title={<>A stack built for<br /><em>curiosity and impact.</em></>}
                    copy="The technologies and capabilities I have developed through learning and practical work."
                  />
                  <div className="skills-grid">
                    {skillGroups.map((group, i) => {
                      const Icon = group.icon
                      return (
                        <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -8 }}>
                          <div className="skill-card-top">
                            <span className="skill-icon"><Icon size={22} /></span>
                            <span className="skill-index">0{i + 1}</span>
                          </div>
                          <h3>{group.title}</h3>
                          <p>{group.subtitle}</p>
                          <div className="skill-tags">{group.skills.map(s => <span key={s}>{s}</span>)}</div>
                        </motion.article>
                      )
                    })}
                  </div>
                </div>
              </section>

              <section className="experience-section content-width section-block" id="experience">
                <SectionTitle
                  kicker="03 / THE JOURNEY"
                  title={<>Learning through<br /><em>real-world experience.</em></>}
                  copy="Internships and practical training that helped me build confidence with real tools and workflows."
                />
                <div className="timeline">
                  {internships.map((item, i) => (
                    <motion.article className="timeline-card" key={item.company} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                      <div className="timeline-index">0{i + 1}</div>
                      <div className="timeline-main">
                        <div className="timeline-meta"><span>{item.company}</span><small>{item.date}</small></div>
                        <h3>{item.role}</h3>
                        <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                      </div>
                      <BriefcaseBusiness className="timeline-icon" size={22} />
                    </motion.article>
                  ))}
                </div>
                <a className="document-link" href={internshipDocumentsLink} target="_blank" rel="noreferrer">
                  <FileText size={17} /> View internship documents <ExternalLink size={14} />
                </a>
              </section>

              <section className="projects-section section-block" id="projects">
                <div className="content-width">
                  <SectionTitle
                    kicker="04 / THE WORK"
                    title={<>Built to solve.<br /><em>Designed to deliver.</em></>}
                    copy="A selection of practical projects across analytics, machine learning and full-stack development."
                  />
                  <div className="project-grid">
                    {projects.map((project, i) => (
                      <motion.article
                        className={`project-card project-${project.tone} ${project.featured ? 'project-featured' : ''}`}
                        key={project.number}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ y: -7 }}
                      >
                        <div className="project-art">
                          <span className="project-art-index">PROJECT / {project.number}</span>
                          <div className="project-art-symbol">
                            {project.category.includes('MACHINE') ? <BrainCircuit size={62} /> :
                              project.category.includes('BUSINESS') ? <BarChart3 size={62} /> :
                              project.category.includes('FULL') ? <Code2 size={62} /> : <Layers3 size={62} />}
                          </div>
                          <span className="project-art-label">{project.category}</span>
                        </div>
                        <div className="project-info">
                          <div className="project-topline"><span>{project.category}</span><span>{project.number} / 05</span></div>
                          <h3>{project.title}</h3>
                          <p>{project.description}</p>
                          <div className="project-tags">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                          <div className="project-footer">
                            <div><strong>{project.metric}</strong><small>{project.metricLabel}</small></div>
                            <div className="project-links">
                              <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
                              {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live project"><ArrowUpRight size={19} /></a>}
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="education-section content-width section-block" id="education">
                <SectionTitle
                  kicker="05 / THE FOUNDATION"
                  title={<>Built on a strong<br /><em>learning foundation.</em></>}
                  copy="Academic milestones that shaped my technical foundation."
                />
                <div className="education-list">
                  {education.map((item, i) => (
                    <motion.article className="education-card" key={item.degree} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <div className="education-symbol"><GraduationCap size={24} /></div>
                      <div className="education-main">
                        <small>{item.years}</small>
                        <h3>{item.degree}</h3>
                        <p>{item.college}</p>
                        <span>{item.focus}</span>
                      </div>
                      <div className="education-score"><strong>{item.score}</strong><small>RESULT</small></div>
                    </motion.article>
                  ))}
                </div>
              </section>

              <section className="achievements-section section-block" id="achievements">
                <div className="content-width">
                  <SectionTitle
                    kicker="06 / THE HIGHLIGHTS"
                    title={<>Moments worth<br /><em>celebrating.</em></>}
                    copy="Academic milestones that reflect consistency, effort and a drive to improve."
                  />
                  <div className="achievement-episodes">
                    {achievements.map((item, i) => {
                      const Icon = item.icon
                      return (
                        <motion.article className={`achievement-episode achievement-tone-${i + 1}`} key={item.rank} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.14 }} whileHover={{ y: -8 }}>
                          <div className="episode-art">
                            <span className="episode-number">EPISODE {item.rank}</span>
                            <Icon size={58} />
                            <span className="episode-watermark">{item.rank}</span>
                          </div>
                          <div className="episode-info">
                            <span className="episode-kicker">{item.year}</span>
                            <h3>{item.title}</h3>
                            <p>{item.detail}</p>
                            <span className="episode-bottom"><Medal size={15} /> ACADEMIC MILESTONE</span>
                          </div>
                        </motion.article>
                      )
                    })}
                  </div>
                </div>
              </section>

              <section className="certifications-section section-block" id="certifications">
                <div className="content-width">
                  <SectionTitle
                    kicker="07 / VERIFIED LEARNING"
                    title={<>Certified<br /><em>credentials.</em></>}
                    copy="Courses and workshops completed across programming, analytics and cloud fundamentals."
                  />
                  <div className="cert-episodes">
                    {certifications.map(([name, issuer], i) => (
                      <motion.article className="cert-episode" key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -7 }}>
                        <div className={`cert-episode-art cert-art-${i + 1}`}>
                          <span className="cert-episode-index">EPISODE {String(i + 1).padStart(2, '0')}</span>
                          <div className="cert-art-icon"><Award size={36} /></div>
                          <span className="cert-art-label">CERTIFIED CREDENTIAL</span>
                        </div>
                        <div className="cert-episode-info">
                          <span className="cert-issuer"><BadgeCheck size={14} />{issuer}</span>
                          <h3>{name}</h3>
                          <div className="cert-episode-footer"><span>COURSE COMPLETION</span><Check size={16} /></div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                  <a className="document-link cert-all-link" href={certificatesLink} target="_blank" rel="noreferrer">
                    <FileText size={17} /> View all certificates <ExternalLink size={14} />
                  </a>
                </div>
              </section>

              <section className="activities-section content-width section-block" id="activities">
                <SectionTitle
                  kicker="08 / BEYOND THE SCREEN"
                  title={<>Better together.<br /><em>Always learning.</em></>}
                  copy="A few moments outside individual projects that shaped my approach."
                />
                <div className="activity-grid">
                  {activities.map((item, i) => (
                    <div className="activity-card" key={item}>
                      <span>0{i + 1}</span><Sparkles size={20} /><p>{item}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="contact-section content-width" id="contact">
                <div className="contact-orb" />
                <div className="contact-copy">
                  <span className="section-kicker">09 / THE NEXT CHAPTER</span>
                  <h2>Have a challenge?<br /><em>Let's make an impact.</em></h2>
                  <p>Open to entry-level opportunities in Data Analytics, Business Intelligence and related roles. I would love to connect and discuss how I can contribute to your team.</p>
                  <div className="contact-buttons">
                    <a
  className="button-primary"
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
  target="_blank"
  rel="noopener noreferrer"
>
  <Mail size={17} /> Let's Connect <ArrowUpRight size={17} />
</a>
                    <a className="button-ghost" href={PROFILE.resume} download><Download size={16} /> Resume</a>
                  </div>
                  <div className="contact-details">
                    <a href={`mailto:${PROFILE.email}`}><Mail size={16} />{PROFILE.email}</a>
                    <a href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}><MapPin size={16} />{PROFILE.phone}</a>
                  </div>
                </div>
                <div className="contact-side">
                  <span className="contact-monogram">SV<span>.</span></span>
                  <p>LET'S BUILD<br />WHAT'S NEXT.</p>
                  <div>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={19} /></a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /></a>
                    <a href={`mailto:${PROFILE.email}`}><Mail size={19} /></a>
                  </div>
                </div>
              </section>
            </main>

            <footer className="site-footer">
              <a className="wordmark" href="#home">SV<span>.</span></a>
              <p>Designed & built with purpose by {PROFILE.name}.</p>
              <button
  onClick={() => {
  clearPageHash()
  document.getElementById('home')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}}
>
  BACK TO TOP ↑
</button>
  
              <small>© 2026 · ALL RIGHTS RESERVED</small>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
