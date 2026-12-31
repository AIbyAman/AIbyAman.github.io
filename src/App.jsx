import React from "react";

const resume = "https://drive.google.com/file/d/18t8pX56BVYJtfJp8n7egNbnVYkm7yf4n/view?usp=drivesdk";
const github = "https://github.com/AIbyAman";
const linkedin = "https://www.linkedin.com/in/aman-shah-825002254/";
const email = "amanshahh786@gmail.com";

const skills = [
  { title: "AI & MACHINE LEARNING", items: ["Python", "scikit-learn", "Pandas", "NumPy", "Model evaluation"] },
  { title: "COMPUTER VISION", items: ["OpenCV", "MediaPipe", "Image processing", "Gesture recognition"] },
  { title: "BACKEND & DATA", items: ["Flask", "FastAPI (working knowledge)", "SQL", "REST APIs", "JSON"] },
  { title: "TOOLS & GENAI", items: ["Git & GitHub", "Jupyter", "Prompt engineering", "LLM evaluation", "VS Code"] }
];

const projects = [
  { id: "01", category: "COMPUTER VISION", name: "Air Presenter", description: "A touch-free presentation controller that uses hand tracking and gesture recognition to navigate slides without a keyboard or clicker.", tools: "Python · OpenCV · MediaPipe · NumPy" },
  { id: "02", category: "MACHINE LEARNING · API", name: "Ad Optimization System", description: "A machine-learning workflow that estimates advertising campaign performance using a Random Forest model, preprocessing and a Flask API.", tools: "Python · scikit-learn · Pandas · Flask" },
  { id: "03", category: "LOCATION INTELLIGENCE", name: "KYP — Know Your Place", description: "A location-discovery application concept connecting map services and structured API data to help people explore nearby places.", tools: "Flutter · FastAPI · Supabase · Google Maps API" },
  { id: "04", category: "GENERATIVE AI", name: "AI Response Evaluation", description: "Project-based evaluation of generated responses for accuracy, clarity, relevance and guideline compliance through prompt tests and comparative feedback.", tools: "Prompt engineering · LLM evaluation · QA" },
  { id: "05", category: "RESEARCH · IN PROGRESS", name: "Aircraft Ground Obstacle Risk", description: "A proposed computer-vision prototype exploring airport-side obstacle detection and relative-position risk assessment. Research prototype only; not certified aviation equipment.", tools: "Computer vision · Python · Risk assessment" }
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function Header() {
  return (
    <header className="header">
      <a className="brand" href="#home" aria-label="Aman Shah home">AMAN<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Work</a><a href="#contact">Contact</a>
      </nav>
      <a className="header-cta" href={resume} target="_blank" rel="noreferrer">Resume <Arrow /></a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> AI ENGINEER · PYTHON DEVELOPER</p>
        <h1>Building useful<br />technology with<br /><em>intelligence.</em></h1>
        <p className="hero-intro">I’m Aman Shah, an Artificial Intelligence graduate interested in turning practical problems into thoughtful software using machine learning, computer vision and Generative AI.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore selected work <Arrow /></a>
          <a className="button button-quiet" href={resume} target="_blank" rel="noreferrer">View resume <Arrow /></a>
        </div>
        <div className="hero-meta"><span>BASED IN INDIA</span><span>OPEN TO FULL-TIME ROLES</span></div>
      </div>
      <div className="hero-visual" aria-label="Abstract geometric illustration">
        <div className="visual-grid" />
        <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
        <div className="visual-core"><span>AI</span></div>
        <span className="visual-tag tag-top">THINK / BUILD / REFINE</span>
        <span className="visual-tag tag-bottom">01 — APPLIED INTELLIGENCE</span>
      </div>
      <a className="scroll-link" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="section-index">01 / ABOUT</div>
      <div className="section-content">
        <p className="section-lead">Curious by nature.<br /><span>Practical by design.</span></p>
        <div className="about-bottom">
          <p className="body-copy">I hold a B.Tech in Artificial Intelligence and enjoy working across the path from an idea to a usable application. My experience includes Python development, machine-learning workflows, API integration, computer vision experiments and project-based evaluation of Generative AI systems.</p>
          <div className="stat-grid">
            <div><strong>2025</strong><small>B.TECH GRADUATE</small></div>
            <div><strong>7.33</strong><small>CGPA / 10</small></div>
            <div><strong>500+</strong><small>SQL PRACTICE QUERIES</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-index">02 / CAPABILITIES</div>
      <div className="section-content">
        <div className="section-heading"><p className="eyebrow">TOOLS I WORK WITH</p><h2>My technical<br /><em>toolkit.</em></h2></div>
        <div className="skills-grid">
          {skills.map((group, index) => <article className="skill-card" key={group.title}>
            <span className="card-number">0{index + 1}</span><h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="section-index">03 / SELECTED WORK</div>
      <div className="section-content">
        <div className="work-heading"><div><p className="eyebrow">SELECTED PROJECTS & EXPLORATIONS</p><h2>Ideas into<br /><em>working systems.</em></h2></div><p className="body-copy">A few builds and technical explorations that reflect how I approach problems: learn the system, build a clear solution and keep improving it.</p></div>
        <div className="project-list">
          {projects.map(project => <article className="project" key={project.id}>
            <span className="project-id">{project.id}</span>
            <div className="project-info"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><p className="project-tools">{project.tools}</p></div>
            <a className="project-link" href={github} target="_blank" rel="noreferrer" aria-label={"View GitHub profile for " + project.name}><Arrow /></a>
          </article>)}
        </div>
        <a className="inline-link" href={github} target="_blank" rel="noreferrer">MORE ON GITHUB <Arrow /></a>
      </div>
    </section>
  );
}

function Journey() {
  const items = [
    { date: "JUL 2026 — PRESENT · PROJECT-BASED", title: "Generative AI Evaluation", role: "Freelance Generative AI & Prompt Engineering Specialist", detail: "Assessing AI-generated content for accuracy, clarity, relevance and compliance. Work includes prompt testing, output validation, comparative analysis and structured feedback." },
    { date: "JAN 2025 — JUN 2026 · TRAINING", title: "QSpiders / Test Yantra", role: "Python Full Stack with Data Science Trainee", detail: "Training in Python, SQL, data analysis and software-development fundamentals, with practical work in OOP, APIs, Pandas, NumPy and machine-learning workflows." },
    { date: "2021 — 2025 · JALGAON, INDIA", title: "G.H. Raisoni Institute of Engineering & Management", role: "B.Tech — Artificial Intelligence", detail: "Undergraduate study in Artificial Intelligence. Graduated in 2025 with a CGPA of 7.33/10." }
  ];
  return (
    <section className="section journey-section" id="journey">
      <div className="section-index">04 / JOURNEY</div>
      <div className="section-content">
        <div className="section-heading"><p className="eyebrow">LEARNING THROUGH PRACTICE</p><h2>Experience &<br /><em>education.</em></h2></div>
        <div className="timeline">{items.map(item => <article className="timeline-item" key={item.title}><p className="eyebrow">{item.date}</p><h3>{item.title}</h3><h4>{item.role}</h4><p className="body-copy">{item.detail}</p></article>)}</div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-index">05 / CONTACT</div>
      <div className="section-content">
        <p className="eyebrow">HAVE A GOOD PROBLEM TO SOLVE?</p>
        <h2>Let’s build<br /><em>something useful.</em></h2>
        <a className="contact-email" href={"mailto:" + email}>{email} <Arrow /></a>
        <div className="social-links"><a href={github} target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a><a href={resume} target="_blank" rel="noreferrer">RESUME <Arrow /></a></div>
      </div>
    </section>
  );
}

export default function App() {
  return <div className="site-shell"><Header /><main><Hero /><About /><Skills /><Work /><Journey /><Contact /></main><footer className="footer"><a className="brand" href="#home">AMAN<span>.</span></a><span>DESIGNED TO THINK. BUILT TO LEARN.</span><span>© {new Date().getFullYear()} AMAN SHAH</span></footer></div>;
}
