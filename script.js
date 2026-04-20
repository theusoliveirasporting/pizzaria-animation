// script.js

window.toggleMobileMenu = function() {
  const overlay = document.getElementById('mobile-menu');
  if (overlay) {
    overlay.classList.toggle('active');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  
  // Hot Deals Slider Logic
  const dealTrack = document.getElementById('deals-slider-track');
  const btnPrev = document.getElementById('deal-prev');
  const btnNext = document.getElementById('deal-next');

  if (dealTrack && btnPrev && btnNext) {
    let autoScrollInterval;

    const startAutoScroll = () => {
      clearInterval(autoScrollInterval);
      autoScrollInterval = setInterval(() => {
        if (dealTrack.scrollLeft + dealTrack.clientWidth >= dealTrack.scrollWidth - 10) {
          dealTrack.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          dealTrack.scrollBy({ left: 350, behavior: 'smooth' });
        }
      }, 3000);
    };

    btnPrev.addEventListener('click', () => {
      if (dealTrack.scrollLeft <= 10) {
        dealTrack.scrollTo({ left: dealTrack.scrollWidth, behavior: 'smooth' });
      } else {
        dealTrack.scrollBy({ left: -350, behavior: 'smooth' });
      }
      startAutoScroll();
    });

    btnNext.addEventListener('click', () => {
      if (dealTrack.scrollLeft + dealTrack.clientWidth >= dealTrack.scrollWidth - 10) {
        dealTrack.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        dealTrack.scrollBy({ left: 350, behavior: 'smooth' });
      }
      startAutoScroll();
    });

    startAutoScroll();
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // observer.unobserve(entry.target); // Optional: if we want animation only once
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.fade-up, .fade-in, .zoom-in');
  animatedElements.forEach(el => observer.observe(el));

  // Reservation form handler
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Replace button text
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = "Reservation Sent! 🎉";
      btn.style.backgroundColor = "#4caf50";
      btn.style.color = "#fff";
      
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = "";
        btn.style.color = "";
        form.reset();
      }, 3000);
    });
  }

  // Optimized Hero Animation with Inertia (Lerp)
  const heroContainer = document.querySelector('.hero-scroll-container');
  const handNode = document.querySelector('.hero-hand-pizza');
  const pizzaBaseNode = document.querySelector('.hero-img-pizza');
  const vegLeft = document.querySelector('.hero-veg-left');
  const vegRight = document.querySelector('.hero-veg-right');
  const textTop = document.querySelector('.hero-text-top');
  const textBottom = document.querySelector('.hero-text-bottom');

  let currentProgress = 0;
  let targetProgress = 0;
  const lerpFactor = 0.03; // Adjust this for more or less smoothing (0.1 = faster, 0.01 = very slow/heavy)

  // Initial off-screen states for vegetables
  if (vegLeft) vegLeft.style.transform = `translateX(-800px)`;
  if (vegRight) vegRight.style.transform = `translateX(800px)`;

  const smoothRender = () => {
    // Linear Interpolation: current value moves towards target value by a small percentage each frame
    currentProgress += (targetProgress - currentProgress) * lerpFactor;

    // If the difference is negligible, we could stop but for simplicity in a landing page, we keep the light loop
    // Apply animations using currentProgress (the smoothed value)
    if (handNode) handNode.style.transform = `translate(${currentProgress * 1000}px, -${currentProgress * 300}px)`;
    if (pizzaBaseNode) pizzaBaseNode.style.transform = `rotate(${currentProgress * -30}deg)`;

    // Horizontal Text Parallax
    if (textTop) textTop.style.transform = `translateX(${currentProgress * -400}px)`;
    if (textBottom) textBottom.style.transform = `translateX(${currentProgress * 400}px)`;

    // Vegetable Parallax
    if (vegLeft && vegRight) {
      const leftX = Math.min(0, (currentProgress * 1.5) * 800 - 800);
      const rightX = Math.max(0, 800 - (currentProgress * 1.5) * 800);
      vegLeft.style.transform = `translateX(${leftX}px) rotate(${currentProgress * 120}deg)`;
      vegRight.style.transform = `translateX(${rightX}px) rotate(${currentProgress * -120}deg)`;
    }

    window.requestAnimationFrame(smoothRender);
  };

  if (heroContainer && handNode && pizzaBaseNode) {
    // Start continuous smooth render loop
    smoothRender();

    let cachedOffsetTop = 0;
    let cachedContainerHeight = 0;

    const updateCache = () => {
      cachedOffsetTop = heroContainer.offsetTop;
      cachedContainerHeight = heroContainer.offsetHeight;
    };
    
    updateCache();
    window.addEventListener('resize', updateCache);

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const scrollYWithinContainer = scrollY - cachedOffsetTop;
      const maxScroll = cachedContainerHeight - window.innerHeight;
      
      // We only update the TARGET progress. The smoothRender loop will "chase" this value.
      targetProgress = Math.max(0, Math.min(scrollYWithinContainer / maxScroll, 1));
    });
  }
});
