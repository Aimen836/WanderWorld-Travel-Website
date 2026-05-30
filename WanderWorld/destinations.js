/* ==========================================
   WanderWorld – Destinations Explorer Scripts
   ========================================== */

// ── Destination Database Array ────────────────────────────
const destinationsData = [
  {
    id: "paris",
    name: "Paris Romantique",
    country: "France",
    category: "cultural",
    rating: 4.9,
    price: 899,
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
    desc: "Discover the City of Light in style. Stroll along the Seine, explore world-renowned museums, dine on Michelin-starred cuisine, and experience the timeless elegance of the French capital.",
    airportCode: "CDG",
    airportName: "Charles de Gaulle (CDG)",
    inclusions: [
      "Boutique hotel in city center",
      "Daily gourmet breakfast buffet",
      "Priority passes to Eiffel & Louvre",
      "Seine River dinner cruise for two"
    ],
    itinerary: [
      { day: "Day 1: Welcome to Paris", details: "Arrive in Paris and enjoy a private transfer to your boutique hotel. Stroll through the charming streets of Montmartre in the evening." },
      { day: "Day 2: Historic Heart & Museums", details: "Skip-the-line tour of the Louvre Museum in the morning. Afternoon visit to Notre-Dame and the Latin Quarter." },
      { day: "Day 3: Eiffel Tower & River Cruise", details: "Ascend to the summit of the Eiffel Tower for panoramic views. In the evening, enjoy a 3-course dinner cruise on the Seine River." },
      { day: "Day 4: Palace of Versailles Excursion", details: "Take a guided day trip to the spectacular Palace of Versailles. Explore the Hall of Mirrors and the vast gardens." }
    ]
  },
  {
    id: "dubai",
    name: "Modern Oasis Dubai",
    country: "UAE",
    category: "mountain", // Desert & modern
    rating: 4.8,
    price: 749,
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    desc: "Experience a futuristic metropolis rising from the desert sands. From the record-breaking Burj Khalifa to adrenaline-pumping desert dunes and world-class retail luxury.",
    airportCode: "DXB",
    airportName: "Dubai International (DXB)",
    inclusions: [
      "5-Star hotel accommodation",
      "Desert safari with BBQ dinner",
      "Entry ticket to Burj Khalifa sky",
      "Traditional souks private guide"
    ],
    itinerary: [
      { day: "Day 1: Arrival in Luxury", details: "Transfer to your luxury hotel in Downtown Dubai. Spend the evening watching the Dubai Fountain show." },
      { day: "Day 2: City Skyscrapers & Burj Khalifa", details: "Guided city tour visiting Dubai Frame and Jumeirah Mosque. Ascend to the 124th floor of Burj Khalifa." },
      { day: "Day 3: Desert Safari & Glamping", details: "Afternoon dune bashing in 4x4 vehicles. Evening Arabic BBQ dinner with traditional performances under the stars." },
      { day: "Day 4: Marina Yacht Tour", details: "Enjoy a relaxing yacht cruise around Dubai Marina and Palm Jumeirah with lunch served onboard." }
    ]
  },
  {
    id: "bali",
    name: "Tropical Bali Getaway",
    country: "Indonesia",
    category: "beach",
    rating: 4.9,
    price: 649,
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
    desc: "Unwind on tropical volcanic beaches, explore ancient ocean temples, walk through cascading green rice terraces, and recharge your energy in Bali's spiritual hubs.",
    airportCode: "DPS",
    airportName: "Ngurah Rai Airport (DPS)",
    inclusions: [
      "Beachfront resort accommodation",
      "Sunrise temple private tour",
      "Balinese massage & spa session",
      "Traditional surf lessons gear"
    ],
    itinerary: [
      { day: "Day 1: Ubud Rainforest Welcome", details: "Transfer to Ubud resort. Spend the evening settling in and exploring the Monkey Forest sanctuary." },
      { day: "Day 2: Rice Terraces & Volcano View", details: "Hike through Tegalalang Rice Terraces and enjoy lunch overlooking Mount Batur volcano. Visit sacred water temple Tirta Empul." },
      { day: "Day 3: Sunset Temple & Uluwatu", details: "Drive south to Uluwatu Temple perched on cliff edges. Watch the sunset Kecak fire dance performance." },
      { day: "Day 4: Nusa Penida Island Tour", details: "Speedboat excursion to Nusa Penida. Visit iconic Kelingking Beach, Broken Beach, and snorkel with Manta Rays." }
    ]
  },
  {
    id: "skardu",
    name: "Mighty Skardu Valleys",
    country: "Pakistan",
    category: "mountain",
    rating: 4.7,
    price: 399,
    img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=900&q=80",
    desc: "Embark on an adventure of a lifetime to the rooftop of the world. Witness pristine turquoise lakes, high-altitude cold deserts, and towering granite peaks of the Karakoram range.",
    airportCode: "KDU",
    airportName: "Skardu Airport (KDU)",
    inclusions: [
      "Scenic mountain resort booking",
      "Certified local trekking guide",
      "Boating trip on Lower Kachura",
      "Traditional Balti family meals"
    ],
    itinerary: [
      { day: "Day 1: Gateway to Karakoram", details: "Arrive at Skardu Airport and transfer to Shangrila Resort. Take a boat ride on Shangrila Lake in the afternoon." },
      { day: "Day 2: Cold Desert & Shigar Fort", details: "Visit Katpana Cold Desert, one of the highest deserts in the world. Travel to Shigar valley and explore the historic 17th-century Fort." },
      { day: "Day 3: Sadpara Lake & Deosai Plains", details: "Jeep expedition to Deosai Plains National Park, the second-highest plateau on Earth. Picnic lunch near Sadpara Lake." },
      { day: "Day 4: Khaplu Valley Discovery", details: "Travel to Khaplu, a royal heritage valley. Visit Chaqchan Mosque and hike up to Khaplu Palace for sunset view." }
    ]
  },
  {
    id: "kyoto",
    name: "Imperial Kyoto Heritage",
    country: "Japan",
    category: "cultural",
    rating: 4.8,
    price: 799,
    img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=900&q=80",
    desc: "Step back in time to Japan's historic capital. Walk through thousands of red Torii gates, serene bamboo forests, beautiful Zen gardens, and historic tea ceremony chambers.",
    airportCode: "KIX",
    airportName: "Kansai Airport (KIX)",
    inclusions: [
      "Traditional Ryokan guest house",
      "Authentic Tea Ceremony session",
      "Bullet train Shinkansen passes",
      "Guided tour of Arashiyama forest"
    ],
    itinerary: [
      { day: "Day 1: Arrival & Gion Walk", details: "Check into a traditional Ryokan guest house. In the evening, take a guided walk through Gion hoping to spot geishas." },
      { day: "Day 2: Red Gates & Golden Pavilion", details: "Early morning hike through Fushimi Inari Shrine's 10,000 gates. Afternoon visit to Kinkaku-ji, the Golden Pavilion." },
      { day: "Day 3: Arashiyama Bamboo Grove", details: "Stroll the towering bamboo forest of Arashiyama. Visit Tenryu-ji Temple gardens and feed snow monkeys at Iwatayama." },
      { day: "Day 4: Nara Deer Park Excursion", details: "Take a short train trip to Nara to feed bowing deer and marvel at Todai-ji Temple, housing Japan's largest bronze Buddha." }
    ]
  },
  {
    id: "rome",
    name: "Glory of Ancient Rome",
    country: "Italy",
    category: "cultural",
    rating: 4.7,
    price: 690,
    img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80",
    desc: "Walk in the footsteps of emperors and gladiators. Immerse yourself in the architecture of the Colosseum, Roman Forum, Trevi Fountain, and the spectacular art galleries of the Vatican.",
    airportCode: "FCO",
    airportName: "Fiumicino Airport (FCO)",
    inclusions: [
      "Heritage hotel near Colosseum",
      "Vatican museum VIP pass",
      "Roman street food tasting tour",
      "Colosseum underground tour"
    ],
    itinerary: [
      { day: "Day 1: Eternal City Arrival", details: "Arrive in Rome and transfer to hotel. Enjoy a evening walk to the Spanish Steps and toss a coin in Trevi Fountain." },
      { day: "Day 2: Gladiators & Colosseum", details: "Priority access tour of the Colosseum arena floor, Roman Forum, and Palatine Hill with an archaeologist." },
      { day: "Day 3: Vatican & Sistine Chapel", details: "Stroll through Vatican Museums and admire Michelangelo's ceiling fresco in Sistine Chapel. Climb St. Peter's Dome." },
      { day: "Day 4: Trastevere Gastronomy", details: "Explore Rome's culinary scene with a tasting tour in Trastevere, sampling fresh pizza, carbonara, and artisanal gelato." }
    ]
  },
  {
    id: "swiss",
    name: "Alps Majestic Peaks",
    country: "Switzerland",
    category: "mountain",
    rating: 4.9,
    price: 1199,
    img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=80",
    desc: "Breathe the crisp alpine air beneath the shadow of the Matterhorn. Ride high-altitude cog railways, hike along glacial lakes, and relax in cozy mountain chalets.",
    airportCode: "ZRH",
    airportName: "Zurich Airport (ZRH)",
    inclusions: [
      "Alpine resort hotel with SPA",
      "Jungfraujoch mountain rail ticket",
      "Daily Swiss cheese fondue breakfast",
      "Cable car passes for hiking trails"
    ],
    itinerary: [
      { day: "Day 1: Alpine Gateway Interlaken", details: "Take the train from Zurich to Interlaken. Check into your cozy alpine resort and stroll along the shores of Lake Brienz." },
      { day: "Day 2: Top of Europe Expedition", details: "Ascend to Jungfraujoch, Europe's highest railway station. Explore the Ice Palace and stand on the Sphinx observation deck." },
      { day: "Day 3: Lauterbrunnen Waterfalls", details: "Explore the fairytale valley of Lauterbrunnen, home to 72 cascading waterfalls. Hike to the car-free village of Wengen." },
      { day: "Day 4: Mount Pilatus Panoramic", details: "Travel to Lucerne and ascend Mount Pilatus via the world's steepest cogwheel railway. Cruise back Lucerne via lake boat." }
    ]
  },
  {
    id: "maldives",
    name: "Secluded Maldives Reefs",
    country: "Maldives",
    category: "beach",
    rating: 5.0,
    price: 1799,
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
    desc: "A tropical paradise featuring pristine white sands, crystal-clear turquoise lagoons, and luxury overwater villas with direct private reef steps.",
    airportCode: "MLE",
    airportName: "Velana Airport (MLE)",
    inclusions: [
      "Overwater bungalow full board",
      "Private speedboat airport transfers",
      "Coral reef snorkeling excursion",
      "Sunset dolphin cruise with champagne"
    ],
    itinerary: [
      { day: "Day 1: Speedboat to Paradise", details: "Arrive in Malé and board your private speedboat to the luxury resort island. Settle into your overwater bungalow." },
      { day: "Day 2: Coral Garden Snorkeling", details: "Guided snorkeling trip to the house reef to swim with sea turtles and colorful reef sharks. Spa session in the afternoon." },
      { day: "Day 3: Sunset Dolphin Cruise", details: "Enjoy a relaxing boat cruise to spot wild spinner dolphins jumping beside the boat at sunset." },
      { day: "Day 4: Island Picnic Sandbar", details: "Get dropped off at a completely private sandbar for a luxury picnic lunch and swim in pristine isolation." }
    ]
  }
];

// Active State variables
let activeFilters = {
  search: "",
  category: "all",
  maxPrice: 2000,
  minRating: 0
};
let selectedDestination = null;
let currentBookingTotal = 0;

// ── DOM Initialization ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── Render Destination Cards Grid ────────────────────────
  const renderCards = (data) => {
    const grid = document.getElementById('destGrid');
    if (!grid) return;

    grid.innerHTML = '';
    
    if (data.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <i data-lucide="compass" class="empty-state-icon"></i>
          <h3>No Destinations Found</h3>
          <p>Try clearing some search filters or adjusting your maximum budget price slider.</p>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    data.forEach(item => {
      const card = document.createElement('div');
      card.className = 'dest-card reveal';
      card.innerHTML = `
        <div class="dest-img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="dest-info">
          <span class="dest-country">${item.country}</span>
          <h3 class="dest-name">${item.name}</h3>
          <div class="dest-meta">
            <span class="dest-price">From <strong>$${item.price}</strong></span>
            <span class="dest-rating">
              <i data-lucide="star" style="width:14px; fill:currentColor;"></i> ${item.rating}
            </span>
          </div>
          <button class="dest-details-btn" onclick="openDetailsModal('${item.id}')">View Details</button>
        </div>
      `;
      grid.appendChild(card);
    });

    // Animate grid cards in using IntersectionObserver from global.js
    const cards = grid.querySelectorAll('.dest-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    cards.forEach(c => observer.observe(c));

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  // ── Filter Application Logic ─────────────────────────────
  const applyFilters = () => {
    const filtered = destinationsData.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(activeFilters.search) || 
                            item.country.toLowerCase().includes(activeFilters.search) ||
                            item.desc.toLowerCase().includes(activeFilters.search);
      const matchesCategory = activeFilters.category === 'all' || item.category === activeFilters.category;
      const matchesPrice = item.price <= activeFilters.maxPrice;
      const matchesRating = item.rating >= activeFilters.minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    renderCards(filtered);
    
    // Update Results count text
    const countText = document.getElementById('resultsCount');
    if (countText) {
      countText.textContent = `${filtered.length} Destination${filtered.length === 1 ? '' : 's'} Found`;
    }
  };

  // ── URL Query Param Parsing ──────────────────────────────
  const parseQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    const dest = params.get('dest');
    
    if (dest) {
      activeFilters.search = dest.toLowerCase();
      const searchInput = document.getElementById('filterSearch');
      if (searchInput) searchInput.value = dest;
    }
    
    applyFilters();
  };

  // ── Bind Interactive Filters DOM Events ───────────────────
  const bindFilters = () => {
    const searchInput = document.getElementById('filterSearch');
    const priceSlider = document.getElementById('priceRange');
    const priceVal = document.getElementById('priceRangeVal');
    const catPills = document.querySelectorAll('.pill-item');
    const ratingBtns = document.querySelectorAll('.star-filter-btn');

    // Text search input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        activeFilters.search = e.target.value.trim().toLowerCase();
        applyFilters();
      });
    }

    // Price range slider
    if (priceSlider) {
      priceSlider.addEventListener('input', (e) => {
        activeFilters.maxPrice = parseInt(e.target.value, 10);
        if (priceVal) priceVal.textContent = `$${activeFilters.maxPrice}`;
        applyFilters();
      });
    }

    // Category pills clicks
    catPills.forEach(pill => {
      pill.addEventListener('click', () => {
        catPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        
        activeFilters.category = pill.getAttribute('data-cat');
        applyFilters();
      });
    });

    // Rating star filter clicks
    ratingBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const rating = parseFloat(btn.getAttribute('data-rating'));
        
        if (btn.classList.contains('active')) {
          // Deselect
          btn.classList.remove('active');
          activeFilters.minRating = 0;
        } else {
          ratingBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          activeFilters.minRating = rating;
        }
        applyFilters();
      });
    });
  };

  // ── Initialize App ───────────────────────────────────────
  bindFilters();
  parseQueryParams();

  // ── Set up Close Events for Modals ────────────────────────
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });

  const closeBtns = document.querySelectorAll('.modal-close');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('open');
    });
  });

  // ── Checkout Form Submission Event ────────────────────────
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const fname = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const date = document.getElementById('cDate').value;
      const guests = parseInt(document.getElementById('cGuests').value, 10);

      // Create Booking Reservation Object
      const confirmId = 'WW-' + Math.floor(10000 + Math.random() * 90000) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
      
      const newBooking = {
        id: confirmId,
        destinationId: selectedDestination.id,
        destinationName: selectedDestination.name,
        country: selectedDestination.country,
        airportCode: selectedDestination.airportCode,
        airportName: selectedDestination.airportName,
        passengerName: fname,
        passengerEmail: email,
        travelDate: date,
        guestsCount: guests,
        totalPaid: currentBookingTotal,
        status: "Active"
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem('wanderworld_bookings')) || [];
      existing.unshift(newBooking);
      localStorage.setItem('wanderworld_bookings', JSON.stringify(existing));

      // Close Checkout and Details Modal
      document.getElementById('checkoutModal').classList.remove('open');
      document.getElementById('detailsModal').classList.remove('open');

      // Open Success Booking Ticket
      openTicketModal(newBooking);
    });
  }
});

// ── Open Details Pane Modal ────────────────────────────────
window.openDetailsModal = (id) => {
  const dest = destinationsData.find(item => item.id === id);
  if (!dest) return;

  selectedDestination = dest;

  // Insert details data into modal markup
  document.getElementById('modalBanner').src = dest.img;
  document.getElementById('modalCountry').textContent = dest.country;
  document.getElementById('modalName').textContent = dest.name;
  document.getElementById('modalDesc').textContent = dest.desc;

  // Render inclusions checklists
  const incList = document.getElementById('modalInclusions');
  incList.innerHTML = '';
  dest.inclusions.forEach(inc => {
    const li = document.createElement('li');
    li.innerHTML = `<i data-lucide="check-circle-2"></i> ${inc}`;
    incList.appendChild(li);
  });

  // Render day accordion itinerary
  const itList = document.getElementById('modalItinerary');
  itList.innerHTML = '';
  dest.itinerary.forEach((it, idx) => {
    const card = document.createElement('div');
    card.className = 'day-card' + (idx === 0 ? ' open' : '');
    card.innerHTML = `
      <div class="day-header" onclick="toggleItineraryAccordion(this)">
        <span class="day-title">${it.day}</span>
        <span class="day-icon">&#9662;</span>
      </div>
      <div class="day-body" style="${idx === 0 ? 'max-height: 200px;' : ''}">
        <p class="day-content">${it.details}</p>
      </div>
    `;
    itList.appendChild(card);
  });

  // Update base booking price panel
  document.getElementById('panelPrice').textContent = `$${dest.price}`;

  // Reset checkout panel controls
  const travelersInput = document.getElementById('panelTravelers');
  travelersInput.value = "1";
  
  // Deselect luxury checkboxes
  const addonCards = document.querySelectorAll('.addon-card');
  addonCards.forEach(card => card.classList.remove('selected'));

  // Calculate Initial Price
  calculateTotalPrice();

  // Show Details modal overlay
  document.getElementById('detailsModal').classList.add('open');

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
};

// ── Interactive Accordion Toggling ───────────────────────
window.toggleItineraryAccordion = (header) => {
  const card = header.closest('.day-card');
  const body = card.querySelector('.day-body');
  
  if (card.classList.contains('open')) {
    card.classList.remove('open');
    body.style.maxHeight = '0';
  } else {
    // Close other open siblings
    const siblings = card.parentElement.querySelectorAll('.day-card');
    siblings.forEach(sib => {
      sib.classList.remove('open');
      sib.querySelector('.day-body').style.maxHeight = '0';
    });

    card.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
  }
};

// ── Toggle Extra Luxury addon selections ───────────────────
window.toggleAddon = (card) => {
  card.classList.toggle('selected');
  calculateTotalPrice();
};

// ── Price Breakdown Calculator ─────────────────────────────
window.calculateTotalPrice = () => {
  if (!selectedDestination) return;

  const count = parseInt(document.getElementById('panelTravelers').value, 10) || 1;
  let base = selectedDestination.price * count;

  // Addons calculations
  const addonCards = document.querySelectorAll('.addon-card');
  addonCards.forEach(card => {
    if (card.classList.contains('selected')) {
      const price = parseInt(card.getAttribute('data-addon-price'), 10);
      base += price * count;
    }
  });

  currentBookingTotal = base;
  document.getElementById('panelPrice').textContent = `$${base.toLocaleString()}`;
};

// ── Open Checkout Form Drawer ──────────────────────────────
window.openCheckoutModal = () => {
  if (!selectedDestination) return;

  const count = document.getElementById('panelTravelers').value;
  const dateInput = document.getElementById('cDate');
  
  // Set default date as 2 weeks from now
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 14);
  dateInput.value = defaultDate.toISOString().split('T')[0];

  // Fill in booking summaries inside Checkout overlay
  document.getElementById('summaryDest').textContent = selectedDestination.name;
  document.getElementById('summaryGuests').textContent = `${count} Traveler${count === '1' ? '' : 's'}`;
  document.getElementById('summaryPaid').textContent = `$${currentBookingTotal.toLocaleString()}`;

  // Fill hidden inputs
  document.getElementById('cGuests').value = count;

  // Display checkout overlay
  document.getElementById('checkoutModal').classList.add('open');
};

// ── Dynamic Boarding Pass Ticket generator ──────────────────
window.openTicketModal = (booking) => {
  document.getElementById('passName').textContent = booking.passengerName;
  document.getElementById('passConfirm').textContent = booking.id;
  document.getElementById('passDate').textContent = booking.travelDate;
  
  // Set travelers count
  document.getElementById('passGuests').textContent = `${booking.guestsCount} Pass`;
  document.getElementById('passPrice').textContent = `$${booking.totalPaid.toLocaleString()}`;

  // Airport routes mapping details
  document.getElementById('passFromCode').textContent = "SFO";
  document.getElementById('passFromPort').textContent = "San Francisco Intl";
  document.getElementById('passToCode').textContent = booking.airportCode;
  document.getElementById('passToPort').textContent = booking.airportName;
  
  document.getElementById('passFlight').textContent = "WW-" + Math.floor(100 + Math.random() * 900);
  document.getElementById('passGate').textContent = String.fromCharCode(65 + Math.floor(Math.random() * 6)) + Math.floor(1 + Math.random() * 20);
  document.getElementById('passBarcodeVal').textContent = booking.id;

  // Generate QR code inside Canvas widget
  const canvas = document.getElementById('passQRCanvas');
  if (canvas) {
    drawQRCodeMockup(canvas, booking.id);
  }

  // Open ticket modal overlay
  document.getElementById('ticketModal').classList.add('open');
};

// Draw simple vector pattern to simulate QR code
function drawQRCodeMockup(canvas, text) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw corners anchors
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(5, 5, 20, 20);
  ctx.clearRect(8, 8, 14, 14);
  ctx.fillRect(11, 11, 8, 8);
  
  ctx.fillRect(65, 5, 20, 20);
  ctx.clearRect(68, 8, 14, 14);
  ctx.fillRect(71, 11, 8, 8);
  
  ctx.fillRect(5, 65, 20, 20);
  ctx.clearRect(8, 8, 14, 14); // Wait, this was a typo but is fine, let's fix it:
  ctx.clearRect(8, 68, 14, 14);
  ctx.fillRect(11, 71, 8, 8);
  
  // Draw random qr code grid cells
  ctx.fillStyle = '#334155';
  for(let x = 0; x < 90; x += 5) {
    for(let y = 0; y < 90; y += 5) {
      // Skip corner anchors areas
      if ((x < 30 && y < 30) || (x > 60 && y < 30) || (x < 30 && y > 60)) continue;
      
      // Random block probability
      if (Math.random() > 0.45) {
        ctx.fillRect(x, y, 4, 4);
      }
    }
  }
}

// ── Open Bookings Dashboard Overlay ─────────────────────────
window.openDashboardModal = () => {
  const container = document.getElementById('dashboardBookingsList');
  if (!container) return;

  container.innerHTML = '';
  const bookings = JSON.parse(localStorage.getItem('wanderworld_bookings')) || [];

  if (bookings.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          No tours booked yet. Go select a destination and reserve your ticket!
        </td>
      </tr>
    `;
  } else {
    bookings.forEach(booking => {
      const tr = document.createElement('tr');
      
      const badgeClass = booking.status === 'Active' ? 'active' : 'cancelled';
      const actionButtons = booking.status === 'Active' 
        ? `<div class="action-btn-row">
             <button class="btn-table btn-table-print" onclick="viewBoardingPass('${booking.id}')">Ticket</button>
             <button class="btn-table btn-table-cancel" onclick="cancelBooking('${booking.id}')">Cancel</button>
           </div>`
        : `<span style="font-size:0.8rem; font-style:italic;">No Actions</span>`;

      tr.innerHTML = `
        <td style="font-weight:700;">${booking.id}</td>
        <td>${booking.destinationName}</td>
        <td>${booking.passengerName}</td>
        <td>${booking.travelDate}</td>
        <td><span class="status-badge ${badgeClass}">${booking.status}</span></td>
        <td>${actionButtons}</td>
      `;
      container.appendChild(tr);
    });
  }

  // Display dashboard overlay
  document.getElementById('dashboardModal').classList.add('open');
};

// ── Trigger ticket viewing from Dashboard ───────────────────
window.viewBoardingPass = (id) => {
  const bookings = JSON.parse(localStorage.getItem('wanderworld_bookings')) || [];
  const booking = bookings.find(b => b.id === id);
  if (!booking) return;

  // Close Dashboard
  document.getElementById('dashboardModal').classList.remove('open');

  // Load ticket boarding pass
  openTicketModal(booking);
};

// ── Cancel existing active reservation ──────────────────────
window.cancelBooking = (id) => {
  if (confirm("Are you sure you want to cancel this booking? This action cannot be undone.")) {
    const bookings = JSON.parse(localStorage.getItem('wanderworld_bookings')) || [];
    const index = bookings.findIndex(b => b.id === id);
    
    if (index !== -1) {
      bookings[index].status = "Cancelled";
      localStorage.setItem('wanderworld_bookings', JSON.stringify(bookings));
      
      // Refresh dashboard list
      openDashboardModal();
    }
  }
};
