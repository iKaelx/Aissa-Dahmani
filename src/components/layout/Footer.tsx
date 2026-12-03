import { BrandIcon } from '@/components/ui/BrandIcon'
import { profile } from '@/data/profile'
export function Footer() {
  return <footer className="footer">
    <div className="footer-grid" aria-hidden="true" />
    <div className="container footer-inner">
      <div className="footer-main">
        <div className="footer-heading">
          <span className="footer-kicker mono"><i /> Available for select projects</span>
          <h2>Let’s make<br /><strong>it real.</strong></h2>
        </div>
        <div className="footer-action">
          <div className="footer-coordinate mono" aria-hidden="true">
            <span>36.7538° N</span>
            <span>3.0588° E</span>
          </div>
          <a className="footer-contact" href="#contact">
            <span className="footer-contact-label">
              <small className="mono">Start a project</small>
              <b>Talk with me</b>
            </span>
            <span className="footer-contact-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <a className="footer-brand" href="#top" aria-label="Back to top">
          <span className="footer-monogram">AD</span>
          <span>
            <b>{profile.name}</b>
            <small className="mono">AI & Software Developer</small>
          </span>
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-socials">
          <div className="social-row">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><BrandIcon brand="github" width={17} height={17} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BrandIcon brand="linkedin" width={17} height={17} /></a>
            <a href={profile.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><BrandIcon brand="instagram" width={17} height={17} /></a>
          </div>
          <a className="footer-location mono" href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-copyright mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed with intention</span>
      </div>
    </div>
  </footer>
}
