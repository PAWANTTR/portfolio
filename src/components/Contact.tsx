import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Contact.module.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 }); // once:false so it replays on revisit

  const socials = [
    { label: 'LinkedIn', href: '#', icon: 'LI' },
    { label: 'GitHub', href: '#', icon: 'GH' },
    { label: 'LeetCode', href: '#', icon: 'LC' },
    { label: 'Email', href: 'mailto:patlepawan84@gmail.com', icon: '✉' },
  ];

  return (
    <footer id="contact" className={styles.contact}>
      {/* Giant background web */}
      <div className={styles.bgWeb} aria-hidden="true">
        <svg viewBox="0 0 800 800" fill="none">
          {Array.from({ length: 16 }, (_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            return (
              <line
                key={i}
                x1="400" y1="400"
                x2={400 + Math.cos(angle) * 400}
                y2={400 + Math.sin(angle) * 400}
                stroke="white" strokeWidth="1"
              />
            );
          })}
          {[60, 130, 200, 280, 360].map(r => (
            <polygon
              key={r}
              points={Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return `${400 + Math.cos(a) * r},${400 + Math.sin(a) * r}`;
              }).join(' ')}
              fill="none" stroke="white" strokeWidth="0.8"
            />
          ))}
        </svg>
      </div>

      {/* Ambient glows */}
      <div className={styles.ambientRed} />
      <div className={styles.ambientBlue} />

      {/* Fog particles layer */}
      <div className={styles.fogLayer} />

      {/* Spider-Man dropping from top */}
      <motion.div
        className={styles.spiderMan}
        initial={{ y: -200, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: -200, opacity: 0 }}
        transition={{ type: 'spring', damping: 12, stiffness: 60, delay: 0.5 }}
      >
        {/* Thread from top */}
        <motion.div
          className={styles.thread}
          animate={{ scaleY: [1, 1.05, 1], rotateZ: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        />
        {/* Spider-Man figure, upside down */}
        <motion.div
          className={styles.spiderFigure}
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: 0.3 }}
        >
          <svg viewBox="0 0 60 80" fill="none" width="60" height="80">
            {/* Head */}
            <circle cx="30" cy="55" r="10" fill="#E53935"/>
            {/* Eyes */}
            <ellipse cx="26" cy="55" rx="3.5" ry="3" fill="white" opacity="0.9"/>
            <ellipse cx="34" cy="55" rx="3.5" ry="3" fill="white" opacity="0.9"/>
            {/* Body */}
            <ellipse cx="30" cy="38" rx="10" ry="14" fill="#E53935"/>
            {/* Chest emblem */}
            <path d="M27,36 L29,32 L30,36 L31,32 L33,36 L30,40 Z" fill="#0A0A0A" opacity="0.7"/>
            {/* Arms */}
            <line x1="20" y1="40" x2="5" y2="32" stroke="#B71C1C" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="40" y1="40" x2="55" y2="32" stroke="#B71C1C" strokeWidth="3.5" strokeLinecap="round"/>
            {/* Legs up (since upside down) */}
            <line x1="25" y1="26" x2="18" y2="12" stroke="#0A4D9B" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="35" y1="26" x2="42" y2="12" stroke="#0A4D9B" strokeWidth="3.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </motion.div>

      <div className="section-container">
        <div ref={ref} className={styles.content}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Get In Touch
          </motion.p>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            LET'S BUILD<br />
            <span className="text-gradient-red">SOMETHING</span><br />
            AMAZING
          </motion.h2>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Currently open to new opportunities. Whether it's an enterprise challenge, 
            a startup idea, or just want to talk tech — I'm here.
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <a href="mailto:patlepawan84@gmail.com" className="web-btn">
              Send a Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 8L12 13L21 8M3 8V18C3 19.1 3.9 20 5 20H19C20.1 20 21 19.1 21 18V8M3 8C3 6.9 3.9 6 5 6H19C20.1 6 21 6.9 21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="tel:+917020974920" className="web-btn web-btn-outline">
              +91 70209 74920
            </a>
          </motion.div>

          {/* Social Icons hanging on threads */}
          <motion.div
            className={styles.socials}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {socials.map((s) => (
              <motion.div key={s.label} className={styles.socialWrap}>
                <div className={styles.socialThread} />
                <motion.a
                  href={s.href}
                  className={`${styles.socialIcon} glass`}
                  whileHover={{ rotate: [-5, 5, -3, 3, 0], scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  aria-label={s.label}
                  title={s.label}
                >
                  <span>{s.icon}</span>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Footer bar */}
        <div className={styles.footerBar}>
          <div className={styles.emblemWatermark}>
            <svg viewBox="0 0 200 200" fill="currentColor" width="100%" height="100%">
              <path d="M90,60 C80,50 70,40 40,50 C50,70 60,80 76,84 L84,100 L76,116 C60,120 50,130 40,150 C70,160 80,150 90,140 L96,120 L104,120 L110,140 C120,150 130,160 160,150 C150,130 140,120 124,116 L116,100 L124,84 C140,80 150,70 160,50 C130,40 120,50 110,60 L104,80 L96,80 Z" />
            </svg>
          </div>
          <p className={styles.quote}>
            "With Great Code Comes Great Responsibility."
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Pawan Patle. Designed & Engineered with ♥
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
