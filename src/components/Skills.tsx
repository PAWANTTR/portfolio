import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import styles from './Skills.module.css';

const skills = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'SQL'],
    color: 'red',
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Spring MVC', 'Hibernate/JPA', 'REST APIs', 'Microservices'],
    color: 'blue',
  },
  {
    category: 'Frontend',
    items: ['Angular', 'React', 'RxJS', 'HTML5', 'CSS3'],
    color: 'red',
  },
  {
    category: 'Data & Infra',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Apache Kafka', 'Elasticsearch'],
    color: 'blue',
  },
  {
    category: 'DevOps',
    items: ['Docker', 'Jenkins', 'Git', 'CI/CD', 'Maven'],
    color: 'red',
  },
  {
    category: 'Concepts',
    items: ['System Design', 'Design Patterns', 'Agile/Scrum', 'Code Review', 'Performance Tuning'],
    color: 'blue',
  },
];

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const colOffsets = [col1Y, col2Y, col3Y, col1Y, col2Y, col3Y];

  return (
    <section id="skills" className={styles.skills} ref={containerRef}>
      <div className={styles.bgGlow} />
      <div className="section-container">
        <div ref={ref}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Technical Arsenal
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Skills &<br />
            <span className="text-gradient-blue">Technologies</span>
          </motion.h2>

          <div className={styles.grid}>
            {skills.map((group, i) => (
              <motion.div
                key={group.category}
                className={`${styles.card} glass`}
                style={{ y: colOffsets[i % 3] }}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ scale: 1.02, borderColor: group.color === 'red' ? 'rgba(229,57,53,0.4)' : 'rgba(10,77,155,0.4)' }}
              >
                <div className={`${styles.cardTop} ${group.color === 'red' ? styles.topRed : styles.topBlue}`} />
                <h3 className={styles.category}>{group.category}</h3>
                <ul className={styles.items}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.item}>
                      <span className={`${styles.dot} ${group.color === 'red' ? styles.dotRed : styles.dotBlue}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
