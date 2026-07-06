import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Projects.module.css';

const projectsData = [
  {
    title: 'NeML Trading Platform',
    category: 'Enterprise · Fintech',
    description:
      'Core engine for NCDEX e-Markets commodity trading platform processing millions of daily transactions. Features real-time order matching, risk management, and settlement modules.',
    tech: ['Java', 'Spring Boot', 'Angular', 'Kafka', 'PostgreSQL', 'Redis'],
    color: 'red',
    featured: true,
  },
  {
    title: 'Real-Time Data Pipeline',
    category: 'Backend · Infrastructure',
    description:
      'High-throughput event-streaming pipeline using Apache Kafka that processes commodity price feeds in real-time with 99.9% uptime SLA.',
    tech: ['Kafka', 'Spring Boot', 'Redis', 'Docker', 'Jenkins'],
    color: 'blue',
    featured: false,
  },
  {
    title: 'Microservices Migration',
    category: 'Architecture · DevOps',
    description:
      'Led end-to-end migration of a legacy monolith to a 12-service microservices architecture, reducing deployment time by 70% and improving system fault isolation.',
    tech: ['Spring Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'API Gateway'],
    color: 'red',
    featured: false,
  },
  {
    title: 'Angular Dashboard Suite',
    category: 'Frontend · UI/UX',
    description:
      'Real-time analytics dashboard with WebSocket integration, RxJS state management, and interactive charts for visualizing commodity market data.',
    tech: ['Angular', 'TypeScript', 'RxJS', 'WebSocket', 'Chart.js'],
    color: 'blue',
    featured: false,
  },
];

interface ProjectCardProps {
  project: typeof projectsData[0];
  index: number;
  isInView: boolean;
}

const ProjectCard = ({ project, index, isInView }: ProjectCardProps) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * 10, y: (x - 0.5) * -10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      className={`${styles.card} ${project.featured ? styles.featured : ''} glass`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Glow border effect on hover */}
      <div className={`${styles.borderGlow} ${project.color === 'red' ? styles.glowRed : styles.glowBlue}`} />

      {/* Category */}
      <div className={styles.category}>
        <span className={`${styles.dot} ${project.color === 'red' ? styles.dotRed : styles.dotBlue}`} />
        {project.category}
      </div>

      {/* Title */}
      <h3 className={styles.title}>{project.title}</h3>

      {/* Description */}
      <p className={styles.description}>{project.description}</p>

      {/* Tech stack */}
      <div className={styles.techStack}>
        {project.tech.map(t => (
          <span key={t} className={styles.techTag}>{t}</span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.glow1} />
      <div className={styles.glow2} />
      <div className="section-container">
        <div ref={ref}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Work
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            Featured<br />
            <span className="text-gradient-red">Projects</span>
          </motion.h2>

          <div className={styles.grid}>
            {projectsData.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
