document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // STICKY HEADER
  // ==========================================
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initially

  // ==========================================
  // MOBILE MENU DRAWER
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    menuToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
    // Prevent background scrolling when menu is open
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close drawer when a link is clicked
      menuToggle.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ==========================================
  // WHO WE SERVE TAB SYSTEM
  // ==========================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Transition contents
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.getAttribute('id') === targetTab) {
          // Allow display block first, then trigger fade-in
          content.classList.add('active');
        }
      });
    });
  });

  // ==========================================
  // ACTIVE NAVIGATION LINK ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobLinks = document.querySelectorAll('.mobile-nav-link');

  function highlightNavigation() {
    let scrollPosition = window.scrollY + 120; // offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // Desktop Navbar
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
        // Mobile Drawer
        mobLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavigation);
  highlightNavigation(); // Initial highlight

  // ==========================================
  // LEAD CAPTURE FORM VALIDATION
  // ==========================================
  const contactForm = document.getElementById('lead-form');
  const formAlert = document.getElementById('form-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear alert and previous invalid states
      formAlert.style.display = 'none';
      formAlert.className = 'form-alert';
      
      const inputs = contactForm.querySelectorAll('.form-input');
      let isFormValid = true;

      // Simple regex definitions
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;

      inputs.forEach(input => {
        const value = input.value.trim();
        let isInputValid = true;

        if (input.hasAttribute('required') && value === '') {
          isInputValid = false;
        } else if (input.type === 'email' && value !== '' && !emailRegex.test(value)) {
          isInputValid = false;
        } else if (input.type === 'tel' && value !== '' && !phoneRegex.test(value)) {
          isInputValid = false;
        }

        if (!isInputValid) {
          input.classList.add('invalid');
          isFormValid = false;
        } else {
          input.classList.remove('invalid');
        }
      });

      if (isFormValid) {
        // Collect form data (simulating submission)
        const formData = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          phone: document.getElementById('phone').value,
          message: document.getElementById('message').value
        };

        console.log('Lead submission captured:', formData);
        
        // Show success alert
        formAlert.classList.add('success');
        formAlert.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Thank you! Your message has been received. Our team will contact you shortly.
        `;
        formAlert.style.display = 'flex';

        // Reset form fields
        contactForm.reset();

        // Scroll to the alert message inside form-container
        formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        // Show error alert
        formAlert.classList.add('error');
        formAlert.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          Please correct the highlighted fields and try again.
        `;
        formAlert.style.display = 'flex';
      }
    });

    // Remove invalid indicators immediately when the user corrects the fields
    const inputs = contactForm.querySelectorAll('.form-input');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
          input.classList.remove('invalid');
        }
      });
    });
  }

  // ==========================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    reveals.forEach(el => el.classList.add('revealed'));
  }
});
