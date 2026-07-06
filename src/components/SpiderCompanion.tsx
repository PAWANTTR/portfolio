import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import styles from './SpiderCompanion.module.css';

gsap.registerPlugin(ScrollTrigger);

type PathPoint = {
  x: string | number;
  y: string | number;
  rotate: number;
  scale: number;
  skewX?: number;
};

const desktopPath: Record<string, PathPoint[]> = {
  hero: [
    { x: '-14vw', y: '16vh', rotate: -34, scale: 0.92 },
    { x: '18vw', y: '9vh', rotate: 22, scale: 1 },
    { x: '68vw', y: '18vh', rotate: -14, scale: 1.08 },
    { x: '102vw', y: '43vh', rotate: 36, scale: 0.96 },
  ],
  about: [
    { x: '94vw', y: '10vh', rotate: 90, scale: 0.88 },
    { x: '90vw', y: '48vh', rotate: 88, scale: 0.94 },
    { x: '82vw', y: '78vh', rotate: 132, scale: 0.86 },
    { x: '68vw', y: '84vh', rotate: 182, scale: 0.9 },
  ],
  skills: [
    { x: '9vw', y: '6vh', rotate: 180, scale: 0.78 },
    { x: '28vw', y: '8vh', rotate: 176, scale: 0.82 },
    { x: '58vw', y: '9vh', rotate: 188, scale: 0.82 },
    { x: '86vw', y: '12vh', rotate: 164, scale: 0.76 },
  ],
  experience: [
    { x: '10vw', y: '76vh', rotate: -12, scale: 0.88 },
    { x: '18vw', y: '48vh', rotate: -86, scale: 0.86 },
    { x: '12vw', y: '17vh', rotate: -92, scale: 0.9 },
    { x: '22vw', y: '7vh', rotate: -18, scale: 0.82 },
  ],
  projects: [
    { x: '-10vw', y: '66vh', rotate: -24, scale: 0.9 },
    { x: '24vw', y: '48vh', rotate: 28, scale: 0.98, skewX: -6 },
    { x: '58vw', y: '32vh', rotate: 378, scale: 0.94 },
    { x: '91vw', y: '20vh', rotate: 28, scale: 0.86 },
  ],
  contact: [
    { x: '78vw', y: '-4vh', rotate: 180, scale: 0.86 },
    { x: '72vw', y: '27vh', rotate: 184, scale: 0.9 },
    { x: '62vw', y: '44vh', rotate: 170, scale: 0.86 },
    { x: '108vw', y: '24vh', rotate: 38, scale: 0.78 },
  ],
};

const mobilePath: Record<string, PathPoint[]> = {
  hero: [
    { x: '-22vw', y: '12vh', rotate: -28, scale: 0.72 },
    { x: '32vw', y: '8vh', rotate: 18, scale: 0.78 },
    { x: '112vw', y: '26vh', rotate: 34, scale: 0.72 },
  ],
  about: [
    { x: '90vw', y: '8vh', rotate: 92, scale: 0.68 },
    { x: '88vw', y: '46vh', rotate: 88, scale: 0.72 },
    { x: '82vw', y: '80vh', rotate: 128, scale: 0.68 },
  ],
  skills: [
    { x: '6vw', y: '7vh', rotate: 180, scale: 0.62 },
    { x: '42vw', y: '6vh', rotate: 174, scale: 0.66 },
    { x: '92vw', y: '9vh', rotate: 168, scale: 0.62 },
  ],
  experience: [
    { x: '6vw', y: '78vh', rotate: -10, scale: 0.66 },
    { x: '8vw', y: '40vh', rotate: -92, scale: 0.66 },
    { x: '13vw', y: '12vh', rotate: -30, scale: 0.62 },
  ],
  projects: [
    { x: '-16vw', y: '75vh', rotate: -18, scale: 0.66 },
    { x: '48vw', y: '18vh', rotate: 350, scale: 0.68 },
    { x: '112vw', y: '32vh', rotate: 24, scale: 0.62 },
  ],
  contact: [
    { x: '72vw', y: '-7vh', rotate: 180, scale: 0.66 },
    { x: '64vw', y: '24vh', rotate: 184, scale: 0.7 },
    { x: '108vw', y: '20vh', rotate: 30, scale: 0.62 },
  ],
};

const poseBySection: Record<string, string> = {
  hero: 'swing',
  about: 'crawlSide',
  skills: 'crawlTop',
  experience: 'climb',
  projects: 'flip',
  contact: 'hang',
};

const SpiderCompanion = () => {
  const layerRef = useRef<HTMLDivElement>(null);
  const actorRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<SVGLineElement>(null);
  const webGhostRef = useRef<SVGPathElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyeRef = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    if (!layerRef.current || !actorRef.current) return undefined;

    const ctx = gsap.context(() => {
      const actor = actorRef.current!;
      const web = webRef.current!;
      const webGhost = webGhostRef.current!;
      const dust = dustRef.current!;
      const head = headRef.current!;
      const eyes = eyeRef.current!;
      const mm = gsap.matchMedia();

      gsap.set(actor, { x: '-18vw', y: '12vh', rotate: -30, transformOrigin: '50% 10%' });
      gsap.set(web, { attr: { x1: 0, y1: 0, x2: 0, y2: 130 }, opacity: 0 });
      gsap.set(webGhost, { opacity: 0, strokeDasharray: '10 12' });

      const lookAtPointer = (event: PointerEvent) => {
        const rect = actor.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const rotate = gsap.utils.clamp(-10, 10, dx / 38);
        const lift = gsap.utils.clamp(-5, 5, dy / 70);

        gsap.to(head, { rotate, y: lift, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(eyes, { x: rotate * 0.12, y: lift * 0.2, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      };

      window.addEventListener('pointermove', lookAtPointer, { passive: true });

      const buildSection = (sectionId: string, path: PathPoint[]) => {
        const section = document.getElementById(sectionId);
        if (!section) return;

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
            onEnter: () => actor.setAttribute('data-pose', poseBySection[sectionId]),
            onEnterBack: () => actor.setAttribute('data-pose', poseBySection[sectionId]),
            onUpdate: (self) => {
              actor.setAttribute('data-direction', self.direction > 0 ? 'down' : 'up');
              gsap.to(web, {
                opacity: sectionId === 'skills' || sectionId === 'contact' || sectionId === 'hero' ? 0.75 : 0.2,
                duration: 0.15,
                overwrite: 'auto',
              });
            },
          },
        });

        tl.to(actor, {
          keyframes: path.map((point) => ({
            x: point.x,
            y: point.y,
            rotate: point.rotate,
            scale: point.scale,
            skewX: point.skewX ?? 0,
            filter: sectionId === 'projects'
              ? 'drop-shadow(0 0 22px rgba(229,57,53,.62)) blur(0.45px)'
              : 'drop-shadow(0 0 18px rgba(229,57,53,.56)) blur(0px)',
          })),
        }, 0);

        tl.to(web, {
          attr: {
            x1: sectionId === 'about' ? '96%' : sectionId === 'experience' ? '12%' : sectionId === 'contact' ? '76%' : '50%',
            y1: sectionId === 'skills' || sectionId === 'contact' ? '-8%' : '-4%',
            x2: sectionId === 'about' ? '90%' : sectionId === 'experience' ? '17%' : sectionId === 'contact' ? '72%' : '55%',
            y2: sectionId === 'about' ? '70%' : sectionId === 'experience' ? '22%' : sectionId === 'projects' ? '34%' : '20%',
          },
        }, 0);

        tl.to(webGhost, {
          attr: {
            d: sectionId === 'projects'
              ? 'M 2 74 C 130 10, 230 108, 360 34'
              : sectionId === 'hero'
                ? 'M 4 32 C 96 0, 228 6, 360 58'
                : 'M 20 90 C 128 40, 238 48, 350 18',
          },
          opacity: sectionId === 'projects' || sectionId === 'hero' ? 0.55 : 0.18,
        }, 0);

        if (sectionId === 'projects') {
          tl.fromTo(dust, { autoAlpha: 0, scale: 0.5, x: '42vw', y: '72vh' }, {
            autoAlpha: 1,
            scale: 1.4,
            duration: 0.08,
            yoyo: true,
            repeat: 1,
          }, 0.72);
        }
      };

      const buildAll = (pathMap: Record<string, PathPoint[]>) => {
        Object.entries(pathMap).forEach(([sectionId, path]) => buildSection(sectionId, path));
      };

      mm.add('(min-width: 769px)', () => buildAll(desktopPath));
      mm.add('(max-width: 768px)', () => buildAll(mobilePath));

      return () => {
        window.removeEventListener('pointermove', lookAtPointer);
        mm.revert();
      };
    }, layerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true">
      <svg className={styles.webLayer} viewBox="0 0 100 100" preserveAspectRatio="none">
        <line ref={webRef} className={styles.primaryWeb} />
      </svg>

      <svg className={styles.webGhost} viewBox="0 0 380 130">
        <path ref={webGhostRef} className={styles.swingTrace} d="M 4 32 C 96 0, 228 6, 360 58" />
      </svg>

      <div className={styles.particleField}>
        {Array.from({ length: 13 }, (_, index) => (
          <span key={index} style={{ '--i': index } as CSSProperties} />
        ))}
      </div>

      <div ref={dustRef} className={styles.dust}>
        <span />
        <span />
        <span />
      </div>

      <div ref={actorRef} className={styles.actor} data-pose="swing" data-direction="down">
        <span className={styles.motionBlur} />
        <svg className={styles.figure} viewBox="0 0 96 118" fill="none">
          <g className={styles.webRig}>
            <line x1="48" y1="-82" x2="48" y2="24" />
            <circle cx="48" cy="24" r="2.4" />
          </g>

          <g className={styles.leftArm}>
            <path d="M34 48 C18 42 14 30 10 18" />
            <path d="M10 18 C18 16 25 20 30 26" />
          </g>
          <g className={styles.rightArm}>
            <path d="M62 47 C77 39 85 27 88 16" />
            <path d="M88 16 C79 15 72 18 67 24" />
          </g>

          <g className={styles.leftLeg}>
            <path d="M42 76 C33 88 25 96 16 104" />
            <path d="M16 104 C24 106 31 104 37 98" />
          </g>
          <g className={styles.rightLeg}>
            <path d="M55 76 C66 86 75 95 84 105" />
            <path d="M84 105 C76 108 68 105 63 99" />
          </g>

          <ellipse className={styles.torso} cx="48" cy="58" rx="16" ry="25" />
          <path className={styles.bluePanel} d="M37 58 C39 74 43 83 48 86 C54 82 58 72 59 58 C54 62 43 62 37 58Z" />
          <path className={styles.emblem} d="M43 54 L46 49 L48 54 L50 49 L53 54 L49 59 L48 64 L47 59 Z" />

          <g ref={headRef} className={styles.head}>
            <path d="M31 34 C31 20 38 12 48 12 C58 12 65 20 65 34 C65 45 58 52 48 52 C38 52 31 45 31 34Z" />
            <g ref={eyeRef}>
              <path className={styles.eye} d="M39 33 C34 29 33 25 35 22 C42 24 45 28 45 33 C43 35 41 35 39 33Z" />
              <path className={styles.eye} d="M57 33 C62 29 63 25 61 22 C54 24 51 28 51 33 C53 35 55 35 57 33Z" />
            </g>
            <path className={styles.maskLine} d="M48 15 L48 51 M34 34 H62 M38 20 C42 28 42 42 36 48 M58 20 C54 28 54 42 60 48" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default SpiderCompanion;
