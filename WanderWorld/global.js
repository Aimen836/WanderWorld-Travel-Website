/* ==========================================
   WanderWorld – Shared Global JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons if available
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ── Navbar Scroll Effect ─────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ── Mobile Responsive Menu ──────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  
  // Create mask overlay if it doesn't exist
  let mask = document.querySelector('.mobile-mask');
  if (!mask) {
    mask = document.createElement('div');
    mask.className = 'mobile-mask';
    document.body.appendChild(mask);
  }

  if (hamburger && mobileNav) {
    const toggleMenu = () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      mask.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);
    mask.addEventListener('click', toggleMenu);

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        mask.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Set Active Page link in navbar dynamically based on pathname
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navAnchors = document.querySelectorAll('#navbar .nav-links a, #mobileNav a');
  
  navAnchors.forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (href === currentPath || (currentPath === "index.html" && href === "index.html") || (currentPath === "" && href === "index.html")) {
      anchor.classList.add('active-link');
    } else {
      anchor.classList.remove('active-link');
    }
  });

  // ── Dark / Light Theme Customizer ────────────────────────
  const themeToggleBtn = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Apply theme on load
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let targetTheme = theme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
      
      // Update UI components that might care about theme changes
      document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: targetTheme } }));
    });
  }

  // ── Intersection Observer: Scroll Reveal ──────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, no need to keep observing
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ── Intersection Observer: Counters Animation ─────────────
  const counters = document.querySelectorAll('[data-count]');
  
  if (counters.length > 0) {
    const animateCounter = (el, target, duration = 2000) => {
      let start = null;
      const suffix = el.dataset.suffix || '';
      
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        
        // Easing formula (easeOutQuad)
        const progressEased = progress * (2 - progress);
        const currentVal = Math.floor(progressEased * target);
        
        el.textContent = currentVal.toLocaleString() + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      
      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          if (!isNaN(target)) {
            animateCounter(el, target);
          }
          counterObserver.unobserve(el);
        }
      });
    }, {
      threshold: 0.5
    });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // ── Floating AI Travel Assistant Widget ───────────────────
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  const chatClose = document.getElementById('chatClose');
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');

  // Preset chatbot dialog sequences
  const botResponses = {
    greetings: "Hi there! I'm your WanderWorld Travel Companion. How can I help you explore today?",
    destinations: "We cover over 200+ destinations worldwide! The absolute trending ones right now are **Bali**, **Paris**, **Dubai**, and **Skardu**. You can search, filter, and view detailed day-by-day itineraries on our Destinations page!",
    packages: "We offer tailored packages for everyone: Family Tours (7 nights), Honeymoon Packages (10 nights with luxury suites), Adventure Trips (8 nights of hikes & rafting), and Budget-friendly tours. Check the Tour Packages section on the homepage for details!",
    booking: "Booking is extremely simple! Go to our Destinations page, click 'View Details' on your dream spot, choose your dates/travelers, and press 'Book Now'. You can track and manage all active bookings in your local dashboard!",
    cancellations: "We offer free cancellations up to 72 hours before the travel date! Refunds are processed directly back to your payment method within 3-5 business days."
  };

  const addChatMessage = (text, sender) => {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    
    // Parse simulated markdown bold **text**
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    msg.innerHTML = `
      <p>${formattedText}</p>
      <span class="chat-time">${time}</span>
    `;
    
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const sendBotReply = (key) => {
    // Show typing delay
    const typing = document.createElement('div');
    typing.className = 'chat-msg bot typing-indicator';
    typing.innerHTML = '<p>Writing...</p>';
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const reply = botResponses[key] || "I'm not sure about that, but our agent will contact you soon! Or feel free to query using our Contact Form at the bottom of the page.";
      addChatMessage(reply, 'bot');
      
      // If greeting, append option buttons
      if (key === 'greetings') {
        appendOptionButtons();
      }
    }, 1000);
  };

  const appendOptionButtons = () => {
    const opts = document.createElement('div');
    opts.className = 'chat-options';
    
    const options = [
      { text: "🌍 Popular Destinations", key: "destinations" },
      { text: "📦 Tour Packages", key: "packages" },
      { text: "🎟️ How to Book?", key: "booking" },
      { text: "💳 Cancel Policies", key: "cancellations" }
    ];

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'chat-opt-btn';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        opts.remove();
        addChatMessage(opt.text, 'user');
        sendBotReply(opt.key);
      });
      opts.appendChild(btn);
    });

    chatBody.appendChild(opts);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  if (chatToggle && chatPanel) {
    chatToggle.addEventListener('click', () => {
      chatPanel.classList.toggle('open');
      if (chatPanel.classList.contains('open') && chatBody.children.length === 0) {
        // First load message
        sendBotReply('greetings');
      }
    });

    if (chatClose) {
      chatClose.addEventListener('click', () => {
        chatPanel.classList.remove('open');
      });
    }

    // Message input submission
    const handleInputSend = () => {
      const text = chatInput.value.trim();
      if (text === '') return;

      addChatMessage(text, 'user');
      chatInput.value = '';

      // Analyze user input for keywords
      let lower = text.toLowerCase();
      let match = 'default';
      
      if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
        match = 'greetings';
      } else if (lower.includes('dest') || lower.includes('where') || lower.includes('place') || lower.includes('go')) {
        match = 'destinations';
      } else if (lower.includes('package') || lower.includes('offer') || lower.includes('deal')) {
        match = 'packages';
      } else if (lower.includes('book') || lower.includes('ticket') || lower.includes('reserve')) {
        match = 'booking';
      } else if (lower.includes('cancel') || lower.includes('refund') || lower.includes('pay')) {
        match = 'cancellations';
      }
      
      sendBotReply(match);
    };

    if (chatSend) {
      chatSend.addEventListener('click', handleInputSend);
    }
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleInputSend();
      }
    });
  }
});
