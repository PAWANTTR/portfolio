import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Cursor.module.css';

const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className={`${styles.cursor} ${isHovering ? styles.hovering : ''}`}
      animate={{
        x: mousePosition.x - (isHovering ? 20 : 10),
        y: mousePosition.y - (isHovering ? 20 : 10),
      }}
      transition={{
        type: 'spring',
        damping: 30,
        stiffness: 300,
        mass: 0.1
      }}
    >
      <div className={styles.spiderIcon}>
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M45,30 C40,25 35,20 20,25 C25,35 30,40 38,42 L42,50 L38,58 C30,60 25,65 20,75 C35,80 40,75 45,70 L48,60 L52,60 L55,70 C60,75 65,80 80,75 C75,65 70,60 62,58 L58,50 L62,42 C70,40 75,35 80,25 C65,20 60,25 55,30 L52,40 L48,40 Z M50,45 C52.76,45 55,47.24 55,50 C55,52.76 52.76,55 50,55 C47.24,55 45,52.76 45,50 C45,47.24 47.24,45 50,45 Z" />
        </svg>
      </div>
    </motion.div>
  );
};

export default Cursor;
