# MOTION.md: Platinum Tints & Customs

GSAP + ScrollTrigger, Lenis on the ticker. Only transform, opacity, clip-path. **One pin** (the wall, desktop only). Everything visible without JS.

1. **Load**: headline lines rise. Hero photo (LCP) never hidden.
2. **Sheet over hero** (scrub): hero photo scales to 1.05; hero text drifts up.
3. **Proof**: "5.0" clip wipe, chips and quotes fade up.
4. **Signature, the wall fills up** (desktop): the wall section pins for +=120 %; tiles un-clip one after another in reading order as you scroll (scrub), and a counter beside the heading counts 0 to 24. Mobile and tablet: tiles fade up in rows, no pin.
5. **Inside the car**: photos un-clip from the bottom (inset 100% 0 0 0 to 0), once.
6. **Find us**: card slides in.

Reduced motion: no Lenis, no pin, no scrub; final states; the counter shows 24.
