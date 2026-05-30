/* =========================================================
   WanderWorld – Reviews Page JS Logic
   ========================================================= */

// Preload 6 default traveler reviews
const defaultReviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    trip: "bali",
    tripName: "Tropical Bali Getaway",
    rating: 5,
    date: "2026-05-18",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "The Bali Honeymoon package was absolutely flawless. From our private pool villa check-in to our flower petals bath, every arrangement felt tailored for us. We'll definitely book again!"
  },
  {
    id: 2,
    name: "Julian Chen",
    trip: "skardu",
    tripName: "Mighty Skardu Valleys",
    rating: 5,
    date: "2026-05-12",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Trekking through Skardu was a bucket list dream. Our local guide Ahmed felt like family by the end. He knew the best camera spots and organized all cold-weather mountain gear seamlessly."
  },
  {
    id: 3,
    name: "Ananya Nair",
    trip: "paris",
    tripName: "Paris Romantique",
    rating: 5,
    date: "2026-04-29",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Organizing a family trip of 8 can be chaotic, but WanderWorld made it easy. They booked a private coaster and arranged child-friendly restaurants in Paris. 10/10 service!"
  },
  {
    id: 4,
    name: "Marcus Vance",
    trip: "dubai",
    tripName: "Modern Oasis Dubai",
    rating: 4,
    date: "2026-04-15",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    text: "Dubai was spectacular. The Burj Khalifa skip-the-line passes saved us hours under the sun. The desert safari dune bashing was incredible, although the hotel breakfast buffet was a bit crowded."
  },
  {
    id: 5,
    name: "Elena Rostova",
    trip: "paris",
    tripName: "Paris Romantique",
    rating: 5,
    date: "2026-03-30",
    avatar: "https://randomuser.me/api/portraits/women/24.jpg",
    text: "My husband and I spent our anniversary in Paris. The candlelight cruise on the Seine was unforgettable. Everything from private driver to hotels was booked in order. Excellent tour planners!"
  },
  {
    id: 6,
    name: "Liam O'Connor",
    trip: "skardu",
    tripName: "Mighty Skardu Valleys",
    rating: 4,
    date: "2026-03-10",
    avatar: "https://randomuser.me/api/portraits/men/15.jpg",
    text: "Incredible mountain climbs and lakes in Skardu. Very off-the-grid feeling. Guides were super knowledgeable, and the camping gear was top-notch. Be prepared for cold nights!"
  }
];

let allReviews = [];

document.addEventListener('DOMContentLoaded', () => {
  // Load reviews on startup
  initReviews();

  // Initialize interactive star rating selector
  initStarPicker();
});

// Initialize reviews list
const initReviews = () => {
  const localReviews = JSON.parse(localStorage.getItem('wanderworld_reviews')) || [];
  
  // Merge default reviews with local storage reviews
  allReviews = [...localReviews, ...defaultReviews];
  
  // Render initially
  filterAndSortReviews();
};

// Interactive Star Selection Picker
const initStarPicker = () => {
  const starButtons = document.querySelectorAll('.star-picker-btn');
  const ratingInput = document.getElementById('selectedRating');

  starButtons.forEach(btn => {
    // Click event to lock rating
    btn.addEventListener('click', () => {
      const rating = parseInt(btn.getAttribute('data-star'));
      ratingInput.value = rating;
      
      // Update UI active classes
      updateStarPickerUI(rating);
    });

    // Hover highlighting
    btn.addEventListener('mouseenter', () => {
      const rating = parseInt(btn.getAttribute('data-star'));
      updateStarPickerUI(rating);
    });
  });

  // Mouse leave container resets back to locked rating
  const pickerContainer = document.getElementById('starPicker');
  if (pickerContainer) {
    pickerContainer.addEventListener('mouseleave', () => {
      const activeRating = parseInt(ratingInput.value);
      updateStarPickerUI(activeRating);
    });
  }
};

const updateStarPickerUI = (rating) => {
  const starButtons = document.querySelectorAll('.star-picker-btn');
  starButtons.forEach(btn => {
    const starVal = parseInt(btn.getAttribute('data-star'));
    if (starVal <= rating) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
};

// Render and filter reviews
const filterAndSortReviews = () => {
  const sortVal = document.getElementById('sortReviews').value;
  const filterVal = document.getElementById('filterReviews').value;
  const gridContainer = document.getElementById('reviewsGrid');
  
  if (!gridContainer) return;

  // Filter reviews
  let filtered = allReviews.filter(rev => {
    if (filterVal === 'all') return true;
    return rev.trip === filterVal;
  });

  // Sort reviews
  filtered.sort((a, b) => {
    if (sortVal === 'newest') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortVal === 'highest') {
      return b.rating - a.rating || new Date(b.date) - new Date(a.date);
    } else if (sortVal === 'lowest') {
      return a.rating - b.rating || new Date(b.date) - new Date(a.date);
    }
    return 0;
  });

  // Render cards markup
  gridContainer.innerHTML = '';
  
  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="glass-panel" style="grid-column: 1/-1; padding: 50px; text-align: center; border-radius: var(--radius-md);">
        <i data-lucide="message-square-off" style="width:48px; height:48px; color:var(--text-muted); margin-bottom:15px;"></i>
        <h3>No Reviews Found</h3>
        <p style="color:var(--text-muted); margin-top:8px;">Be the first to leave a review for this destination!</p>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    updateCountText(0);
    return;
  }

  filtered.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'review-card glass-panel reveal';
    
    // Generate stars HTML
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rev.rating) {
        starsHtml += '<i data-lucide="star" class="filled"></i>';
      } else {
        starsHtml += '<i data-lucide="star" class="empty"></i>';
      }
    }

    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="review-stars">
            ${starsHtml}
          </div>
          <span class="review-date">${formatDate(rev.date)}</span>
        </div>
        <div class="review-trip-tag">✈️ ${rev.tripName}</div>
        <p class="review-body">"${rev.text}"</p>
      </div>
      
      <div class="review-profile">
        <img class="review-avatar" src="${rev.avatar}" alt="${rev.name}" />
        <div class="review-profile-info">
          <span class="profile-name">${rev.name}</span>
          <span class="profile-meta">
            <i data-lucide="shield-check"></i> Verified Traveler
          </span>
        </div>
      </div>
    `;

    gridContainer.appendChild(card);
  });

  // Update counts
  updateCountText(filtered.length);

  // Initialize Lucide Icons inside dynamic cards
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Trigger animations on visible cards
  const cardsToAnimate = gridContainer.querySelectorAll('.review-card');
  cardsToAnimate.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 80);
  });
};

// Form submission handler
const submitUserReview = () => {
  const nameInput = document.getElementById('reviewName');
  const tripSelect = document.getElementById('reviewTrip');
  const ratingInput = document.getElementById('selectedRating');
  const textInput = document.getElementById('reviewText');

  const name = nameInput.value.trim();
  const trip = tripSelect.value;
  const tripName = tripSelect.options[tripSelect.selectedIndex].text;
  const rating = parseInt(ratingInput.value);
  const text = textInput.value.trim();
  const date = new Date().toISOString().split('T')[0];

  if (!name || !trip || isNaN(rating) || !text) return;

  // Use a random avatar portrait
  const gender = Math.random() > 0.5 ? 'women' : 'men';
  const portraitIndex = Math.floor(Math.random() * 99) + 1;
  const avatar = `https://randomuser.me/api/portraits/${gender}/${portraitIndex}.jpg`;

  const newReview = {
    id: Date.now(),
    name,
    trip,
    tripName,
    rating,
    date,
    avatar,
    text
  };

  // Save to LocalStorage
  const localReviews = JSON.parse(localStorage.getItem('wanderworld_reviews')) || [];
  localReviews.unshift(newReview);
  localStorage.setItem('wanderworld_reviews', JSON.stringify(localReviews));

  // Update memory state
  allReviews = [newReview, ...allReviews];

  // Reset form inputs
  nameInput.value = '';
  tripSelect.selectedIndex = 0;
  ratingInput.value = '5';
  updateStarPickerUI(5);
  textInput.value = '';

  // Trigger refresh
  filterAndSortReviews();

  // Play a brief success alert
  alert('Thank you! Your verified review has been submitted and loaded successfully.');
};

const formatDate = (dateStr) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
};

const updateCountText = (count) => {
  const textEl = document.getElementById('reviewsCountText');
  if (textEl) {
    textEl.textContent = `Showing ${count} Verified Review${count !== 1 ? 's' : ''}`;
  }
};
