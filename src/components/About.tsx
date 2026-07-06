import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  };

  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Built' },
    { value: '1', label: 'Enterprise Product' },
    { value: '∞', label: 'Lines of Code' },
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.glow} />
      <div className="section-container">
        <motion.div
          ref={ref}
          className={styles.grid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{ staggerChildren: 0.12 }}
        >
          <div className={styles.textCol}>
            <motion.div variants={variants} transition={{ duration: 0.7 }}>
              <p className="section-label">About Me</p>
            </motion.div>

            <motion.h2 className="section-title" variants={variants} transition={{ duration: 0.7, delay: 0.05 }}>
              Engineering<br />
              <span className="text-gradient-red">at Scale</span>
            </motion.h2>

            <motion.p className={styles.bio} variants={variants} transition={{ duration: 0.7, delay: 0.1 }}>
              I'm a Java Full Stack Developer specializing in high-throughput enterprise systems.
              With deep expertise in Spring Boot microservices and Angular, I build products that
              process millions of records without breaking a sweat.
            </motion.p>

            <motion.p className={styles.bio} variants={variants} transition={{ duration: 0.7, delay: 0.15 }}>
              Currently engineering core modules at <strong className={styles.highlight}>NCDEX e Markets Limited</strong>,
              optimizing real-time data pipelines and driving system performance improvements that translate
              directly to business impact.
            </motion.p>

            <motion.div className={styles.actions} variants={variants} transition={{ duration: 0.7, delay: 0.2 }}>
              <a href="#experience" className="web-btn">See Experience</a>
            </motion.div>
          </div>

          <div className={styles.rightCol}>
            <motion.div className={styles.statsGrid} variants={variants} transition={{ duration: 0.7, delay: 0.1 }}>
              {stats.map((stat) => (
                <div key={stat.label} className={`${styles.statCard} glass`}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {[
              { title: 'Backend Architecture', desc: 'Spring Boot · Microservices · Kafka · Redis · PostgreSQL', accent: 'red' },
              { title: 'Frontend Development', desc: 'Angular · React · TypeScript · RxJS', accent: 'blue' },
              { title: 'DevOps & Cloud', desc: 'Docker · Jenkins · CI/CD · AWS Fundamentals', accent: 'red' },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                className={`${styles.card} glass`}
                variants={variants}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
                whileHover={{ x: 8, borderColor: 'rgba(229, 57, 53, 0.4)' }}
              >
                <div className={`${styles.cardAccent} ${card.accent === 'red' ? styles.accentRed : styles.accentBlue}`} />
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
