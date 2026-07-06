import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 60);
  });

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        entries => { if (entries[0].isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
  ];

  return (
    <motion.nav
      className={styles.navbar}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`${styles.inner} ${scrolled ? styles.scrolled : ''}`}>
        {/* Logo */}
        <a href="#hero" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg viewBox="0 0 40 40" fill="currentColor">
              <path d="M18,12 C16,10 14,8 8,10 C10,14 12,16 15.2,16.8 L16.8,20 L15.2,23.2 C12,24 10,26 8,30 C14,32 16,30 18,28 L19.2,24 L20.8,24 L22,28 C24,30 26,32 32,30 C30,26 28,24 24.8,23.2 L23.2,20 L24.8,16.8 C28,16 30,14 32,10 C26,8 24,10 22,12 L20.8,16 L19.2,16 Z M20,18 C21.1,18 22,18.9 22,20 C22,21.1 21.1,22 20,22 C18.9,22 18,21.1 18,20 C18,18.9 18.9,18 20,18 Z" />
            </svg>
          </div>
          <span>PP</span>
        </a>

        {/* Links */}
        <ul className={styles.links}>
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`${styles.link} ${activeSection === link.href.slice(1) ? styles.linkActive : ''}`}
              >
                {link.label}
                <span className={styles.linkUnderline} />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="web-btn" style={{ padding: '0.6rem 1.5rem', fontSize: '0.875rem' }}>
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
