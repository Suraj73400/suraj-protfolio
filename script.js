document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Dynamic Typewriter Effect
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter-text');
    const words = ["Flutter Apps.", "Python Scripts.", "API Backends.", "Automation Tools."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster when deleting
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // normal speed when typing
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // pause at the end of the word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriterElement) {
        type();
    }


    // ==========================================================================
    // 2. Header Scroll Styling & Active Links Observer
    // ==========================================================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for highlighting nav links based on active section
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // trigger when section occupies middle part
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                // Update Desktop Links
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Update Mobile Links
                mobileNavLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));


    // ==========================================================================
    // 3. Mobile Navigation Menu Toggle
    // ==========================================================================
    const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link, .mobile-menu-btn');

    function toggleMobileMenu() {
        mobileToggleBtn.classList.toggle('open');
        mobileMenuOverlay.classList.toggle('open');
        
        // Prevent body scrolling when menu is open
        if (mobileMenuOverlay.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    if (mobileToggleBtn) {
        mobileToggleBtn.addEventListener('click', toggleMobileMenu);
    }

    // Close menu when a link is clicked
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenuOverlay.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    // ==========================================================================
    // 4. Interactive Code Editor Panel Tabs
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.editor-tab');
    const codePanes = {
        flutter: document.getElementById('code-flutter'),
        python: document.getElementById('code-python')
    };

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabButtons.forEach(b => b.classList.remove('active'));
            Object.values(codePanes).forEach(pane => pane.classList.remove('active'));

            // Set active clicked tab
            btn.classList.add('active');
            const fileKey = btn.getAttribute('data-file');
            if (codePanes[fileKey]) {
                codePanes[fileKey].classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 5. Projects Filter Tab System
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status from other filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add fade out animation first, then display change, then fade in
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                card.style.transition = 'opacity 0.25s, transform 0.25s';

                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        // Force layout recalculation
                        card.offsetHeight;
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    } else {
                        card.style.display = 'none';
                    }
                }, 250);
            });
        });
    });


    // ==========================================================================
    // 6. Contact Form Processing & Dynamic Toasts
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const toastContainer = document.getElementById('toast-container');

    // Create Toast Popup helper
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        // Optional custom icons based on type
        const checkIcon = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
            </svg>
        `;
        
        toast.innerHTML = `
            <span class="toast-icon">${checkIcon}</span>
            <span class="toast-message">${message}</span>
        `;
        
        toastContainer.appendChild(toast);

        // Auto remove toast from DOM after animations complete (5 seconds)
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill out all fields before submitting.', 'error');
                return;
            }

            // Simple Email Regex check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form loading/sending feedback states
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <svg class="loading-spinner" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s infinite linear;">
                    <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"></circle>
                </svg>
            `;

            // Inject spin styling inline
            if (!document.getElementById('spin-keyframes-style')) {
                const styleSheet = document.createElement("style");
                styleSheet.id = 'spin-keyframes-style';
                styleSheet.innerText = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
                document.head.appendChild(styleSheet);
            }

            setTimeout(() => {
                // Success Scenario
                showToast(`Thank you, ${name}! Your message has been sent successfully.`);
                contactForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
            }, 1500);
        });
    }

});
