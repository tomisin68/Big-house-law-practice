import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth <= 1024;
    if (isMobile) return;

    const onMove = (e) => {
      gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
      gsap.to(ring.current, { x: e.clientX, y: e.clientY, duration: 0.35, ease: 'power2.out' });
    };

    const onEnterLink = () => {
      gsap.to(ring.current, { width: 56, height: 56, borderColor: '#E8A020', duration: 0.3 });
    };

    const onLeaveLink = () => {
      gsap.to(ring.current, { width: 36, height: 36, borderColor: '#E8A020', duration: 0.3 });
    };

    document.addEventListener('mousemove', onMove);

    const links = document.querySelectorAll('a, button, [role="button"]');
    links.forEach(l => {
      l.addEventListener('mouseenter', onEnterLink);
      l.addEventListener('mouseleave', onLeaveLink);
    });

    return () => {
      document.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
