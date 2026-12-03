/**
 * Plain mutable objects shared between the DOM (GSAP ScrollTrigger, mouse
 * listeners) and the R3F render loop. Reading these inside useFrame avoids
 * React re-renders on every scroll or mouse event.
 */
export const story = {
  /** 0 = hero, 1 = end of "Scan and enter" */
  progress: 0,
};

export const pointer = {
  x: 0,
  y: 0,
};
