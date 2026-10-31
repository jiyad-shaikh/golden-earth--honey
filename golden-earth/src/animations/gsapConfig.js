import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Mobile browser toolbars resize the viewport while scrolling; don't refresh on that.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
