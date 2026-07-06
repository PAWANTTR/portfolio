import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import SpiderWebBg from './SpiderWebBg';
import styles from './Hero.module.css';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const emblmRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const emblemOpacity = useTransform(scrollYProgress, [0, 0.9], [0.06, 0]);

  useEffect(() => {
    // Camera shake on entry
    if (emblmRef.current) {
      gsap.fromTo(emblmRef.current,
        { x: 0, y: 0 },
        { x: 0, y: 0, duration: 0.6, delay: 1.6, ease: 'elastic.out(1, 0.3)' }
      );
    }
  }, []);

  const roles = ['Spring Boot', 'Angular', 'Microservices', 'Cloud', 'Backend Systems'];

  return (
    <section id="hero" ref={containerRef} className={styles.hero}>
      {/* Animated Web Background */}
      <SpiderWebBg position="topLeft" size={700} opacity={0.05} />
      <SpiderWebBg position="bottomRight" size={600} opacity={0.04} />

      {/* Red ambient glow */}
      <div className={styles.ambientRed} />
      <div className={styles.ambientBlue} />

      {/* Rotating Giant Emblem */}
      <motion.div
        ref={emblmRef}
        className={styles.emblemBg}
        style={{ scale: emblemScale, opacity: emblemOpacity }}
      >
        <svg viewBox="0 0 200 200" fill="currentColor">
          <path d="M90,60 C80,50 70,40 40,50 C50,70 60,80 76,84 L84,100 L76,116 C60,120 50,130 40,150 C70,160 80,150 90,140 L96,120 L104,120 L110,140 C120,150 130,160 160,150 C150,130 140,120 124,116 L116,100 L124,84 C140,80 150,70 160,50 C130,40 120,50 110,60 L104,80 L96,80 Z M100,90 C105.52,90 110,94.48 110,100 C110,105.52 105.52,110 100,110 C94.48,110 90,105.52 90,100 C90,94.48 94.48,90 100,90 Z" />
        </svg>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className={styles.content}
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.div
          className={styles.overline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="section-label">Portfolio 2025</span>
        </motion.div>

        <motion.h1
          className={styles.name}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          PAWAN<br />
          <span className={styles.nameLine2}>PATLE</span>
        </motion.h1>

        <motion.div
          className={styles.titleRow}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.mainRole}>Java Full Stack Engineer</span>
        </motion.div>

        <motion.div
          className={styles.roles}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {roles.map((role, i) => (
            <motion.span
              key={role}
              className={styles.roleTag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1 + i * 0.08, duration: 0.4 }}
            >
              {role}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <a href="#projects" className="web-btn">
            View My Work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#contact" className="web-btn web-btn-outline">
            Let's Connect
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <div className={styles.scrollLine} />
          <span>Scroll</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
