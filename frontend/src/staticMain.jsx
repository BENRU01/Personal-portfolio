import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { portfolioData } from './portfolioData.js';
import './tailwind.css';
import '../styles.css';

const assetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('/') || /^https?:\/\//i.test(path)) return path;
  return '/' + path;
};

function ContactForm({ email }) {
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
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    setNotice('Opening your email app…');
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input name="name" placeholder="Your name" required maxLength="120" />
      <input name="email" type="email" placeholder="Email address" required />
      <input name="subject" placeholder="Subject" />
      <textarea name="message" placeholder="How can I help?" required maxLength="5000" />
      <button className="button button-green">Send message <ArrowUpRight size={15} /></button>
      {notice && <p role="status">{notice}</p>}
    </form>
  );
}

function ProjectCard({ project }) {
  const cover = (
    <div className={'project-cover cover-' + (project.theme || 'olive')}>
      {project.cover_path
        ? <img className="cover-photo" src={assetUrl(project.cover_path)} alt="" />
        : <div className="cover-shape" aria-hidden="true" />}
      <div className="cover-poster">
        <span className="poster-mark">✳</span>
        <span className="poster-title">{project.title}</span>
        <span className="poster-caption">{project.category_name || project.category || 'Selected work'}</span>
      </div>
      <span className="cover-tag">{project.category_name || project.category || 'Project'}</span>
    </div>
  );
  const details = (
    <div className="project-meta">
      <div>
        <h3>{project.title}</h3>
        <p>{project.category_name || project.category}{project.description ? ' · ' + project.description : ''}</p>
      </div>
      {project.year && <span className="project-year">{project.year}</span>}
    </div>
  );

  return (
    <article className="project-card">
      {project.project_url
        ? <a href={project.project_url} target="_blank" rel="noreferrer">{cover}{details}</a>
        : <>{cover}{details}</>}
    </article>
  );
}

function Portfolio() {
  const { profile, skills, education, experience, projects, gallery } = portfolioData;
  const [query, setQuery] = useState('');
  const visibleProjects = projects.filter((project) => {
    const searchable = [project.title, project.description, project.category_name, project.category]
      .filter(Boolean).join(' ').toLowerCase();
    return searchable.includes(query.toLowerCase());
  });
  const hasExperience = experience.length > 0;

  return (
    <main className="guest-app">
      <div className="shell">
        <header className="site-header">
          <a className="brand" href="#top"><span className="brand-mark">✳</span>{profile.name}</a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            {projects.length > 0 && <a href="#work">Work</a>}
            {gallery.length > 0 && <a href="#gallery">Gallery</a>}
            {hasExperience && <a href="#experience">Experience</a>}
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <a className="button button-small" href={'mailto:' + profile.email}>Let’s talk <ArrowUpRight size={14} /></a>
          </div>
        </header>

        <section id="top" className="hero">
          <div>
            <span className="available"><span className="available-dot" />Open to opportunities</span>
            <h1>Good ideas,<br />made <em>real.</em></h1>
            <p className="hero-copy">{profile.intro}</p>
            <div className="hero-actions">
              {projects.length > 0 && <a className="button" href="#work">Explore my work <ArrowDown size={15} /></a>}
              <a className="button button-light" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
            </div>
            <p className="hero-note">{profile.role} · {profile.location}</p>
            {profile.photo_path && <img className="profile-photo" src={assetUrl(profile.photo_path)} alt={profile.name} />}
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="art-card">
              <div className="art-card-top">Selected studies</div>
              <div className="art-sun" />
              <div className="art-shape" />
              <div className="art-line" />
              <div className="art-card-bottom">Ideas into<br />something good.</div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="about-layout">
            <div>
              <p className="eyebrow">About me</p>
              <h2>Curious by nature.<br />Thoughtful by design.</h2>
              <p>{profile.location} · {profile.email}</p>
            </div>
            <div>
              <p className="about-copy">{profile.intro}</p>
              {skills.length > 0 && (
                <div className="skills-wrap">
                  {skills.map((skill) => <span className="skill-chip" key={skill.id || skill.name}>{skill.name}</span>)}
                </div>
              )}
            </div>
          </div>
        </section>

        {education.length > 0 && (
          <section className="section">
            <p className="eyebrow">Education</p>
            <h2>Learning &amp; growth.</h2>
            <div className="experience-list">
              {education.map((item) => (
                <article className="experience-item" key={item.id || item.school}>
                  <span className="experience-date">{item.dates}</span>
                  <div><h3>{item.degree} {item.field}</h3><p>{item.school} · {item.description}</p></div>
                </article>
              ))}
            </div>
          </section>
        )}

        {hasExperience && (
          <section className="section" id="experience">
            <p className="eyebrow">Experience</p>
            <h2>Where I’ve been.</h2>
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-item" key={item.id || item.role}>
                  <span className="experience-date">{item.dates}</span>
                  <div><h3>{item.role}</h3><p>{item.company} · {item.description}</p></div>
                  <span className="experience-location">{item.location}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="section" id="work">
            <div className="section-heading">
              <div><p className="eyebrow">Selected projects</p><h2>Things I’ve made.</h2></div>
            </div>
            <input className="project-search" type="search" placeholder="Search projects and categories" value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className="project-grid">{visibleProjects.map((project) => <ProjectCard key={project.id || project.title} project={project} />)}</div>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="section" id="gallery">
            <p className="eyebrow">Creative work gallery</p>
            <h2>Selected details.</h2>
            <div className="project-grid">
              {gallery.map((item) => (
                <figure className="project-card" key={item.id || item.title}>
                  <img className="gallery-image" src={assetUrl(item.image_path)} alt={item.title} />
                  <figcaption>{item.title}{item.caption ? ' · ' + item.caption : ''}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section" id="contact">
          <div className="contact-panel">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let’s make<br />something matter.</h2>
              <p>{profile.email} · {profile.location}</p>
              {profile.cv_path && <a className="button button-light mt-4" href={assetUrl(profile.cv_path)} download>Download CV <ArrowDown size={14} /></a>}
              <ContactForm email={profile.email} />
            </div>
            <a className="button button-green" href={'mailto:' + profile.email}><Mail size={16} />{profile.email}</a>
          </div>
        </section>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="footer-links">
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
            {profile.instagram && <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>}
          </span>
        </footer>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Portfolio />);
