import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      y = 60,
      opacity = 0,
      duration = 1,
      delay = 0,
      stagger = 0,
      selector = null,
    } = options;

    const targets = selector ? el.querySelectorAll(selector) : el;

    gsap.fromTo(
      targets,
      { y, opacity },
      {
        y: 0,
        opacity: 1,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return ref;
}

export function useSplitTextReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const text = el.innerText;
    const words = text.split(' ');
    el.innerHTML = words
      .map(w => `<span style="display:inline-block;overflow:hidden;"><span style="display:inline-block;">${w}</span></span>`)
      .join(' ');

    const spans = el.querySelectorAll('span > span');

    gsap.fromTo(
      spans,
      { y: '110%' },
      {
        y: '0%',
        duration: 1.1,
        stagger: 0.05,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return ref;
}
