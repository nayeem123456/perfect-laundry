/*
  Perfect Laundry - Premium JS Interactivity
*/

document.addEventListener('DOMContentLoaded', () => {
  // 0. Dynamic CSS Injection for Scroll Reveal (Safeguard for caching/disabled JS)
  const revealStyles = document.createElement('style');
  revealStyles.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(80px);
      transition: opacity 1.8s cubic-bezier(0.16, 1, 0.3, 1), transform 1.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal.active {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(revealStyles);

  // 1. Sticky Header Scroll Effect
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-item a');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link (especially anchor links on home page)
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 3. Stats Count Up Animation (Intersection Observer)
  const statsSection = document.querySelector('.about-stats');
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statsSection && statNumbers.length > 0) {
    let animated = false;

    const animateStats = () => {
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'), 10);
        const suffix = stat.getAttribute('data-suffix') || '';
        let count = 0;
        const duration = 1500; // ms
        const stepTime = Math.max(Math.floor(duration / target), 10);
        
        // For larger numbers (like 2000), increment in bigger chunks
        const increment = Math.max(Math.floor(target / 100), 1);

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            stat.textContent = target + suffix;
            clearInterval(timer);
          } else {
            stat.textContent = count + suffix;
          }
        }, stepTime);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animateStats();
          animated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  // 4. Dry Cleaning Page Tab Switcher
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (tabButtons.length > 0 && tabContents.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Remove active class from buttons
        tabButtons.forEach(b => b.classList.remove('active'));
        // Add active to clicked button
        btn.classList.add('active');

        // Hide all contents
        tabContents.forEach(content => {
          content.classList.remove('active');
          if (content.id === targetTab) {
            content.classList.add('active');
          }
        });
      });
    });
  }

  // 5. Dynamic Category & Subcategory Booking Selector
  const categorySelector = document.getElementById('formCategory');
  const subcategorySelector = document.getElementById('formSubcategory');

  const subservices = {
    'wash-fold-iron': [
      'Normal Wash & Fold',
      'Express Wash & Fold (24 Hrs)',
      'Express Wash & Fold (8 Hrs)',
      'Normal Wash & Iron',
      'Express Wash & Iron (24 Hrs)',
      'Express Wash & Iron (8 Hrs)',
      'Premium Wash & Iron'
    ],
    'dry-cleaning': [
      'Ladies Wear Dry Cleaning',
      'Gents Wear Dry Cleaning'
    ],
    'specialty-cleaning': [
      'Carpet Cleaning',
      'Curtain Cleaning',
      'Blanket Cleaning',
      'Quilt Cleaning',
      'Bedsheet Cleaning',
      'Shoe Cleaning',
      'Leather Shoe Cleaning',
      'Toys Cleaning',
      'Helmet Cleaning'
    ],
    'saree-care': [
      'Saree Polishing',
      'Saree Roll Press'
    ],
    'special-services': [
      'Colour Dyeing for Clothes',
      'Starch for Clothes'
    ]
  };

  if (categorySelector && subcategorySelector) {
    categorySelector.addEventListener('change', () => {
      const selectedCategory = categorySelector.value;
      
      // Clear options
      subcategorySelector.innerHTML = '';

      if (selectedCategory && subservices[selectedCategory]) {
        // Enable subcategory
        subcategorySelector.disabled = false;

        // Add default placeholder option
        const defaultOpt = document.createElement('option');
        defaultOpt.value = '';
        defaultOpt.disabled = true;
        defaultOpt.selected = true;
        defaultOpt.textContent = 'Choose specific service';
        subcategorySelector.appendChild(defaultOpt);

        // Populate options
        subservices[selectedCategory].forEach(item => {
          const opt = document.createElement('option');
          opt.value = item;
          opt.textContent = item;
          subcategorySelector.appendChild(opt);
        });
      } else {
        // Disable subcategory
        subcategorySelector.disabled = true;
        const defaultOpt = document.createElement('option');
        defaultOpt.value = '';
        defaultOpt.disabled = true;
        defaultOpt.selected = true;
        defaultOpt.textContent = 'Select category first';
        subcategorySelector.appendChild(defaultOpt);
      }
    });
  }

  // 6. Request Type Toggle and Contact Form Validation/Redirection
  const contactForm = document.getElementById('laundryContactForm');
  const formStatus = document.getElementById('formStatus');
  const formType = document.getElementById('formType');
  const toggleBook = document.getElementById('toggleBook');
  const toggleInquiry = document.getElementById('toggleInquiry');
  const groupCategory = document.getElementById('groupCategory');
  const groupSubcategory = document.getElementById('groupSubcategory');
  const groupAddress = document.getElementById('groupAddress');
  const formAddress = document.getElementById('formAddress');
  const labelMessage = document.getElementById('labelMessage');
  const formMessage = document.getElementById('formMessage');
  const btnSubmit = document.getElementById('btnSubmit');

  const updateToggleButtonsUI = (value) => {
    if (value === 'inquiry') {
      if (toggleInquiry) toggleInquiry.classList.add('active');
      if (toggleBook) toggleBook.classList.remove('active');
    } else {
      if (toggleBook) toggleBook.classList.add('active');
      if (toggleInquiry) toggleInquiry.classList.remove('active');
    }
  };

  if (toggleBook && toggleInquiry && formType) {
    toggleBook.addEventListener('click', () => {
      formType.value = 'book';
      updateToggleButtonsUI('book');
      formType.dispatchEvent(new Event('change'));
    });
    toggleInquiry.addEventListener('click', () => {
      formType.value = 'inquiry';
      updateToggleButtonsUI('inquiry');
      formType.dispatchEvent(new Event('change'));
    });
  }

  if (formType) {
    formType.addEventListener('change', () => {
      const type = formType.value;
      updateToggleButtonsUI(type);
      
      if (type === 'inquiry') {
        // General Inquiry Mode
        if (groupCategory) groupCategory.style.display = 'none';
        if (groupSubcategory) groupSubcategory.style.display = 'none';
        if (groupAddress) groupAddress.style.display = 'none';
        if (categorySelector) categorySelector.required = false;
        if (subcategorySelector) subcategorySelector.required = false;
        if (formAddress) formAddress.required = false;
        
        if (labelMessage) labelMessage.innerHTML = 'Your Message / Question <span class="required-star">*</span>';
        if (formMessage) {
          formMessage.placeholder = 'e.g. Do you offer starching for cotton sarees? What is your delivery turnaround?';
          formMessage.required = true;
        }
        if (btnSubmit) btnSubmit.textContent = 'Send Message';
      } else {
        // Book Mode
        if (groupCategory) groupCategory.style.display = 'block';
        if (groupSubcategory) groupSubcategory.style.display = 'block';
        if (groupAddress) groupAddress.style.display = 'block';
        if (categorySelector) categorySelector.required = true;
        if (subcategorySelector) subcategorySelector.required = true;
        if (formAddress) formAddress.required = true;
        
        if (labelMessage) labelMessage.textContent = 'Special Instructions (Garments list, pickup date, etc.)';
        if (formMessage) {
          formMessage.placeholder = 'e.g. 5 Shirts, 2 Silk sarees, pick up tomorrow morning.';
          formMessage.required = false;
        }
        if (btnSubmit) btnSubmit.textContent = 'Submit Booking';
      }
    });
  }

  // Real-time input restrictions for Name and Phone
  const formNameInput = document.getElementById('formName');
  if (formNameInput) {
    formNameInput.addEventListener('input', () => {
      // Strip out numbers automatically as user types or pastes
      formNameInput.value = formNameInput.value.replace(/[0-9]/g, '');
    });
  }

  const formPhoneInput = document.getElementById('formPhone');
  if (formPhoneInput) {
    formPhoneInput.addEventListener('input', () => {
      // Allow only numeric digits and restrict to maximum 10 digits
      formPhoneInput.value = formPhoneInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const type = formType ? formType.value : 'book';
      const name = document.getElementById('formName') ? document.getElementById('formName').value.trim() : '';
      const phone = document.getElementById('formPhone') ? document.getElementById('formPhone').value.trim() : '';
      const address = formAddress ? formAddress.value.trim() : '';
      const message = formMessage ? formMessage.value.trim() : '';
      const submitBtn = btnSubmit || contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      // Validation for common fields (Name, Phone)
      if (!name || !phone) {
        formStatus.textContent = 'Please fill in your Name and Phone number.';
        formStatus.className = 'form-status error';
        return;
      }

      // Check name pattern (no numbers allowed)
      if (/[0-9]/.test(name)) {
        formStatus.textContent = 'Full Name should not contain numbers.';
        formStatus.className = 'form-status error';
        return;
      }

      // Check phone pattern (must be exactly 10 digits)
      const phoneClean = phone.replace(/[^0-9]/g, '');
      if (phoneClean.length !== 10) {
        formStatus.textContent = 'Please enter a valid 10-digit Phone number.';
        formStatus.className = 'form-status error';
        return;
      }

      if (type === 'book') {
        const category = categorySelector ? categorySelector.options[categorySelector.selectedIndex]?.text : '';
        const subcategory = subcategorySelector ? subcategorySelector.value : '';
        
        if (!categorySelector.value || !subcategory) {
          formStatus.textContent = 'Please select a Category and Service.';
          formStatus.className = 'form-status error';
          return;
        }

        if (!address) {
          formStatus.textContent = 'Please enter your Pickup & Delivery Address.';
          formStatus.className = 'form-status error';
          return;
        }

        // Format WhatsApp message with details
        const waMessage = `Hello Perfect Laundry, I would like to request a collection:
• Name: ${name}
• Phone: ${phone}
• Category: ${category}
• Service: ${subcategory}
• Address: ${address}` + (message ? `\n• Instructions: ${message}` : '');

        const encodedMessage = encodeURIComponent(waMessage);
        const waUrl = `https://wa.me/919036660803?text=${encodedMessage}`;

        // Show status with direct fallback button
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `Thank you, <strong>${name}</strong>! Redirecting to WhatsApp...<br><a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 10px; padding: 10px 18px; background-color: #25D366; color: #ffffff; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 0.95rem;">Click Here to Open WhatsApp</a>`;

        // Synchronous navigation directly in user gesture handler (avoids iOS popup blocker)
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (isMobile) {
          window.location.href = waUrl;
        } else {
          window.open(waUrl, '_blank');
        }

        // Reset form fields
        contactForm.reset();
        if (subcategorySelector) {
          subcategorySelector.disabled = true;
          subcategorySelector.innerHTML = '<option value="" disabled selected>Select category first</option>';
        }
        if (formType) {
          formType.value = 'book';
          formType.dispatchEvent(new Event('change'));
        }
      } else {
        // Inquiry Mode Validation
        if (!message) {
          formStatus.textContent = 'Please enter your message or question.';
          formStatus.className = 'form-status error';
          return;
        }

        // Format WhatsApp message with details
        const waMessage = `Hello Perfect Laundry, I have a general inquiry:
• Name: ${name}
• Phone: ${phone}
• Message: ${message}`;

        const encodedMessage = encodeURIComponent(waMessage);
        const waUrl = `https://wa.me/919036660803?text=${encodedMessage}`;

        // Show status with direct fallback button
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `Thank you, <strong>${name}</strong>! Redirecting to WhatsApp...<br><a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 10px; padding: 10px 18px; background-color: #25D366; color: #ffffff; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 0.95rem;">Click Here to Open WhatsApp</a>`;

        // Synchronous navigation directly in user gesture handler (avoids iOS popup blocker)
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (isMobile) {
          window.location.href = waUrl;
        } else {
          window.open(waUrl, '_blank');
        }

        // Reset form fields
        contactForm.reset();
        if (formType) {
          formType.value = 'inquiry';
          formType.dispatchEvent(new Event('change'));
        }
      }
    });
  }

  // 7. Hero and Promo Button Scroll & Auto-Mode Selection
  const heroBookBtn = document.getElementById('heroBookBtn');
  const promoBookBtn = document.getElementById('promoBookBtn');

  const setupFormBooking = () => {
    if (formType) {
      formType.value = 'book';
      // Trigger change event to restore dropdowns
      formType.dispatchEvent(new Event('change'));
    }
    setTimeout(() => {
      const nameInput = document.getElementById('formName');
      if (nameInput) nameInput.focus();
    }, 600); // Wait for scroll animation to complete
  };

  if (heroBookBtn) {
    heroBookBtn.addEventListener('click', (e) => {
      setupFormBooking();
    });
  }

  if (promoBookBtn) {
    promoBookBtn.addEventListener('click', (e) => {
      setupFormBooking();
      if (formMessage) {
        formMessage.value = 'Hello, I would like to book a service and claim the 20% launch discount offer!';
      }
    });
  }

  // 8. URL Parameter parsing for category preselection
  const checkUrlParams = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
      if (formType) {
        formType.value = 'book';
        formType.dispatchEvent(new Event('change'));
      }
      
      if (categorySelector) {
        categorySelector.value = categoryParam;
        categorySelector.dispatchEvent(new Event('change'));
      }
      
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);

      setTimeout(() => {
        const nameInput = document.getElementById('formName');
        if (nameInput) nameInput.focus();
      }, 900);
    }
  };

  // 9. Scroll Reveal Observer for Cards
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  checkUrlParams();
});

// Inline CSS for Form Spinner animation
const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `
  @keyframes rotate {
    100% { transform: rotate(360deg); }
  }
  @keyframes dash {
    0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
    50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
    100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
  }
`;
document.head.appendChild(spinnerStyle);

// ── Robust tel: link handler for in-app browsers ─────────────────────────
// Some in-app browsers silently block tel: anchors.
// This forces the call by setting window.location.href directly.
(function () {
  function handleCallLink(e) {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = e.currentTarget.href;
  }
  function attachCallHandlers() {
    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
      link.removeEventListener('click', handleCallLink);
      link.removeEventListener('touchend', handleCallLink);
      link.addEventListener('click', handleCallLink, { passive: false });
      link.addEventListener('touchend', handleCallLink, { passive: false });
      link.style.touchAction = 'manipulation';
      link.style.pointerEvents = 'auto';
      link.style.cursor = 'pointer';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachCallHandlers);
  } else {
    attachCallHandlers();
  }
})();
