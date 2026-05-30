/* ==========================================
   WanderWorld – Homepage Scripts
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Packages Price Toggler ───────────────────────────────
  const priceToggle = document.getElementById('priceToggle');
  const toggleLabelStd = document.getElementById('toggleLabelStd');
  const toggleLabelLux = document.getElementById('toggleLabelLux');
  const prices = {
    family: { std: 1299, lux: 1899 },
    honeymoon: { std: 2499, lux: 3499 },
    adventure: { std: 999, lux: 1499 },
    budget: { std: 499, lux: 749 }
  };

  if (priceToggle) {
    const updatePrices = (isLuxury) => {
      const pElements = document.querySelectorAll('[data-pkg]');
      pElements.forEach(el => {
        const pkgName = el.getAttribute('data-pkg');
        const targetVal = isLuxury ? prices[pkgName].lux : prices[pkgName].std;
        
        // Dynamic fade transition for prices
        el.style.opacity = 0;
        setTimeout(() => {
          if (pkgName === 'honeymoon') {
            el.textContent = `$${targetVal.toLocaleString()}`;
          } else {
            el.textContent = `$${targetVal.toLocaleString()}`;
          }
          el.style.opacity = 1;
        }, 150);
      });
    };

    priceToggle.addEventListener('click', () => {
      priceToggle.classList.toggle('active');
      const isLux = priceToggle.classList.contains('active');
      
      toggleLabelStd.classList.toggle('active', !isLux);
      toggleLabelLux.classList.toggle('active', isLux);
      
      updatePrices(isLux);
    });
  }

  // ── Gallery Slide Track Slider ───────────────────────────
  const track = document.getElementById('galleryTrack');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const dotsContainer = document.getElementById('galleryDots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    const slides = Array.from(track.querySelectorAll('.gallery-slide'));
    let current = 0;
    let slidesVisible = getSlidesVisible();
    const total = slides.length;

    function getSlidesVisible() {
      if (window.innerWidth < 480) return 1;
      if (window.innerWidth < 768) return 2;
      return 3;
    }

    function buildDots() {
      dotsContainer.innerHTML = '';
      const dotCount = Math.ceil(total / slidesVisible);
      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'g-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => {
          goTo(i * slidesVisible);
        });
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(index) {
      slidesVisible = getSlidesVisible();
      const maxIndex = total - slidesVisible;
      current = Math.max(0, Math.min(index, maxIndex));
      
      const wrapWidth = track.parentElement.offsetWidth;
      const gap = 20;
      const slideWidth = (wrapWidth - (gap * (slidesVisible - 1))) / slidesVisible;
      
      // Slide movement
      track.style.transform = `translateX(-${current * (slideWidth + gap)}px)`;

      // Set active dot
      const activeDotIndex = Math.floor(current / slidesVisible);
      const dots = Array.from(dotsContainer.querySelectorAll('.g-dot'));
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeDotIndex);
      });
    }

    prevBtn.addEventListener('click', () => {
      goTo(current - slidesVisible);
    });

    nextBtn.addEventListener('click', () => {
      goTo(current + slidesVisible);
    });

    // Handle resizing responsiveness
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        slidesVisible = getSlidesVisible();
        buildDots();
        goTo(0);
      }, 100);
    });

    buildDots();
    goTo(0);
  }

  // ── Hero Search Redirection ──────────────────────────────
  const heroSearchForm = document.getElementById('heroSearchForm');
  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const destination = heroSearchForm.querySelector('input[type="text"]').value.trim();
      const date = heroSearchForm.querySelector('input[type="date"]').value;
      const travelers = heroSearchForm.querySelector('select').value;
      
      // Construct url parameters
      const params = new URLSearchParams();
      if (destination) params.append('dest', destination);
      if (date) params.append('date', date);
      if (travelers) params.append('travelers', travelers);
      
      window.location.href = `destinations.html?${params.toString()}`;
    });
  }

  // ── Contact Form Interaction ─────────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit');
      const originalText = submitBtn.innerHTML;
      
      // Animate to success check state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>✓ Enquiry Sent Successfully!</span>`;
      submitBtn.style.background = '#10b981';
      submitBtn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
      
      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.style.boxShadow = '';
      }, 3000);
    });
  }
});
