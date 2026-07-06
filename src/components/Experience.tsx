import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'NCDEX e Markets Limited',
    location: 'Mumbai, India',
    period: 'Jan 2023 – Present',
    type: 'Full-Time',
    points: [
      'Engineered high-performance Java Spring Boot microservices handling millions of records daily with optimized database interactions, reducing API response time by 40%.',
      'Built real-time data pipeline integrating Apache Kafka and Redis caching, achieving 99.9% uptime for mission-critical financial reporting.',
      'Developed dynamic Angular front-end modules with RxJS for real-time updates, enhancing user experience across 5,000+ active users.',
      'Led migration from monolithic architecture to microservices, improving system scalability and maintainability by 60%.',
      'Implemented comprehensive REST API documentation with Swagger/OpenAPI, cutting onboarding time for new team members by 3 weeks.',
    ],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="experience" className={styles.experience}>
      <SpiderWebBg />
      <div className={styles.glow} />
      <div className="section-container">
        <div ref={ref}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Career
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Work<br />
            <span className="text-gradient-red">Experience</span>
          </motion.h2>

          <div className={styles.timeline}>
            {/* Web rope line */}
            <motion.div
              className={styles.line}
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                className={styles.item}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              >
                {/* Web node */}
                <motion.div
                  className={styles.node}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.4 + i * 0.15 }}
                />

                <div className={`${styles.card} glass`}>
                  {/* Header */}
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.role}>{exp.role}</h3>
                      <p className={styles.company}>{exp.company} · {exp.location}</p>
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.period}>{exp.period}</span>
                      <span className={styles.badge}>{exp.type}</span>
                    </div>
                  </div>

                  {/* Points */}
                  <ul className={styles.points}>
                    {exp.points.map((point, j) => (
                      <motion.li
                        key={j}
                        className={styles.point}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.5 + i * 0.15 + j * 0.07 }}
                      >
                        <span className={styles.bullet} />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Inline mini web for the section background
const SpiderWebBg = () => (
  <div style={{ position: 'absolute', top: 0, right: 0, opacity: 0.04, pointerEvents: 'none', zIndex: 0 }}>
    <svg width="500" height="500" viewBox="0 0 500 500">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return <line key={i} x1="250" y1="250" x2={250 + Math.cos(angle) * 250} y2={250 + Math.sin(angle) * 250} stroke="white" strokeWidth="1"/>;
      })}
      {[50,100,150,200,250].map(r => (
        <polygon key={r} points={Array.from({length:12},(_,i)=>{const a=(i/12)*Math.PI*2;return `${250+Math.cos(a)*r},${250+Math.sin(a)*r}`;}).join(' ')} fill="none" stroke="white" strokeWidth="0.8"/>
      ))}
    </svg>
  </div>
);

export default Experience;
