/* ==========================================================================
   Background Ambience: Gentle Floating Rose Petals & Subtle Star Dust
   + Scroll Reveal Observer for Letter Paragraphs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------------------
     1. AMBIENT CANVAS: PETALS & WARM DUST
     ----------------------------------------------------------------------- */
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    // Subtle dust particles (tiny warm lights)
    const dustParticles = [];
    for (let i = 0; i < 50; i++) {
      dustParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.2,
        opacity: Math.random() * 0.4,
        speed: 0.003 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Falling rose petals
    const petals = [];
    for (let i = 0; i < 14; i++) {
      petals.push(createPetal());
    }

    function createPetal() {
      return {
        x: Math.random() * w,
        y: -20 - Math.random() * 200,
        size: 4 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        speedY: 0.25 + Math.random() * 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.003 + Math.random() * 0.005,
        opacity: 0.15 + Math.random() * 0.25,
        color: ['#8B2252', '#B03060', '#A04060', '#C9A96E'][Math.floor(Math.random() * 4)]
      };
    }

    function render() {
      ctx.clearRect(0, 0, w, h);

      // Draw dust particles
      dustParticles.forEach(p => {
        p.phase += p.speed;
        const glow = 0.15 + Math.sin(p.phase) * 0.2;
        ctx.globalAlpha = Math.max(0, glow);
        ctx.fillStyle = '#C9A96E';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw falling petals
      petals.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.drift) * 0.4;
        p.drift += p.driftSpeed;
        p.rotation += p.rotSpeed;

        if (p.y > h + 30) {
          Object.assign(p, createPetal());
          p.y = -20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Petal shape: elegant oval teardrop
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.6, p.size * 0.8, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.8, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(render);
    }

    render();
  }

  /* -----------------------------------------------------------------------
     2. SCROLL REVEAL: STAGGERED PARAGRAPH FADE-IN
     ----------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el, index) => {
    el.style.transitionDelay = `${index * 0.08}s`;
    observer.observe(el);
  });

});
