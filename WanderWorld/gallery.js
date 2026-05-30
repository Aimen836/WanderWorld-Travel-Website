/* =========================================================
   WanderWorld – Gallery JS Page Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ── Image Filter logic ──────────────────────────────────
  const filterPills = document.querySelectorAll('.filter-pill');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Toggle active states
      filterPills.forEach(btn => btn.classList.remove('active'));
      pill.classList.add('active');

      const filterValue = pill.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'block';
          // Force layout reflow and trigger animation
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          // Hide elements after transitions complete
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ── Premium Lightbox overlay slider ──────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLoc = document.getElementById('lightboxLoc');
  const lightboxCamera = document.getElementById('lightboxCamera');
  const lightboxDownload = document.getElementById('lightboxDownload');
  
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-arrow.left');
  const nextBtn = document.querySelector('.lightbox-arrow.right');
  
  let currentCardsList = [];
  let currentIndex = 0;

  // Gather currently visible cards based on filter status
  const getVisibleCards = () => {
    return Array.from(galleryCards).filter(card => card.style.display !== 'none');
  };

  const openLightbox = (index) => {
    currentCardsList = getVisibleCards();
    currentIndex = index;
    updateLightboxContent();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    if (currentCardsList.length === 0 || !currentCardsList[currentIndex]) return;
    
    const selectedCard = currentCardsList[currentIndex];
    
    const src = selectedCard.getAttribute('data-src');
    const title = selectedCard.getAttribute('data-title');
    const category = selectedCard.getAttribute('data-category');
    const location = selectedCard.getAttribute('data-location');
    const camera = selectedCard.getAttribute('data-camera');
    
    // Animate details transition smoothly
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', title);
      lightboxImg.style.opacity = '1';
    }, 150);

    lightboxTag.textContent = category;
    lightboxTag.className = `card-tag ${category}`;
    lightboxTitle.textContent = title;
    lightboxLoc.textContent = location;
    lightboxCamera.textContent = camera;
    lightboxDownload.setAttribute('href', src);
  };

  const showNext = () => {
    if (currentCardsList.length === 0) return;
    currentIndex = (currentIndex + 1) % currentCardsList.length;
    updateLightboxContent();
  };

  const showPrev = () => {
    if (currentCardsList.length === 0) return;
    currentIndex = (currentIndex - 1 + currentCardsList.length) % currentCardsList.length;
    updateLightboxContent();
  };

  // Bind clicks to visible cards
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      // Find the card index among visible items
      currentCardsList = getVisibleCards();
      const index = currentCardsList.indexOf(card);
      if (index !== -1) {
        openLightbox(index);
      }
    });
  });

  // Event handlers
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  // Close when background blurred overlay clicked
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-container') || e.target.classList.contains('lightbox-image-box')) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation bindings
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    }
  });
});
