import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks, site } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/scroll';
import ThemeToggle from '../ui/ThemeToggle';
import './Navbar.css';

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome ? sectionIds : []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll + allow Escape while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Close the menu if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goTo = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (isHome) scrollToSection(id);
    else navigate(`/#${id}`);
  };

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <Link to="/" className="navbar__brand" onClick={(e) => goTo(e, 'home')} aria-label={`${site.brand} — home`}>
          {site.brand}<span className="accent">.</span>
          <span className="navbar__brand-meta mono">SE / 2026</span>
        </Link>

        <ul className="navbar__links">
          {navLinks.map((link, i) => {
            const isActive = isHome && active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={(e) => goTo(e, link.id)}
                  className={`navbar__link mono ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="navbar__link-num">0{i + 1}.</span> {link.label}
                  {isActive && <motion.span layoutId="nav-indicator" className="navbar__indicator" />}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="navbar__actions">
          <ThemeToggle />
          <a href="/#contact" onClick={(e) => goTo(e, 'contact')} className="btn btn--primary navbar__cta">
            <span>Let's Talk</span>
          </a>
          <button
            type="button"
            className="navbar__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                >
                  <a href={`/#${link.id}`} onClick={(e) => goTo(e, link.id)} className="mobile-menu__link">
                    <span className="mono accent">0{i + 1}</span>
                    {link.label}
                    <ArrowUpRight size={22} />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mobile-menu__footer container mono">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
