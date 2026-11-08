import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { navLinks, site } from '../../config/site';
import { scrollToSection } from '../../utils/scroll';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/BrandIcons';
import './Footer.css';

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goTo = (e, id) => {
    e.preventDefault();
    if (pathname === '/') scrollToSection(id);
    else navigate(`/#${id}`);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <Link to="/" className="footer__brand">{site.brand}<span className="accent">.</span></Link>
            <p className="footer__title">Software Engineer · Full-Stack Developer · AI Enthusiast</p>
            <p className="footer__tagline">{site.tagline}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="footer__links mono">
              {navLinks.map((l) => (
                <li key={l.id}><a href={`/#${l.id}`} onClick={(e) => goTo(e, l.id)}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer__social">
            <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsappIcon /></a>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent('Portfolio inquiry')}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>

        <div className="footer__bottom mono">
          <span>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="footer__top-btn">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
