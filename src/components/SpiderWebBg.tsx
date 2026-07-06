import styles from './SpiderWebBg.module.css';

interface SpiderWebBgProps {
  position?: 'topLeft' | 'bottomRight' | 'topRight' | 'bottomLeft';
  size?: number;
  opacity?: number;
}

const SpiderWebBg = ({ position = 'topLeft', size = 600, opacity = 0.05 }: SpiderWebBgProps) => {
  const numRings = 7;
  const numSpokes = 16;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2;

  const spokes = Array.from({ length: numSpokes }, (_, i) => {
    const angle = (i / numSpokes) * Math.PI * 2;
    return {
      x1: cx,
      y1: cy,
      x2: cx + Math.cos(angle) * maxR,
      y2: cy + Math.sin(angle) * maxR,
    };
  });

  const rings = Array.from({ length: numRings }, (_, i) => {
    const r = ((i + 1) / numRings) * maxR;
    const points = Array.from({ length: numSpokes }, (_, j) => {
      const angle = (j / numSpokes) * Math.PI * 2;
      return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
    }).join(' ');
    return points;
  });

  return (
    <div className={`${styles.webContainer} ${styles[position]}`} style={{ width: size, height: size }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        style={{ opacity }}
        className={styles.webSvg}
      >
        {spokes.map((s, i) => (
          <line
            key={`spoke-${i}`}
            x1={s.x1} y1={s.y1}
            x2={s.x2} y2={s.y2}
            stroke="white"
            strokeWidth="0.8"
          />
        ))}
        {rings.map((pts, i) => (
          <polygon
            key={`ring-${i}`}
            points={pts}
            fill="none"
            stroke="white"
            strokeWidth="0.8"
          />
        ))}
      </svg>
    </div>
  );
};

export default SpiderWebBg;
