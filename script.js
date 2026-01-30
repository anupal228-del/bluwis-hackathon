gsap.registerPlugin(ScrollTrigger);

// HERO ENTRY
gsap.from("#hero h1", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from("#hero p", {
  y: 40,
  opacity: 0,
  delay: 0.3
});

// SECTION ANIMATIONS
gsap.utils.toArray(".panel").forEach(panel => {
  gsap.from(panel.children, {
    scrollTrigger: {
      trigger: panel,
      start: "top center",
      toggleActions: "play none none reverse"
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15
  });
});

// SNAP SCROLL (LIKE PPT SLIDES)
ScrollTrigger.create({
  snap: {
    snapTo: 1 / 4,
    duration: 0.6,
    ease: "power1.inOut"
  }
});
