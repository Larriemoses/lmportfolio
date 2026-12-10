import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X } from 'lucide-react';
import { experience, projects, writing } from './data';

const Scene = lazy(() => import('./Scene').then(module => ({ default: module.Scene })));

const socials = [
  ['GitHub', 'https://github.com/Larriemoses', Github],
  ['LinkedIn', 'https://www.linkedin.com/in/olarewajuadebulu', Linkedin],
  ['Email', 'mailto:larriemoses@gmail.com', Mail],
] as const;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) (entry.target as HTMLElement).dataset.visible = 'true';
    }), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-24% 0px -58%', threshold: [0, 0.2, 0.6] });
    ['top', 'work', 'about', 'writing', 'contact'].forEach(id => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? Math.min(1, window.scrollY / available) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return (
    <>
      <div className="grain" />
      <header className="nav">
        <a href="#top" className={activeSection === 'top' ? 'monogram active' : 'monogram'} aria-label="Olarewaju Adebulu, home">OA</a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {['work', 'about', 'writing', 'contact'].map(section => (
            <a
              key={section}
              href={`#${section}`}
              className={activeSection === section ? 'active' : undefined}
              aria-current={activeSection === section ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >{section[0].toUpperCase() + section.slice(1)}</a>
          ))}
        </nav>
        <div className="nav-status"><span /> Lagos · open to remote</div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <span className="nav-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      </header>

      <main id="top">
        <section className="hero">
          <Suspense fallback={<div className="scene scene-fallback" />}><Scene /></Suspense>
          <div className="hero-eyebrow" data-reveal>Product development · Automation · Technical communication</div>
          <div className="hero-copy">
            <h1 data-reveal>I build systems people can <em>use, trust and understand.</em></h1>
            <p data-reveal>Olarewaju Adebulu is a Lagos-based product developer and automation builder working across web products, operational workflows and clear technical narratives.</p>
            <div className="hero-actions" data-reveal>
              <a className="button primary" href="#work">Explore selected work</a>
              <a className="button quiet" href="mailto:larriemoses@gmail.com">Discuss a role <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="hero-index"><span>Selected portfolio</span><strong>2026</strong></div>
          <div className="scroll-note">Scroll to inspect <span /></div>
        </section>

        <section className="signal-strip" aria-label="Core capabilities">
          {['Full-stack product work', 'AI & CRM automation', 'Privacy-aware workflows', 'Technical writing', 'Editorial QA'].map(item => <span key={item}>{item}</span>)}
        </section>

        <section className="work-section" id="work">
          <div className="section-heading" data-reveal>
            <p className="kicker">Selected work</p>
            <h2>Built across code, operations and communication.</h2>
            <p>Products and systems are labeled by their real stage. Experimental work stays experimental. Delivered work links to evidence.</p>
          </div>
          <div className="project-stage">
            <div className={`project-visual ${projects[activeProject].tone}`}>
              <div className="project-orbit"><span /><span /><span /></div>
              <div className="project-number">{projects[activeProject].index}</div>
              <div className="project-visual-copy"><span>{projects[activeProject].state}</span><strong>{projects[activeProject].title}</strong></div>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <button className={activeProject === index ? 'project-row active' : 'project-row'} key={project.title} onMouseEnter={() => setActiveProject(index)} onFocus={() => setActiveProject(index)} onClick={() => setActiveProject(index)}>
                  <span>{project.index}</span><strong>{project.title}</strong><small>{project.state}</small><i>{project.year}</i>
                </button>
              ))}
            </div>
          </div>
          <article className="project-detail" data-reveal>
            <div><p className="kicker">Current selection</p><h3>{projects[activeProject].description}</h3></div>
            <div>
              <p>{projects[activeProject].detail}</p>
              <div className="tags">{projects[activeProject].stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="detail-links">
                <a href={projects[activeProject].href} target="_blank" rel="noreferrer">View evidence <ArrowUpRight size={16} /></a>
                {projects[activeProject].live && <a href={projects[activeProject].live} target="_blank" rel="noreferrer">View related live work <ArrowUpRight size={16} /></a>}
              </div>
            </div>
          </article>
        </section>

        <section className="about-section" id="about">
          <div className="about-intro" data-reveal><p className="kicker">How I work</p><h2>I move between the interface, the workflow behind it and the words that make it legible.</h2></div>
          <div className="principles">
            <article data-reveal><span>01</span><h3>Build for the real operation</h3><p>The interface is only one layer. I trace routing, handoffs, permissions and what happens when an integration fails.</p></article>
            <article data-reveal><span>02</span><h3>Keep judgment visible</h3><p>High-impact actions need clear approval boundaries. Drafting and sending are different system states.</p></article>
            <article data-reveal><span>03</span><h3>Explain the decision</h3><p>Technical work becomes useful when teams can understand the trade-off, test the result and maintain the workflow.</p></article>
          </div>
        </section>

        <section className="experience-section">
          <div className="section-heading compact" data-reveal><p className="kicker">Experience</p><h2>A multidisciplinary path, presented without inflated titles or timelines.</h2></div>
          <div className="timeline">{experience.map(([date, company, role, body]) => <article key={`${company}-${role}`} data-reveal><time>{date}</time><div><span>{company}</span><h3>{role}</h3><p>{body}</p></div></article>)}</div>
        </section>

        <section className="writing-section" id="writing">
          <div className="section-heading compact" data-reveal><p className="kicker">Selected writing</p><h2>Clear explanations for systems that are changing quickly.</h2></div>
          <div className="writing-list">{writing.map(([title, href], index) => <a href={href} target="_blank" rel="noreferrer" key={title} data-reveal><span>0{index + 1}</span><strong>{title}</strong><ArrowUpRight /></a>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-mark">OA</div><p className="kicker">Available for the right remote role</p>
          <h2>Bring me a product, workflow or technical story that needs to become clearer.</h2>
          <a className="contact-email" href="mailto:larriemoses@gmail.com">larriemoses@gmail.com <ArrowUpRight /></a>
          <div className="contact-meta"><span><MapPin size={17} /> Lagos, Nigeria · WAT</span><div>{socials.map(([label, href, Icon]) => <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={label}><Icon size={17} /> {label}</a>)}</div></div>
        </section>
      </main>
      <footer><span>© {new Date().getFullYear()} Olarewaju Adebulu</span><span>Designed around evidence, not hype.</span></footer>
    </>
  );
}

export default App;
