import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal
 * Returns a ref to attach to an element, and a boolean `isVisible`
 * that flips to true once the element scrolls into view.
 *
 * @param {Object} options
 * @param {number} options.threshold - fraction of element visible to trigger (0-1)
 * @param {string} options.rootMargin - grows/shrinks the viewport box used for detection
 * @param {boolean} options.once - if true, stays visible after first reveal (default true)
 */
export default function useScrollReveal({
  threshold = 0.15,
  rootMargin = '0px 0px -80px 0px',
  once = true,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, isVisible];
}
