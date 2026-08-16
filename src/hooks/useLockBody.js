import { useEffect } from 'react';

export default function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return;

    const lenis = window.lenis;
    if (lenis && typeof lenis.stop === 'function') {
      lenis.stop();
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      if (lenis && typeof lenis.start === 'function') {
        lenis.start();
      }
    };
  }, [locked]);
}
