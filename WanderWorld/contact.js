/* =========================================================
   WanderWorld – Contact Page JS Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  
  // ── FAQ Accordions Logic ─────────────────────────────────
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isActive = item.classList.contains('active');

      // Close all other items first
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.accordion-body').style.maxHeight = '0';
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        body.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // ── Multi-step Form Navigation & Validation ──────────────
  const form = document.getElementById('plannerForm');
  const steps = document.querySelectorAll('.form-step-section');
  const stepNums = document.querySelectorAll('.step-num');
  const stepLines = document.querySelectorAll('.step-line');
  
  const nextBtns = document.querySelectorAll('.btn-next-step');
  const prevBtns = document.querySelectorAll('.btn-prev-step');
  
  let currentStepIndex = 0; // 0-indexed corresponding to Step 1

  const validateStep = (stepIdx) => {
    const currentStepContainer = steps[stepIdx];
    const inputs = currentStepContainer.querySelectorAll('input[required], select[required], textarea[required]');
    
    let isValid = true;
    inputs.forEach(input => {
      if (!input.checkValidity()) {
        input.reportValidity();
        isValid = false;
      }
    });
    return isValid;
  };

  const updateStepUI = () => {
    // Show/Hide step contents
    steps.forEach((step, idx) => {
      if (idx === currentStepIndex) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update progress numbers
    stepNums.forEach((num, idx) => {
      const numStep = idx + 1;
      const currentStep = currentStepIndex + 1;
      
      if (numStep < currentStep) {
        num.classList.add('completed');
        num.classList.remove('active');
        num.innerHTML = '&#10003;'; // Checkmark
      } else if (numStep === currentStep) {
        num.classList.remove('completed');
        num.classList.add('active');
        num.textContent = numStep;
      } else {
        num.classList.remove('completed', 'active');
        num.textContent = numStep;
      }
    });

    // Update progress connection lines
    stepLines.forEach((line, idx) => {
      if (idx < currentStepIndex) {
        line.classList.add('active');
      } else {
        line.classList.remove('active');
      }
    });
  };

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStepIndex)) {
        if (currentStepIndex < steps.length - 1) {
          currentStepIndex++;
          updateStepUI();
        }
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        updateStepUI();
      }
    });
  });

  // ── Budget Slider Sync ───────────────────────────────────
  const budgetInput = document.getElementById('pBudget');
  const budgetVal = document.getElementById('pBudgetValue');
  
  if (budgetInput && budgetVal) {
    budgetInput.addEventListener('input', () => {
      budgetVal.textContent = `$${parseInt(budgetInput.value).toLocaleString()}`;
    });
  }

  // Set minimum date picker values to today
  const departureDateInput = document.getElementById('pDepartureDate');
  if (departureDateInput) {
    const today = new Date().toISOString().split('T')[0];
    departureDateInput.setAttribute('min', today);
  }

  // ── Global Locations Map Interactions ────────────────────
  const mapContainer = document.getElementById('mapContainer');
  const pins = document.querySelectorAll('.map-pin');
  const cards = document.querySelectorAll('.office-card');
  const tooltip = document.getElementById('mapTooltip');

  const officeNames = {
    sf: "San Francisco HQ (Market St)",
    london: "London Logistics Office",
    dubai: "Dubai Marina Plaza",
    tokyo: "Tokyo Shibuya Center",
    gilgit: "Gilgit-Baltistan Gateway"
  };

  pins.forEach(pin => {
    const officeKey = pin.getAttribute('data-office');

    pin.addEventListener('mouseenter', (e) => {
      tooltip.textContent = officeNames[officeKey];
      tooltip.style.display = 'block';
      
      // Coordinate tooltip placement relative to pin
      const pinRect = pin.getBoundingClientRect();
      const containerRect = mapContainer.getBoundingClientRect();
      
      const left = pinRect.left - containerRect.left + (pinRect.width / 2);
      const top = pinRect.top - containerRect.top;
      
      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
    });

    pin.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });

    pin.addEventListener('click', () => {
      highlightOffice(officeKey);
    });
  });

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const officeKey = card.getAttribute('data-office');
      highlightOffice(officeKey);
    });
  });

  const highlightOffice = (officeKey) => {
    // Highlight Card
    cards.forEach(c => {
      if (c.getAttribute('data-office') === officeKey) {
        c.classList.add('active');
        c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        c.classList.remove('active');
      }
    });

    // Highlight Map Pin
    pins.forEach(p => {
      if (p.getAttribute('data-office') === officeKey) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  };

});

// ── Submit Planner Form & Calculate Proposal ──────────────
const submitPlannerForm = () => {
  const destSelect = document.getElementById('pDestination');
  const travelersSelect = document.getElementById('pTravelers');
  const qualityRadio = document.querySelector('input[name="pQuality"]:checked');
  const dateInput = document.getElementById('pDepartureDate');
  const durationSelect = document.getElementById('pDuration');
  const nameInput = document.getElementById('pName');
  const emailInput = document.getElementById('pEmail');

  const destName = destSelect.options[destSelect.selectedIndex].text.split(' ($')[0];
  const destBaseRate = parseInt(destSelect.options[destSelect.selectedIndex].getAttribute('data-base'));
  
  let travelersCount = 1;
  let travelerText = "Single Explorer";
  if (travelersSelect.value === 'family') {
    travelersCount = 5;
    travelerText = "Family Group (5+)";
  } else {
    travelersCount = parseInt(travelersSelect.value);
    travelerText = `${travelersCount} Explorer${travelersCount > 1 ? 's' : ''}`;
  }

  const quality = qualityRadio.value;
  const departureDate = dateInput.value;
  const duration = parseInt(durationSelect.value);
  const leadName = nameInput.value.trim();
  const email = emailInput.value.trim();

  // Price Calculation Logic
  let pricePerPax = destBaseRate;
  
  // Quality multiplication factor
  if (quality === 'luxury') {
    pricePerPax += 400; // Luxury surcharge
  }

  // Duration modifications
  if (duration === 10) {
    pricePerPax += 150;
  } else if (duration === 14) {
    pricePerPax += 300;
  }

  const estimatedTotal = pricePerPax * travelersCount;

  // Render Confirmation Proposal Modal fields
  const refId = `WW-PR-${Math.floor(10000 + Math.random() * 90000)}`;
  document.getElementById('propIdText').textContent = refId;
  document.getElementById('propNameText').textContent = leadName;
  document.getElementById('propDestText').textContent = destName;
  document.getElementById('propDateText').textContent = departureDate;
  document.getElementById('propGuestsText').textContent = `${travelerText} (${quality === 'luxury' ? 'Luxury Plus' : 'Standard Tier'})`;
  document.getElementById('propCostText').textContent = `$${estimatedTotal.toLocaleString()}`;

  // Log in dashboard local storage as booking simulation
  const simulatedBooking = {
    id: refId,
    destination: destName,
    name: leadName,
    date: departureDate,
    status: 'Proposal Offered',
    price: `$${estimatedTotal.toLocaleString()}`
  };

  const activeBookings = JSON.parse(localStorage.getItem('wanderworld_bookings')) || [];
  activeBookings.unshift(simulatedBooking);
  localStorage.setItem('wanderworld_bookings', JSON.stringify(activeBookings));

  // Open the proposal success overlay
  const successModal = document.getElementById('proposalSuccessModal');
  if (successModal) {
    successModal.classList.add('open');
    
    // Bind modal close buttons
    const closeBtn = successModal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
      successModal.classList.remove('open');
    });
  }

  // Reset form steps back to Step 1
  const form = document.getElementById('plannerForm');
  form.reset();
  
  // Re-trigger visual layout resets to Step 1
  const triggerResets = new Event('resetPlannerForm');
  document.dispatchEvent(triggerResets);
};

// Form visual reset listeners
document.addEventListener('resetPlannerForm', () => {
  const steps = document.querySelectorAll('.form-step-section');
  const stepNums = document.querySelectorAll('.step-num');
  const stepLines = document.querySelectorAll('.step-line');
  const budgetVal = document.getElementById('pBudgetValue');

  // Reset steps
  steps.forEach((step, idx) => {
    if (idx === 0) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });

  // Reset circles
  stepNums.forEach((num, idx) => {
    num.classList.remove('completed', 'active');
    if (idx === 0) {
      num.classList.add('active');
    }
    num.textContent = idx + 1;
  });

  // Reset lines
  stepLines.forEach(line => line.classList.remove('active'));

  // Reset budget label
  if (budgetVal) budgetVal.textContent = '$2,500';
});
