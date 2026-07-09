import { Box } from '@mui/material';
import useScrollReveal from '../hooks/useScrollReveal';

/**
 * RevealOnScroll
 * Wrap any section/element with this to make it fade + slide in
 * the first time it scrolls into view.
 *
 * Usage:
 *   <RevealOnScroll>
 *     <Service />
 *   </RevealOnScroll>
 *
 * Props:
 *   direction: "up" | "down" | "left" | "right" | "none" (default "up")
 *   delay: ms delay before the animation starts (default 0)
 *   duration: ms animation duration (default 700)
 */
export default function RevealOnScroll({
  children,
  direction = 'up',
  delay = 0,
  duration = 2000,
  ...rest
}) {
  const [ref, isVisible] = useScrollReveal();

  const offsets = {
    up: 'translateY(40px)',
    down: 'translateY(-40px)',
    left: 'translateX(40px)',
    right: 'translateX(-40px)',
    none: 'translateY(0)',
  };

  return (
    <Box
      ref={ref}
      sx={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate(0, 0)' : offsets[direction],
        transition: `opacity ${duration}ms ease, transform ${duration}ms ease`,
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform',
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
