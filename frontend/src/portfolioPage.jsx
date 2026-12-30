import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, BadgeCheck, Code2, Download, Facebook, Github,
  GraduationCap, Linkedin, Mail, MapPin, Palette, Phone,
  Menu, Play, Sparkles, X,
} from 'lucide-react';
import { portfolioData } from './portfolioData.js';
import './tailwind.css';
import '../styles.css';
import '../portfolio-static.css';

const { profile, whatIDo, skills, tools, interests, education, experience, projects, certificates, goal } = portfolioData;

function Icon({ name, size = 18 }) {
  const icons = {
    code: Code2,
    design: Palette,
    creative: Sparkles,
    technology: MonitorIcon,
  };
  const Component = icons[name] || Sparkles;
  return <Component size={size} strokeWidth={1.8} />;
}

function MonitorIcon(props) {
  return <span className="monitor-icon" aria-hidden="true">▣</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const drawer = useRef(null);
  const links = [
    ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
    ['Projects', 'projects'], ['Experience', 'experience'],
    ['Certificates', 'certificates'], ['Contact', 'contact'],
  ];

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = drawer.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    drawer.current?.querySelector('a')?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      menuButton.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header className={menuOpen ? 'portfolio-header menu-open' : 'portfolio-header'}>
        <a className="portfolio-logo" href="#home" aria-label="Niben Tadiaque home">NT<span>.</span></a>
        <nav className="portfolio-nav" aria-label="Main navigation">
          {links.map(([label, id]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <a className="resume-button" href="#resume">Resume <ArrowUpRight size={14} /></a>
        <button
          ref={menuButton}
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {menuOpen && (
        <div className="mobile-nav-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setMenuOpen(false); }}>
          <nav ref={drawer} className="mobile-nav-drawer" id="mobile-navigation" aria-label="Mobile navigation" role="dialog" aria-modal="true">
            <p className="mobile-nav-title" id="mobile-nav-title">Explore</p>
            {links.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}
            <a className="button-primary mobile-nav-resume" href="#resume" onClick={() => setMenuOpen(false)}>View resume <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      )}
    </>
  );
}

function Portrait({ compact = false }) {
  if (profile.photo_path) {
    return <img className={compact ? 'portrait-image compact' : 'portrait-image'} src={assetUrl(profile.photo_path)} alt={profile.name} />;
  }
  return (
    <div className={compact ? 'portrait-placeholder compact' : 'portrait-placeholder'} role="img" aria-label={profile.name + ' portrait placeholder'}>
      <div className="portrait-orbit orbit-one" />
      <div className="portrait-orbit orbit-two" />
      <div className="portrait-shape" />
      <span className="portrait-initials">NT</span>
      {!compact && <span className="portrait-caption">CREATIVE DEVELOPER · BACOLOD</span>}
    </div>
  );
}

function assetUrl(path) {
  if (!path) return '';
  if (path.startsWith('/') || /^https?:\/\//i.test(path)) return path;
  return '/' + path;
}

function ProjectArtwork({ project }) {
  if (project.cover_path) {
    return <div className={'project-art art-' + project.visual}><img className="project-art-image" src={assetUrl(project.cover_path)} alt={project.title} /></div>;
  }
  return (
    <div className={'project-art art-' + project.visual}>
      {project.visual === 'dashboard' && (
        <div className="mock-browser dashboard-mock">
          <div className="mock-top"><i /><i /><i /><span>alumni portal</span></div>
          <div className="dashboard-body">
            <div className="mock-sidebar"><b>LCCB</b><i /><i /><i /><i /></div>
            <div className="mock-content"><span className="mock-heading" /><div className="mock-stat-row"><i /><i /><i /></div><div className="mock-table"><i /><i /><i /><i /></div></div>
          </div>
        </div>
      )}
      {project.visual === 'mobile' && (
        <div className="phone-mock">
          <div className="phone-speaker" />
          <div className="phone-screen">
            <span className="phone-wordmark">FIT<span>check</span></span>
            <div className="phone-avatar">F</div>
            <b>Move with<br />confidence.</b>
            <div className="phone-metric"><strong>82</strong><span>daily score</span></div>
            <div className="phone-tabs"><i /><i /><i /></div>
          </div>
        </div>
      )}
      {project.visual === 'portfolio' && (
        <div className="portfolio-mock">
          <div className="portfolio-mock-nav">NT. <span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span></div>
          <div className="portfolio-mock-title">DESIGNING<br />EXPERIENCES.</div>
          <div className="portfolio-mock-shape" />
          <span className="portfolio-mock-caption">BUILDING IDEAS.</span>
        </div>
      )}
      {project.visual === 'editing' && (
        <div className="editing-mock">
          <div className="editing-preview"><Play size={25} fill="currentColor" /><span>CREATIVE CUTS / 2024</span></div>
          <div className="editing-ruler"><i /><i /><i /><i /><i /><i /></div>
          <div className="editing-track track-one"><i /><i /><i /></div>
          <div className="editing-track track-two"><i /><i /></div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, featured = false, onSelect }) {
  return (
    <article className={featured ? 'project-card featured' : 'project-card'}>
      <button className="project-card-button" type="button" onClick={() => onSelect(project)} aria-label={'View project: ' + project.title}>
        <ProjectArtwork project={project} />
        <div className="project-card-copy">
          <div>
            <h3>{project.title}</h3>
            <p>{project.category}</p>
          </div>
          <span className="project-arrow"><ArrowUpRight size={17} /></span>
        </div>
      </button>
    </article>
  );
}

function ProjectDetails({ project, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return createPortal((
    <div className="project-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
        <button ref={closeButton} className="project-dialog-close" type="button" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
        <div className="project-dialog-art"><ProjectArtwork project={project} /></div>
        <div className="project-dialog-content">
          <div className="project-dialog-kicker">
            {project.category && <span>{project.category}</span>}
            {project.year && <span>{project.year}</span>}
          </div>
          <h2 id="project-dialog-title">{project.title}</h2>
          {project.description && <p className="project-dialog-description">{project.description}</p>}
          {project.project_url && (
            <a className="button-primary project-dialog-link" href={project.project_url} target="_blank" rel="noreferrer">
              Open project <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </section>
    </div>
  ), document.body);
}

function ContactForm() {
  const [notice, setNotice] = useState('');
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(fields.get('subject') || 'Portfolio inquiry');
    const body = encodeURIComponent([
      'Name: ' + fields.get('name'),
      'Email: ' + fields.get('email'),
      '',
      fields.get('message'),
    ].join('\n'));
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body;
    setNotice('Opening your email app…');
  }
  return (
    <form className="contact-form-static" onSubmit={submit}>
      <input name="name" placeholder="Your name" required maxLength="120" />
      <input name="email" type="email" placeholder="Your email" required />
      <textarea name="message" placeholder="Your message" required maxLength="5000" />
      <button type="submit">Send message <ArrowUpRight size={15} /></button>
      {notice && <p role="status">{notice}</p>}
    </form>
  );
}

function CertificateCard({ certificate, index, onSelect }) {
  return (
    <article className={'certificate-card certificate-' + (index % 4)}>
      <button className="certificate-card-button" type="button" onClick={() => onSelect(certificate)} aria-label={'View certificate: ' + certificate.title}>
        <CertificateArtwork certificate={certificate} />
        <div className="certificate-copy"><h3>{certificate.title}</h3><p>{certificate.provider}</p></div>
      </button>
    </article>
  );
}

function CertificateArtwork({ certificate }) {
  return (
    <div className="certificate-art">
      {certificate.image_path
        ? <img className="certificate-image" src={assetUrl(certificate.image_path)} alt={certificate.title} />
        : <div className="certificate-frame">
            <span className="certificate-brand">CERTIFICATE</span>
            <BadgeCheck size={26} strokeWidth={1.2} />
            <strong>OF COMPLETION</strong>
            <span className="certificate-line" />
            <span className="certificate-seal">NT</span>
          </div>}
    </div>
  );
}

function ResumePreview() {
  return (
    <div className="resume-paper">
      <div className="resume-paper-head"><span>NT.</span><div><b>{profile.name}</b><small>{profile.role}</small></div></div>
      <div className="resume-paper-rule" />
      <h4>PROFILE</h4><p>{profile.intro}</p>
      <h4>EXPERIENCE</h4>{experience.slice(0, 2).map((item) => <div className="resume-line" key={item.role}><b>{item.role}</b><span>{item.dates}</span><small>{item.company}</small></div>)}
      <h4>EDUCATION</h4><div className="resume-line"><b>{education[0]?.degree}</b><small>{education[0]?.school}</small></div>
    </div>
  );
}

function PortfolioAssetDetails({ asset, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', closeOnEscape);
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const isResume = asset.type === 'resume';
  return createPortal((
    <div className="project-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={'project-dialog portfolio-asset-dialog ' + (isResume ? 'resume-detail-dialog' : 'certificate-detail-dialog')} role="dialog" aria-modal="true" aria-labelledby="portfolio-asset-title">
        <button ref={closeButton} className="project-dialog-close" type="button" onClick={onClose} aria-label="Close preview"><X size={20} /></button>
        <div className="portfolio-asset-heading">
          <p className="section-kicker"><span /> {isResume ? 'MY BACKGROUND' : 'CERTIFICATE'}</p>
          <h2 id="portfolio-asset-title">{asset.title}</h2>
          {asset.provider && <p>{asset.provider}</p>}
        </div>
        {isResume && profile.cv_path
          ? <iframe className="resume-document-frame" src={assetUrl(profile.cv_path)} title={profile.name + ' resume'} />
          : isResume
            ? <div className="resume-detail-preview"><ResumePreview /></div>
            : asset.image_path
              ? <img className="certificate-full-image" src={assetUrl(asset.image_path)} alt={asset.title} />
              : <div className="certificate-detail-art"><CertificateArtwork certificate={asset} /></div>}
        {isResume && profile.cv_path && <div className="portfolio-asset-actions"><a className="button-primary" href={assetUrl(profile.cv_path)} download>Download Resume <Download size={15} /></a></div>}
      </section>
    </div>
  ), document.body);
}

function Footer() {
  const socials = [
    profile.github && [Github, profile.github, 'GitHub'],
    profile.linkedin && [Linkedin, profile.linkedin, 'LinkedIn'],
    profile.facebook && [Facebook, profile.facebook, 'Facebook'],
  ].filter(Boolean);
  return (
    <footer className="portfolio-footer">
      <a className="portfolio-logo" href="#home">NT<span>.</span></a>
      <p>Designing experiences. Building ideas.</p>
      <div className="footer-socials">
        {socials.map(([IconComponent, href, label]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"><IconComponent size={15} /></a>)}
        <a href={'mailto:' + profile.email} aria-label="Email"><Mail size={15} /></a>
      </div>
      <small>© {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
    </footer>
  );
}

function PortfolioPage() {
  const featuredProject = projects[0];
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);
  return (
    <main className="portfolio-page">
      <Header />
      <section className="portfolio-hero" id="home">
        <div className="hero-ambient" />
        <div className="hero-overline"><span>CREATIVE DEVELOPER</span><span>PORTFOLIO / 2025</span></div>
        <Portrait />
        <div className="hero-content">
          <p className="hero-availability"><span /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1><span>NIBEN</span><span>TADIAQUE<span className="hero-period">.</span></span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={15} /></a>
            <a className="button-outline" href="#contact">Contact me</a>
          </div>
        </div>
        <a className="scroll-down" href="#about">SCROLL DOWN <ArrowDown size={14} /></a>
        <div className="hero-scroll-marker"><span /></div>
      </section>

      <section className="what-i-do" aria-label="What I do">
        <span>WHAT I DO</span>
        <div>{whatIDo.map((item) => <span key={item}>{item}</span>)}</div>
      </section>

      {featuredProject && (
        <section className="featured-section content-wrap">
          <div className="section-kicker"><span /> PORTFOLIO</div>
          <div className="section-title-row"><h2>Selected Work.</h2><a href="#projects">View all projects <ArrowUpRight size={14} /></a></div>
          <ProjectCard project={featuredProject} featured onSelect={setSelectedProject} />
        </section>
      )}

      <section className="collab-strip content-wrap">
        <div><span>HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let’s work together.</h2></div>
        <a className="button-primary light" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
      </section>

      <section className="portfolio-section content-wrap" id="about">
        <div className="section-kicker"><span /> GET TO KNOW ME</div>
        <div className="about-grid">
          <div className="about-copy">
            <h2>About Me<span>.</span></h2>
            <p>{profile.intro}</p>
            <p>I’m focused on creating useful, thoughtful digital experiences and growing through every project I take on.</p>
            <div className="about-facts">
              <div><GraduationCap /><span><b>{education[0]?.degree}</b><small>{education[0]?.school}</small></span></div>
              <div><MapPin /><span><b>{profile.location}</b><small>Philippines</small></span></div>
              <div><Mail /><span><b>{profile.email}</b><small>Email</small></span></div>
            </div>
          </div>
          <Portrait compact />
        </div>
        <div className="interests-block">
          <h3>My Interests</h3>
          <div className="interest-grid">
            {interests.map((interest) => <div className="interest-item" key={interest.label}><span><Icon name={interest.icon} size={20} /></span><small>{interest.label}</small></div>)}
          </div>
        </div>
      </section>

      <section className="portfolio-section content-wrap" id="skills">
        <div className="section-kicker"><span /> MY CAPABILITIES</div>
        <h2>Skills &amp; Tools<span>.</span></h2>
        <p className="section-lead">The tools and skills I use to design and build digital experiences.</p>
        <div className="skill-card-grid">
          {skills.map((group) => <article className="skill-card" key={group.group}><div className="skill-card-icon"><Icon name={group.icon} size={22} /></div><h3>{group.group}</h3><ul>{group.items.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></article>)}
        </div>
        <div className="tools-block"><h3>Tools I Use</h3><div className="tool-grid">{tools.map((tool, index) => <div className={'tool-tile tool-' + index} key={tool}><span>{tool === 'Figma' ? 'F' : tool === 'Photoshop' ? 'Ps' : tool === 'Canva' ? 'C' : tool === 'VS Code' ? '⌘' : '◉'}</span><small>{tool}</small></div>)}</div></div>
      </section>

      <section className="portfolio-section content-wrap" id="projects">
        <div className="section-kicker"><span /> MY WORK</div>
        <h2>Selected Projects<span>.</span></h2>
        <p className="section-lead">A collection of academic and personal projects.</p>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} onSelect={setSelectedProject} />)}</div>
      </section>

      <section className="portfolio-section content-wrap" id="experience">
        <div className="section-kicker"><span /> MY JOURNEY</div>
        <h2>Experience<span>.</span></h2>
        <p className="section-lead">My practical experience, academic work, and professional development.</p>
        <div className="timeline">
          {experience.map((item) => <article className="timeline-item" key={item.role}><span className="timeline-dot" /><p className="timeline-date">{item.dates}</p><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-description">{item.description}</p></article>)}
        </div>
        <div className="goal-card"><span className="goal-icon"><Sparkles size={23} /></span><div><b>Goal</b><p>{goal}</p></div></div>
      </section>

      <section className="portfolio-section content-wrap" id="certificates">
        <div className="section-kicker"><span /> MY ACHIEVEMENTS</div>
        <h2>Certificates<span>.</span></h2>
        <p className="section-lead">Certifications and achievements that showcase my skills and dedication.</p>
        <div className="certificate-grid">{certificates.map((certificate, index) => <CertificateCard key={certificate.title} certificate={certificate} index={index} onSelect={(item) => setSelectedAsset({ ...item, type: 'certificate' })} />)}</div>
      </section>

      <section className="portfolio-section content-wrap contact-section" id="contact">
        <div className="section-kicker"><span /> LET’S CONNECT</div>
        <h2>Get In Touch<span>.</span></h2>
        <p className="section-lead">I’m open to OJT opportunities and professional connections. Feel free to reach out!</p>
        <div className="contact-grid">
          <div className="contact-details">
            <a href={'mailto:' + profile.email}><Mail /><span>{profile.email}</span></a>
            <a href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone /><span>{profile.phone}</span></a>
            <div><MapPin /><span>{profile.location}</span></div>
            <div className="contact-socials">
              {profile.github && <a href={profile.github} aria-label="GitHub"><Github /></a>}
              {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin /></a>}
              {profile.facebook && <a href={profile.facebook} aria-label="Facebook"><Facebook /></a>}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="portfolio-section content-wrap resume-section" id="resume">
        <div className="section-kicker"><span /> MY BACKGROUND</div>
        <h2>My Resume<span>.</span></h2>
        <p className="section-lead">A quick overview of my education, experience, and capabilities.</p>
        <div className="resume-layout">
          <button className="resume-preview-button" type="button" onClick={() => setSelectedAsset({ type: 'resume', title: 'My Resume' })} aria-label="Open full resume">
            <ResumePreview />
          </button>
          <div className="resume-summary">
            <ul>{[profile.role, ...whatIDo].map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            {profile.cv_path
              ? <a className="button-primary light" href={assetUrl(profile.cv_path)} download>Download Resume <Download size={15} /></a>
              : <a className="button-primary light" href={'mailto:' + profile.email}>Request Resume <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </section>

      <Footer />
      {selectedProject && <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />}
      {selectedAsset && <PortfolioAssetDetails asset={selectedAsset} onClose={() => setSelectedAsset(null)} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<PortfolioPage />);
