// Global configuration
const RESTAURANT_PHONE = "15551234567"; // Replace with actual restaurant WhatsApp number
const BASE_WHATSAPP_URL = `https://wa.me/${RESTAURANT_PHONE}?text=`;

// Helper: Generate WhatsApp order link for specific food item
function getWhatsappOrderLink(itemName) {
  const message = `Hello, I would like to order: ${itemName}`;
  return `${BASE_WHATSAPP_URL}${encodeURIComponent(message)}`;
}

// Helper: Generic WhatsApp chat (no pre-filled item)
function getWhatsappChatLink() {
  const message = "Hello! I'd love to order or book a table.";
  return `${BASE_WHATSAPP_URL}${encodeURIComponent(message)}`;
}

// hero.js
// Hero Section JavaScript - WhatsApp Button & Smooth Interactions

(function() {
  'use strict';

  // Restaurant WhatsApp number (replace with actual number)
  const RESTAURANT_PHONE = '15551234567';
  
  // Helper: Generate WhatsApp chat link
  function getWhatsappChatLink() {
    const message = "Hello! I'd love to order food or book a table at Fork & Flame.";
    return `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
  }

  // Setup Hero WhatsApp Button
  function setupHeroWhatsApp() {
    const heroWhatsappBtn = document.getElementById('heroWhatsappBtn');
    if (heroWhatsappBtn) {
      heroWhatsappBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open(getWhatsappChatLink(), '_blank');
      });
    }
  }

  // Smooth scroll for anchor links (View Menu & Reserve a Table)
  function setupSmoothScroll() {
    const smoothLinks = document.querySelectorAll('.btn-outline[href^="#"]');
    smoothLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }

  // Optional: Add parallax effect to hero background (subtle)
  function setupParallax() {
    const heroSection = document.querySelector('.hero');
    if (heroSection && window.innerWidth > 768) {
      window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.35;
        heroSection.style.backgroundPositionY = `calc(40% + ${rate}px)`;
      });
    }
  }

  // Animate stats counter when hero comes into view (simple)
  function setupStatsAnimation() {
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statNumbers = document.querySelectorAll('.stat-number');
          statNumbers.forEach(stat => {
            const originalText = stat.innerText;
            const numberMatch = originalText.match(/\d+(?:\.\d+)?/);
            if (numberMatch) {
              let targetValue = parseFloat(numberMatch[0]);
              let hasStar = originalText.includes('★');
              let suffix = hasStar ? ' ★' : '';
              let isTime = originalText.includes('min');
              
              let current = 0;
              const increment = targetValue / 40;
              const timer = setInterval(() => {
                current += increment;
                if (current >= targetValue) {
                  current = targetValue;
                  clearInterval(timer);
                }
                if (isTime) {
                  stat.innerText = Math.floor(current) + 'min';
                } else if (hasStar) {
                  stat.innerText = current.toFixed(1) + suffix;
                } else {
                  stat.innerText = Math.floor(current) + '+';
                }
              }, 20);
            }
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  }

  // Initialize all hero functionality
  function initHero() {
    setupHeroWhatsApp();
    setupSmoothScroll();
    setupParallax();
    setupStatsAnimation();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
  } else {
    initHero();
  }
})();



// menu.js
// Digital Menu JavaScript - Category Filtering & WhatsApp Ordering

(function() {
  'use strict';

  // Restaurant WhatsApp number (update with your actual number)
  const RESTAURANT_PHONE = '15551234567';

  // Helper: Generate WhatsApp order link
  function getWhatsappOrderLink(itemName) {
    const message = `Hello, I would like to order: ${itemName} from Fork & Flame menu.`;
    return `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
  }

  // Setup WhatsApp buttons for all menu items
  function setupWhatsAppButtons() {
    const orderButtons = document.querySelectorAll('.whatsapp-order-btn');
    orderButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const itemName = this.getAttribute('data-item');
        if (itemName) {
          window.open(getWhatsappOrderLink(itemName), '_blank');
        }
      });
    });
  }

  // Category Filtering functionality
  function setupCategoryFilters() {
    const tabs = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-card');
    
    if (!tabs.length) return;
    
    tabs.forEach(tab => {
      tab.addEventListener('click', function() {
        // Update active tab styling
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        const category = this.getAttribute('data-category');
        
        // Filter menu items
        menuItems.forEach(item => {
          if (category === 'all') {
            item.classList.remove('hide');
          } else {
            const itemCategory = item.getAttribute('data-category');
            if (itemCategory === category) {
              item.classList.remove('hide');
            } else {
              item.classList.add('hide');
            }
          }
        });
      });
    });
  }

  // Optional: Add subtle animation when items appear
  function setupScrollReveal() {
    const cards = document.querySelectorAll('.menu-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(card);
    });
  }

  // Initialize all menu functionality
  function initMenu() {
    setupWhatsAppButtons();
    setupCategoryFilters();
    setupScrollReveal();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenu);
  } else {
    initMenu();
  }
})();

// sections.js
// JavaScript for Bestsellers, Reviews, and Reservation sections

(function() {
  'use strict';

  // Restaurant WhatsApp number (update with your actual number)
  const RESTAURANT_PHONE = '15551234567';

  // Helper: Generate WhatsApp order link
  function getWhatsappOrderLink(itemName) {
    const message = `Hello, I would like to order: ${itemName} from Fork & Flame.`;
    return `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
  }

  // Helper: Generate WhatsApp reservation link
  function getWhatsappReservationLink(name, phone, date, time, guests, special) {
    let message = `Hello, I would like to reserve a table:%0A📅 Date: ${date}%0A⏰ Time: ${time}%0A👥 Guests: ${guests}%0A👤 Name: ${name}%0A📞 Phone: ${phone}`;
    if (special && special.trim() !== '') {
      message += `%0A📝 Special requests: ${special}`;
    }
    return `https://wa.me/${RESTAURANT_PHONE}?text=${message}`;
  }

  // ========== BESTSELLERS WHATSAPP BUTTONS ==========
  function setupBestsellerWhatsApp() {
    const orderButtons = document.querySelectorAll('.whatsapp-bestseller-btn');
    orderButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const itemName = this.getAttribute('data-item');
        if (itemName) {
          window.open(getWhatsappOrderLink(itemName), '_blank');
        }
      });
    });
  }

  // ========== RESERVATION FORM HANDLER ==========
  function setupReservationForm() {
    const form = document.getElementById('reservationForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('resName')?.value.trim();
      const phone = document.getElementById('resPhone')?.value.trim();
      const date = document.getElementById('resDate')?.value;
      const time = document.getElementById('resTime')?.value;
      const guests = document.getElementById('resGuests')?.value;
      const special = document.getElementById('resSpecial')?.value.trim() || '';
      
      // Validation
      if (!name) {
        alert('Please enter your full name.');
        return;
      }
      if (!phone) {
        alert('Please enter your phone number.');
        return;
      }
      if (!date) {
        alert('Please select a date.');
        return;
      }
      if (!time) {
        alert('Please select a time.');
        return;
      }
      
      // Open WhatsApp with pre-filled reservation message
      const whatsappLink = getWhatsappReservationLink(name, phone, date, time, guests, special);
      window.open(whatsappLink, '_blank');
    });
  }

  // ========== ANIMATION ON SCROLL (REVEAL EFFECT) ==========
  function setupScrollReveal() {
    const elements = document.querySelectorAll('.bestseller-card, .review-card, .reservation-wrapper');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(25px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // ========== SET DEFAULT DATE FOR RESERVATION (tomorrow) ==========
  function setDefaultDate() {
    const dateInput = document.getElementById('resDate');
    if (dateInput) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const year = tomorrow.getFullYear();
      const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
      const day = String(tomorrow.getDate()).padStart(2, '0');
      dateInput.value = `${year}-${month}-${day}`;
    }
  }

  // ========== INITIALIZE ALL ==========
  function initSections() {
    setupBestsellerWhatsApp();
    setupReservationForm();
    setupScrollReveal();
    setDefaultDate();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSections);
  } else {
    initSections();
  }
})();

// ========== RENDER FULL CATEGORIZED MENU ==========
function buildFullMenu() {
  const fullContainer = document.getElementById('menuContainer');
  if (!fullContainer) return;
  
  const categories = [
    { title: "🍤 Starters", items: menuData.starters },
    { title: "🍝 Main Dishes", items: menuData.main },
    { title: "🥤 Drinks", items: menuData.drinks },
    { title: "🍕 Combos", items: menuData.combos }
  ];
  
  let allHtml = '';
  categories.forEach(cat => {
    const safeId = `cat-${cat.title.replace(/\s/g, '').replace(/[^\w]/g, '')}`;
    allHtml += `<div style="margin-bottom: 48px;"><h3 style="font-size:1.7rem; margin-bottom: 20px;">${cat.title}</h3><div class="menu-grid" id="${safeId}"></div></div>`;
  });
  fullContainer.innerHTML = allHtml;
  
  // Render each category grid
  categories.forEach(cat => {
    const safeId = `cat-${cat.title.replace(/\s/g, '').replace(/[^\w]/g, '')}`;
    const gridContainer = document.getElementById(safeId);
    if (gridContainer) {
      let itemsHtml = '';
      cat.items.forEach(item => {
        itemsHtml += `
          <div class="menu-card">
            <img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="card-content">
              <h3>${item.name}</h3>
              <div class="price">${item.price}</div>
              <div class="desc">${item.desc}</div>
              <button class="whatsapp-order-item" data-itemname="${item.name.replace(/"/g, '&quot;')}">
                📲 Order on WhatsApp
              </button>
            </div>
          </div>
        `;
      });
      gridContainer.innerHTML = itemsHtml;
      // Attach event listeners to WhatsApp buttons inside this category
      gridContainer.querySelectorAll('.whatsapp-order-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const itemName = btn.getAttribute('data-itemname');
          if (itemName) window.open(getWhatsappOrderLink(itemName), '_blank');
        });
      });
    }
  });
}

// ========== RENDER BEST SELLERS SECTION ==========
function renderBestSellers() {
  const container = document.getElementById('bestsellerGrid');
  if (!container) return;
  
  let html = '';
  menuData.bestSellersRaw.forEach(item => {
    html += `
      <div class="menu-card">
        <img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="card-content">
          <div class="badge">⭐ Most Popular</div>
          <h3>${item.name}</h3>
          <div class="price">${item.price}</div>
          <div class="desc">${item.desc}</div>
          <button class="whatsapp-bestseller" data-name="${item.name.replace(/"/g, '&quot;')}">
            🔥 Order on WhatsApp
          </button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
  
  container.querySelectorAll('.whatsapp-bestseller').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = btn.getAttribute('data-name');
      window.open(getWhatsappOrderLink(name), '_blank');
    });
  });
}

// ========== LOAD REVIEWS (SOCIAL PROOF) ==========
function loadReviews() {
  const reviewsArray = [
    { name: "Sophia M.", stars: "★★★★★", text: "Best pasta in town! WhatsApp ordering is super fast and the food arrived hot." },
    { name: "James L.", stars: "★★★★★", text: "Table reservation via WhatsApp saved my date night. Genius system!" },
    { name: "Mia Chen", stars: "★★★★☆", text: "The grilled steak and quick response — will return for sure!" },
    { name: "Carlos R.", stars: "★★★★★", text: "Loved the best sellers combo. reliable, tasty, and great portions." }
  ];
  const grid = document.getElementById('reviewGrid');
  if (grid) {
    grid.innerHTML = reviewsArray.map(r => `
      <div class="review-card">
        <div class="stars">${r.stars}</div>
        <p style="margin:12px 0;">“${r.text}”</p>
        <strong>— ${r.name}</strong>
      </div>
    `).join('');
  }
}

// ========== LOAD GALLERY (HIGH-QUALITY FOOD IMAGES) ==========
function loadGallery() {
  const galleryImgs = [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&auto=format",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&auto=format",
    "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&auto=format",
    "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=500&auto=format"
  ];
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    galleryGrid.innerHTML = galleryImgs.map(url => `<div><img src="${url}" alt="Delicious dish" loading="lazy"></div>`).join('');
  }
}

// ========== RESERVATION SYSTEM (WHATSAPP REDIRECT) ==========
function setupReservation() {
  const form = document.getElementById('reservationForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    
    if (!name || !phone || !date || !time) {
      alert("Please fill all reservation fields (Name, Phone, Date, Time).");
      return;
    }
    
    const message = `Hello, I would like to reserve a table:%0A📅 Date: ${date}%0A⏰ Time: ${time}%0A👥 Guests: ${guests}%0A👤 Name: ${name}%0A📞 Phone: ${phone}`;
    const waLink = `https://wa.me/${RESTAURANT_PHONE}?text=${message}`;
    window.open(waLink, '_blank');
  });
}

// ========== GLOBAL WHATSAPP BUTTONS (FLOATING, HERO, CONTACT) ==========
function setupGlobalWhatsApp() {
  const floatLink = document.getElementById('floatWhatsappLink');
  const heroBtn = document.getElementById('heroWhatsappBtn');
  const contactWhats = document.getElementById('contactWhatsBtn');
  
  const openWhatsappGeneric = (e) => {
    if (e) e.preventDefault();
    window.open(getWhatsappChatLink(), '_blank');
  };
  
  if (floatLink) floatLink.addEventListener('click', openWhatsappGeneric);
  if (heroBtn) heroBtn.addEventListener('click', openWhatsappGeneric);
  if (contactWhats) contactWhats.addEventListener('click', openWhatsappGeneric);
}

// ========== ADD CLICK-TO-CALL AND ENSURE MOBILE TAP TARGETS ==========
function enhanceMobileInteractions() {
  // All buttons are already large via CSS, but ensure any dynamic anchors work
  const allWABtns = document.querySelectorAll('[data-itemname], .whatsapp-bestseller');
  // already handled in dynamic rendering but safe fallback
}

// ========== INITIALIZE ALL MODULES ==========
function init() {
  buildFullMenu();      // Renders structured menu with categories
  renderBestSellers();  // Highlights best sellers with badges
  loadReviews();        // Trust & social proof section
  loadGallery();        // Food gallery
  setupReservation();   // Table reservation via WhatsApp
  setupGlobalWhatsApp(); // Floating & hero WhatsApp triggers
  enhanceMobileInteractions();
}

// Run after DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// location-contact.js
// Location & Contact Section JavaScript - WhatsApp & Interactive Features

(function() {
  'use strict';

  // Restaurant WhatsApp number (update with your actual number)
  const RESTAURANT_PHONE = '15551234567';
  
  // Helper: Generate WhatsApp chat link
  function getWhatsappChatLink() {
    const message = "Hello! I'd like to inquire about your restaurant, make a reservation, or place an order.";
    return `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
  }
  
  // ========== WHATSAPP BUTTON SETUP ==========
  function setupWhatsAppButton() {
    const whatsappBtn = document.getElementById('contactWhatsBtn');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open(getWhatsappChatLink(), '_blank');
      });
    }
  }
  
  // ========== SCROLL REVEAL ANIMATION ==========
  function setupScrollReveal() {
    const elements = document.querySelectorAll('.info-card, .map-card');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    
    elements.forEach((el, idx) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }
  
  // ========== COPY ADDRESS FUNCTIONALITY (OPTIONAL) ==========
  function setupCopyAddress() {
    const addressElement = document.querySelector('.address-text');
    if (addressElement) {
      // Add a subtle copy feature on click
      addressElement.style.cursor = 'pointer';
      addressElement.title = 'Click to copy address';
      
      addressElement.addEventListener('click', function() {
        const address = this.innerText;
        navigator.clipboard.writeText(address).then(() => {
          // Show temporary tooltip/notification
          const originalText = this.innerHTML;
          const toast = document.createElement('div');
          toast.textContent = '✓ Address copied!';
          toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #e67e22;
            color: white;
            padding: 10px 20px;
            border-radius: 50px;
            font-size: 0.85rem;
            z-index: 9999;
            animation: fadeOut 2s ease forwards;
          `;
          document.body.appendChild(toast);
          setTimeout(() => toast.remove(), 2000);
        }).catch(() => {
          console.log('Could not copy address');
        });
      });
    }
  }
  
  // Add fadeOut animation dynamically
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes fadeOut {
      0% { opacity: 1; transform: translateX(-50%) translateY(0); }
      70% { opacity: 1; }
      100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    }
  `;
  document.head.appendChild(styleSheet);
  
  // ========== DYNAMIC HOURS HIGHLIGHT (Current Day) ==========
  function highlightCurrentDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date().getDay();
    const currentDayName = days[today];
    
    const hoursItems = document.querySelectorAll('.hours-list li');
    hoursItems.forEach(item => {
      const daySpan = item.querySelector('span');
      if (daySpan && daySpan.innerText.includes(currentDayName)) {
        item.style.background = 'rgba(230,126,34,0.08)';
        item.style.borderRadius = '12px';
        item.style.padding = '10px 12px';
        item.style.margin = '-10px -12px';
        item.style.width = 'calc(100% + 24px)';
      }
    });
  }
  
  // ========== MAP INTERACTION (Optional: reload map on resize) ==========
  function handleMapResponsive() {
    // Ensure map iframe maintains aspect ratio
    const mapFrame = document.querySelector('.google-map');
    if (mapFrame) {
      const resizeObserver = new ResizeObserver(() => {
        // Force reflow if needed
        mapFrame.style.height = '100%';
      });
      resizeObserver.observe(mapFrame.parentElement);
    }
  }
  
  // ========== INITIALIZE ALL ==========
  function initLocationContact() {
    setupWhatsAppButton();
    setupScrollReveal();
    setupCopyAddress();
    highlightCurrentDay();
    handleMapResponsive();
  }
  
  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLocationContact);
  } else {
    initLocationContact();
  }
})();

// footer.js
// Footer JavaScript - Newsletter Signup & Interactive Features

(function() {
  'use strict';

  // ========== NEWSLETTER SUBSCRIPTION ==========
  function setupNewsletter() {
    const subscribeBtn = document.getElementById('newsletterSubscribe');
    const emailInput = document.getElementById('newsletterEmail');
    
    if (!subscribeBtn || !emailInput) return;
    
    subscribeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const email = emailInput.value.trim();
      
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!email) {
        showToast('Please enter your email address', 'error');
        emailInput.style.borderColor = '#e74c3c';
        return;
      }
      
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        emailInput.style.borderColor = '#e74c3c';
        return;
      }
      
      // Simulate successful subscription
      emailInput.style.borderColor = '';
      showToast('🎉 Thanks for subscribing! Check your inbox for 10% off.', 'success');
      emailInput.value = '';
      
      // Here you would typically send this to your backend
      console.log('Newsletter subscription:', email);
    });
    
    // Remove error styling on input
    emailInput.addEventListener('input', function() {
      this.style.borderColor = '';
    });
  }
  
  // ========== TOAST NOTIFICATION SYSTEM ==========
  function showToast(message, type = 'info') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.footer-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `footer-toast toast-${type}`;
    toast.textContent = message;
    
    // Styles for toast
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 500;
      z-index: 10000;
      animation: slideUp 0.3s ease, fadeOut 3s ease 2.5s forwards;
      white-space: nowrap;
      max-width: 90%;
      white-space: normal;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    if (type === 'success') {
      toast.style.background = '#27ae60';
      toast.style.color = 'white';
    } else if (type === 'error') {
      toast.style.background = '#e74c3c';
      toast.style.color = 'white';
    } else {
      toast.style.background = '#e67e22';
      toast.style.color = 'white';
    }
    
    document.body.appendChild(toast);
    
    // Remove toast after animation
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 3500);
  }
  
  // Add animation keyframes
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateX(-50%) translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
    }
    @keyframes fadeOut {
      to {
        opacity: 0;
        visibility: hidden;
      }
    }
  `;
  document.head.appendChild(styleSheet);
  
  // ========== CURRENT YEAR AUTO-UPDATE ==========
  function updateCopyrightYear() {
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
      const currentYear = new Date().getFullYear();
      const text = copyrightElement.innerHTML;
      // Update year if it contains 2024
      if (text.includes('2024')) {
        copyrightElement.innerHTML = text.replace('2024', currentYear);
      } else if (!text.includes(currentYear)) {
        copyrightElement.innerHTML = `© ${currentYear} FORK & FLAME — crave, order, enjoy. Built for speed & taste.`;
      }
    }
  }
  
  // ========== BACK TO TOP BUTTON (Optional) ==========
  function addBackToTopButton() {
    // Check if button already exists
    if (document.querySelector('.back-to-top')) return;
    
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Back to top');
    btn.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 24px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #e67e22;
      color: white;
      border: none;
      cursor: pointer;
      font-size: 1.5rem;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 999;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(btn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        btn.style.opacity = '1';
        btn.style.visibility = 'visible';
      } else {
        btn.style.opacity = '0';
        btn.style.visibility = 'hidden';
      }
    });
  }
  
  // ========== SMOOTH SCROLL FOR FOOTER LINKS ==========
  function setupSmoothScroll() {
    const footerLinks = document.querySelectorAll('.footer-links a');
    
    footerLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.addEventListener('click', function(e) {
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      }
    });
  }
  
  // ========== INITIALIZE ALL ==========
  function initFooter() {
    setupNewsletter();
    updateCopyrightYear();
    addBackToTopButton();
    setupSmoothScroll();
  }
  
  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
  } else {
    initFooter();
  }
})();