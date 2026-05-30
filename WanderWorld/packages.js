/* ==========================================
   WanderWorld – Packages Customizer Script
   ========================================== */

// Base rates dictionary
const packageBases = {
  family: { name: "Family Journey", price: 1299 },
  honeymoon: { name: "Honeymoon Special", price: 2499 },
  adventure: { name: "Adventure Quest", price: 999 },
  budget: { name: "Budget Explorer", price: 499 }
};

document.addEventListener('DOMContentLoaded', () => {
  // Set default target travel date as 2 weeks from now
  const dateInput = document.getElementById('customDate');
  if (dateInput) {
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 14);
    dateInput.value = defaultDate.toISOString().split('T')[0];
  }

  // ── Load pre-configured base click event handlers ──────────
  const baseCards = document.querySelectorAll('.pkg-base-card');
  const dropdown = document.getElementById('customBasePkg');

  baseCards.forEach(card => {
    const loadBtn = card.querySelector('.btn-select-base');
    if (loadBtn) {
      loadBtn.addEventListener('click', () => {
        const pkgId = card.getAttribute('data-pkg-id');
        if (dropdown && pkgId) {
          dropdown.value = pkgId;
          
          // Scroll smoothly to customizer section
          const section = document.getElementById('customizerSection');
          if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
          }
          
          updateQuoteCalculation();
        }
      });
    }
  });

  // ── Bind modal closing triggers ───────────────────────────
  const successModal = document.getElementById('quoteSuccessModal');
  if (successModal) {
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && successModal.classList.contains('open')) {
        successModal.classList.remove('open');
      }
    });

    const closeBtn = successModal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        successModal.classList.remove('open');
      });
    }

    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('open');
      }
    });
  }

  // Run initial calculations
  updateQuoteCalculation();
});

// ── Update Live Quote Calculation ───────────────────────────
window.updateQuoteCalculation = () => {
  const dropdown = document.getElementById('customBasePkg');
  const travelersInput = document.getElementById('customTravelers');
  
  if (!dropdown || !travelersInput) return;

  const pkgId = dropdown.value;
  const pkgData = packageBases[pkgId];
  if (!pkgData) return;

  const count = parseInt(travelersInput.value, 10) || 1;
  
  // Base cost calculation
  const baseCost = pkgData.price * count;
  let addonsCost = 0;
  
  // Addons tracking
  const addonsSelected = [];
  
  const flightAddon = document.getElementById('addonFlight');
  const hotelAddon = document.getElementById('addonHotel');
  const insuranceAddon = document.getElementById('addonInsurance');
  const mealsAddon = document.getElementById('addonMeals');
  
  if (flightAddon && flightAddon.checked) {
    const val = parseInt(flightAddon.value, 10);
    addonsCost += val * count;
    addonsSelected.push({ name: "Roundtrip Flights", price: val * count });
  }

  if (hotelAddon && hotelAddon.checked) {
    const val = parseInt(hotelAddon.value, 10);
    addonsCost += val * count;
    addonsSelected.push({ name: "5★ Hotel / Villa Upgrade", price: val * count });
  }

  if (insuranceAddon && insuranceAddon.checked) {
    const val = parseInt(insuranceAddon.value, 10);
    addonsCost += val * count;
    addonsSelected.push({ name: "Premium Travel Insurance", price: val * count });
  }

  if (mealsAddon && mealsAddon.checked) {
    const val = parseInt(mealsAddon.value, 10);
    addonsCost += val * count;
    addonsSelected.push({ name: "Full Board Gourmet Meals", price: val * count });
  }

  const grandTotal = baseCost + addonsCost;

  // ── Update Live Quote Card UI ────────────────────────────
  document.getElementById('sumBasePkgName').textContent = pkgData.name;
  document.getElementById('sumBasePrice').textContent = `$${pkgData.price.toLocaleString()} / pax`;
  document.getElementById('sumCount').textContent = `${count} Person${count === 1 ? '' : 's'}`;
  
  // Render addon items in live widget card
  const addonsContainer = document.getElementById('sumAddonsList');
  if (addonsContainer) {
    addonsContainer.innerHTML = '';
    
    if (addonsSelected.length === 0) {
      addonsContainer.innerHTML = `<div style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">No upgrades selected</div>`;
    } else {
      addonsSelected.forEach(addon => {
        const item = document.createElement('div');
        item.className = 'sum-addon-item';
        item.innerHTML = `
          <span>+ ${addon.name}</span>
          <span>$${addon.price.toLocaleString()}</span>
        `;
        addonsContainer.appendChild(item);
      });
    }
  }

  document.getElementById('sumGrandTotal').textContent = `$${grandTotal.toLocaleString()}`;
};

// ── Submit custom quote details and trigger success overlay ─
window.submitCustomQuote = () => {
  const dropdown = document.getElementById('customBasePkg');
  const travelersInput = document.getElementById('customTravelers');
  const dateInput = document.getElementById('customDate');
  const nameInput = document.getElementById('quoteName');
  const emailInput = document.getElementById('quoteEmail');

  if (!dropdown || !travelersInput || !dateInput || !nameInput || !emailInput) return;

  const pkgId = dropdown.value;
  const pkgData = packageBases[pkgId];
  const count = parseInt(travelersInput.value, 10) || 1;
  const travelDate = dateInput.value;
  const clientName = nameInput.value.trim();
  const clientEmail = emailInput.value.trim();

  // Compute final estimate
  let total = pkgData.price * count;
  const flightAddon = document.getElementById('addonFlight');
  const hotelAddon = document.getElementById('addonHotel');
  const insuranceAddon = document.getElementById('addonInsurance');
  const mealsAddon = document.getElementById('addonMeals');

  if (flightAddon && flightAddon.checked) total += parseInt(flightAddon.value, 10) * count;
  if (hotelAddon && hotelAddon.checked) total += parseInt(hotelAddon.value, 10) * count;
  if (insuranceAddon && insuranceAddon.checked) total += parseInt(insuranceAddon.value, 10) * count;
  if (mealsAddon && mealsAddon.checked) total += parseInt(mealsAddon.value, 10) * count;

  // Generate reference number
  const refCode = 'WW-QT-' + Math.floor(10000 + Math.random() * 90000);

  // Set values on success modal ticket
  document.getElementById('ticketRef').textContent = refCode;
  document.getElementById('ticketName').textContent = clientName;
  document.getElementById('ticketDate').textContent = travelDate;
  document.getElementById('ticketTravelers').textContent = `${count} Traveler${count === 1 ? '' : 's'}`;
  document.getElementById('ticketPrice').textContent = `$${total.toLocaleString()}`;

  // Log simulation payload
  console.log(`[Custom Quote Proposal Generated]`, {
    refCode,
    clientName,
    clientEmail,
    packageName: pkgData.name,
    travelers: count,
    date: travelDate,
    estimatedTotal: total
  });

  // Open modal
  const successModal = document.getElementById('quoteSuccessModal');
  if (successModal) {
    successModal.classList.add('open');
  }

  // Reset form
  const form = document.getElementById('customizerForm');
  if (form) {
    form.reset();
    
    // Tweak back target date
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 14);
    dateInput.value = defaultDate.toISOString().split('T')[0];
    
    // Uncheck addons and recalculate
    updateQuoteCalculation();
  }
};
