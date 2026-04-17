// 1. Lenis Smooth Scroll Initialization
function initLenis() {
  // Lenis and GSAP are globally available via standard script tags
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// 2. Component Injection (Navbar & Footer)
async function loadComponents() {
  try {
    const [navRes, footerRes] = await Promise.all([
      fetch('/assets/components/navbar.html'),
      fetch('/assets/components/footer.html')
    ]);

    document.getElementById('global-nav').innerHTML = await navRes.text();
    document.getElementById('global-footer').innerHTML = await footerRes.text();
    
    // Initialize animations after components load
    initAnimations();
  } catch (error) {
    console.error('Error loading components:', error);
  }
}

// 3. GSAP Animations (Reveal & Parallax)
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Animate on Scroll (Reveal)
  const revealElements = document.querySelectorAll('.reveal-item');
  revealElements.forEach((el) => {
    gsap.fromTo(el, 
      { autoAlpha: 0, y: 30 }, 
      { 
        duration: 1, 
        autoAlpha: 1, 
        y: 0, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Parallax Elements
  const parallaxElements = document.querySelectorAll('.parallax-bg');
  parallaxElements.forEach((el) => {
    gsap.to(el, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  ScrollTrigger.refresh();
}

// Boot up
document.addEventListener("DOMContentLoaded", () => {
  initLenis();
  loadComponents();
});
