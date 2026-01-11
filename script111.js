// script.js - Complete JavaScript for Amol Electricals Website

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Amol Electricals - Initializing website');
    
    // Initialize all modules
    initMobileNavigation();
    initStickyHeader();
    initScrollAnimations();
    initCounters();
    initFAQAccordion();
    initContactForm();
    initLogoSlider();
    initProductFilter();
    initProductModal();
    initSmoothScrolling();
    initButtonAnimations();
    initParallaxEffects();
    initImageLazyLoading();
    initPageSpecificFeatures();
    
    console.log('✅ Website initialization complete');
});

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================
function initMobileNavigation() {
    console.log('📱 Initializing mobile navigation');
    
    // Create overlay if it doesn't exist
    if (!document.querySelector('.nav-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
        console.log('✅ Created navigation overlay');
    }
    
    const overlay = document.querySelector('.nav-overlay');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu || !overlay) {
        console.warn('⚠️ Navigation elements not found');
        return;
    }
    
    // Toggle mobile menu function
    function toggleMobileMenu() {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Update menu icon
        const menuIcon = menuToggle.querySelector('i');
        if (menuIcon) {
            if (menuToggle.classList.contains('active')) {
                menuIcon.className = 'fas fa-times';
            } else {
                menuIcon.className = 'fas fa-bars';
            }
        }
        
        // Update aria attributes for accessibility
        const isExpanded = menuToggle.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        console.log(`📱 Mobile menu ${isExpanded ? 'opened' : 'closed'}`);
    }
    
    // Menu toggle click
    menuToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    // Overlay click
    overlay.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMobileMenu();
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            toggleMobileMenu();
        }
    });
    
    // Close menu when clicking on nav links (for mobile)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    console.log('✅ Mobile navigation initialized');
}

// ============================================================================
// STICKY HEADER
// ============================================================================
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow and background on scroll
        if (scrollTop > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(5px)';
        }
        
        // Hide/show header on scroll direction
        if (scrollTop > 100) {
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
    
    console.log('✅ Sticky header initialized');
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add animation delay if specified
                if (entry.target.dataset.delay) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, parseInt(entry.target.dataset.delay));
                } else {
                    entry.target.classList.add('animate-in');
                }
            }
        });
    }, observerOptions);
    
    // Observe all animate-on-scroll elements
    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    console.log('✅ Scroll animations initialized');
}

// ============================================================================
// COUNTER ANIMATIONS
// ============================================================================
function initCounters() {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('[data-counter]');
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    // Observe all elements with counters
    document.querySelectorAll('[data-has-counter]').forEach(element => {
        counterObserver.observe(element);
    });
    
    console.log('✅ Counter animations initialized');
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-counter')) || 
                   parseInt(element.textContent.replace(/[^0-9]/g, '')) || 0;
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = parseInt(element.getAttribute('data-duration')) || 2000;
    const start = parseInt(element.getAttribute('data-start')) || 0;
    
    let startTime = null;
    const originalText = element.textContent;
    
    function updateCounter(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * easeOut);
        
        element.textContent = current.toLocaleString() + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            // Ensure final value
            element.textContent = target.toLocaleString() + suffix;
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ============================================================================
// FAQ ACCORDION
// ============================================================================
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon i');
        
        if (!question || !answer || !icon) return;
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer')?.classList.remove('active');
                    const otherIcon = otherItem.querySelector('.faq-icon i');
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.classList.add('active');
                icon.style.transform = 'rotate(180deg)';
                
                // Smooth height animation
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                answer.classList.remove('active');
                icon.style.transform = 'rotate(0deg)';
                answer.style.maxHeight = '0';
            }
        });
        
        // Initialize height
        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = '0';
        }
    });
    
    console.log('✅ FAQ accordion initialized');
}

// ============================================================================
// CONTACT FORM
// ============================================================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateContactForm()) {
            return;
        }
        
        // Get form data
        const formData = {
            name: getFormValue('name'),
            email: getFormValue('email'),
            phone: getFormValue('phone'),
            company: getFormValue('company'),
            product: getFormValue('product'),
            subject: getFormValue('subject'),
            message: getFormValue('message'),
            timestamp: new Date().toISOString()
        };
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call (replace with actual API endpoint)
            await simulateAPICall(formData);
            
            // Show success message
            showNotification('✅ Thank you for your message! Our team will contact you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Add success animation
            submitBtn.classList.add('success');
            setTimeout(() => {
                submitBtn.classList.remove('success');
            }, 2000);
            
        } catch (error) {
            showNotification('❌ Something went wrong. Please try again.', 'error');
            console.error('Form submission error:', error);
        } finally {
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });
    
    console.log('✅ Contact form initialized');
}

function validateContactForm() {
    const requiredFields = document.querySelectorAll('#contactForm [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Special email validation
    const emailField = document.getElementById('email');
    if (emailField && emailField.value) {
        if (!validateEmail(emailField.value)) {
            showFieldError(emailField, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    return isValid;
}

function validateField(field) {
    if (!field.hasAttribute('required')) return true;
    
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (!value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (field.type === 'email' && !validateEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    } else if (field.id === 'phone' && !validatePhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
        showFieldSuccess(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const error = document.createElement('div');
    error.className = 'field-error';
    error.textContent = message;
    error.setAttribute('role', 'alert');
    
    field.parentNode.appendChild(error);
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
    const error = field.parentNode.querySelector('.field-error');
    if (error) error.remove();
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
}

function showFieldSuccess(field) {
    field.classList.add('success');
}

function getFormValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : '';
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return re.test(phone);
}

async function simulateAPICall(data) {
    // Simulate API call delay
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('📨 Form submitted:', data);
            resolve({ success: true, message: 'Form submitted successfully' });
        }, 1500);
    });
}

// ============================================================================
// LOGO SLIDER
// ============================================================================
function initLogoSlider() {
    const logoSlider = document.querySelector('.logo-slider');
    if (!logoSlider) return;
    
    // Clone slides for infinite effect
    const slides = logoSlider.querySelectorAll('.logo-slide');
    slides.forEach(slide => {
        const clone = slide.cloneNode(true);
        logoSlider.appendChild(clone);
    });
    
    // Pause on hover
    logoSlider.addEventListener('mouseenter', () => {
        logoSlider.style.animationPlayState = 'paused';
    });
    
    logoSlider.addEventListener('mouseleave', () => {
        logoSlider.style.animationPlayState = 'running';
    });
    
    // Pause on touch for mobile
    let touchStartX = 0;
    
    logoSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        logoSlider.style.animationPlayState = 'paused';
    });
    
    logoSlider.addEventListener('touchmove', (e) => {
        const touchX = e.touches[0].clientX;
        const diff = touchX - touchStartX;
        
        // Manual sliding effect
        if (Math.abs(diff) > 10) {
            const currentTransform = getComputedStyle(logoSlider).transform;
            const matrix = currentTransform.match(/matrix.*\((.+)\)/);
            let currentX = 0;
            
            if (matrix) {
                currentX = parseFloat(matrix[1].split(', ')[4]) || 0;
            }
            
            logoSlider.style.transform = `translateX(${currentX + diff * 0.5}px)`;
        }
    });
    
    logoSlider.addEventListener('touchend', () => {
        logoSlider.style.animationPlayState = 'running';
        // Reset to smooth animation
        setTimeout(() => {
            logoSlider.style.transform = '';
        }, 100);
    });
    
    console.log('✅ Logo slider initialized');
}

// ============================================================================
// PRODUCT FILTER
// ============================================================================
function initProductFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const categorySections = document.querySelectorAll('.category-section');
    
    if (filterTabs.length === 0 || categorySections.length === 0) return;
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            
            // Update active tab with animation
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    t.style.transform = '';
                }, 150);
            });
            
            tab.classList.add('active');
            tab.style.transform = 'scale(1.05)';
            setTimeout(() => {
                tab.style.transform = '';
            }, 150);
            
            // Show selected category with animation
            categorySections.forEach(section => {
                if (section.id === `${category}-category`) {
                    section.style.display = 'block';
                    setTimeout(() => {
                        section.classList.add('active');
                        section.style.opacity = '1';
                        section.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    section.classList.remove('active');
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        section.style.display = 'none';
                    }, 300);
                }
            });
            
            // Update URL hash
            if (history.pushState) {
                history.pushState(null, null, `#${category}`);
            }
            
            console.log(`🏷️ Filtered to: ${category}`);
        });
    });
    
    // Activate initial tab based on URL hash
    const hash = window.location.hash.substring(1);
    if (hash) {
        const initialTab = document.querySelector(`.filter-tab[data-category="${hash}"]`);
        if (initialTab) {
            initialTab.click();
        }
    }
    
    console.log('✅ Product filter initialized');
}

// ============================================================================
// PRODUCT MODAL
// ============================================================================
function initProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    
    // Product data - in production, this would come from an API
    window.productData = {
        'current-main': {
            title: 'Current Transformers - Complete Range',
            category: 'Current Transformers',
            description: 'Our comprehensive range of current transformers is designed for precise measurement and protection in electrical systems. With accuracy classes from 0.1 to 3.0, these transformers ensure reliable performance in diverse applications including energy management, protection relays, and metering systems across various industries including power generation, transmission, distribution, and industrial automation.',
            image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            specs: [
                { label: 'Accuracy Class', value: '0.1, 0.2, 0.5, 1.0, 3.0' },
                { label: 'Primary Current Range', value: '1A to 5000A' },
                { label: 'Frequency', value: '50/60 Hz' },
                { label: 'Burden', value: '2.5VA to 30VA' },
                { label: 'Insulation Class', value: 'Class A to Class H' },
                { label: 'Protection Class', value: '5P, 10P, PX, PR' },
                { label: 'Temperature Rating', value: '-40°C to +85°C' },
                { label: 'Standards Compliance', value: 'IEC 61869, IEEE C57.13, IS 2705' }
            ]
        },
        // Add more products as needed
    };
    
    // Set up modal close functionality
    modal.querySelector('.modal-close').addEventListener('click', closeProductModal);
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProductModal();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProductModal();
        }
    });
    
    // Set up product card click handlers
    document.querySelectorAll('[data-product]').forEach(card => {
        card.addEventListener('click', () => {
            const productId = card.dataset.product;
            openProductModal(productId);
        });
    });
    
    console.log('✅ Product modal initialized');
}

function openProductModal(productId) {
    const modal = document.getElementById('productModal');
    const product = window.productData?.[productId];
    
    if (!modal || !product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Update modal content
    modal.querySelector('#modalTitle').textContent = product.title;
    modal.querySelector('#modalCategory').textContent = product.category;
    modal.querySelector('#modalDescription').textContent = product.description;
    
    const modalImage = modal.querySelector('#modalImage');
    modalImage.src = product.image;
    modalImage.alt = product.title;
    
    // Update specifications
    const specsGrid = modal.querySelector('#modalSpecs');
    specsGrid.innerHTML = '';
    product.specs.forEach(spec => {
        const specItem = document.createElement('div');
        specItem.className = 'modal-spec-item';
        specItem.innerHTML = `
            <span class="spec-label">${spec.label}</span>
            <span class="spec-value">${spec.value}</span>
        `;
        specsGrid.appendChild(specItem);
    });
    
    // Show modal with animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus trap for accessibility
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    modal._firstElement = firstElement;
    modal._lastElement = lastElement;
    
    setTimeout(() => {
        firstElement?.focus();
    }, 100);
    
    console.log(`📦 Opened product modal: ${productId}`);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Remove focus trap
    delete modal._firstElement;
    delete modal._lastElement;
    
    console.log('📦 Closed product modal');
}

// ============================================================================
// SMOOTH SCROLLING
// ============================================================================
function initSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Calculate scroll position
                const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                // Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
    
    console.log('✅ Smooth scrolling initialized');
}

// ============================================================================
// BUTTON ANIMATIONS
// ============================================================================
function initButtonAnimations() {
    // Ripple effect for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            ripple.classList.add('btn-ripple');
            
            // Calculate position
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Set ripple styles
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            // Add to button
            this.appendChild(ripple);
            
            // Remove after animation
            setTimeout(() => {
                if (ripple.parentElement === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
        
        // Hover effect
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    console.log('✅ Button animations initialized');
}

// ============================================================================
// PARALLAX EFFECTS
// ============================================================================
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length === 0) return;
    
    let ticking = false;
    
    function updateParallax() {
        const scrollTop = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollTop * speed);
            
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll);
    
    console.log('✅ Parallax effects initialized');
}

// ============================================================================
// IMAGE LAZY LOADING
// ============================================================================
function initImageLazyLoading() {
    if (!('IntersectionObserver' in window)) {
        // Fallback for older browsers
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
        });
        return;
    }
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Load image
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                
                // Load background image
                if (img.dataset.bg) {
                    img.style.backgroundImage = `url('${img.dataset.bg}')`;
                    img.removeAttribute('data-bg');
                }
                
                // Add loaded class for fade-in effect
                img.classList.add('loaded');
                
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });
    
    // Observe all lazy images
    document.querySelectorAll('img[data-src], [data-bg]').forEach(element => {
        imageObserver.observe(element);
    });
    
    console.log('✅ Image lazy loading initialized');
}

// ============================================================================
// PAGE SPECIFIC FEATURES
// ============================================================================
function initPageSpecificFeatures() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'index.html':
        case '':
            initHomePageFeatures();
            break;
        case 'products.html':
            initProductsPageFeatures();
            break;
        case 'about.html':
            initAboutPageFeatures();
            break;
        case 'contact.html':
            initContactPageFeatures();
            break;
    }
    
    console.log(`🌐 Page-specific features for: ${currentPage}`);
}

function initHomePageFeatures() {
    // Add any home page specific features here
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        heroImage.addEventListener('load', () => {
            heroImage.classList.add('loaded');
        });
    }
}

function initProductsPageFeatures() {
    // Product image hover effects
    document.querySelectorAll('.product-image').forEach(image => {
        image.addEventListener('mouseenter', () => {
            const img = image.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        image.addEventListener('mouseleave', () => {
            const img = image.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // Quick view buttons
    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const productCard = button.closest('.product-card');
            if (productCard) {
                const productId = productCard.dataset.product;
                if (productId) {
                    openProductModal(productId);
                }
            }
        });
    });
}

function initAboutPageFeatures() {
    // Timeline animation
    const timelineItems = document.querySelectorAll('.milestone');
    if (timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, index * 200);
                }
            });
        }, { threshold: 0.3 });
        
        timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }
}

function initContactPageFeatures() {
    // Map interaction
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('mouseenter', () => {
            mapContainer.style.transform = 'scale(1.02)';
        });
        
        mapContainer.addEventListener('mouseleave', () => {
            mapContainer.style.transform = 'scale(1)';
        });
    }
}

// ============================================================================
// NOTIFICATION SYSTEM
// ============================================================================
function showNotification(message, type = 'info', duration = 5000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'assertive');
    
    // Set icon based on type
    let icon = 'info-circle';
    let iconColor = '#3b82f6';
    
    switch (type) {
        case 'success':
            icon = 'check-circle';
            iconColor = '#10b981';
            break;
        case 'error':
            icon = 'exclamation-circle';
            iconColor = '#ef4444';
            break;
        case 'warning':
            icon = 'exclamation-triangle';
            iconColor = '#f59e0b';
            break;
    }
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${icon}" style="color: ${iconColor};"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                color: #1f2937;
                padding: 16px 20px;
                border-radius: 12px;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                max-width: 400px;
                animation: slideIn 0.3s ease;
                border: 1px solid #e5e7eb;
                font-family: 'Inter', sans-serif;
                transform: translateX(0);
                transition: all 0.3s ease;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
                flex: 1;
            }
            
            .notification-content i {
                font-size: 1.2rem;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #6b7280;
                cursor: pointer;
                font-size: 1rem;
                margin-left: 15px;
                transition: all 0.2s ease;
                padding: 4px;
                border-radius: 6px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .notification-close:hover {
                background: #f3f4f6;
                color: #374151;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            @media (max-width: 480px) {
                .notification {
                    left: 20px;
                    right: 20px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Close notification on button click
    notification.querySelector('.notification-close').addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto-remove after duration
    const autoRemoveTimer = setTimeout(() => {
        closeNotification(notification);
    }, duration);
    
    // Function to close notification
    function closeNotification(notificationElement) {
        clearTimeout(autoRemoveTimer);
        notificationElement.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => {
            if (notificationElement.parentElement) {
                notificationElement.remove();
            }
        }, 300);
    }
    
    return notification;
}

// ============================================================================
// PERFORMANCE OPTIMIZATIONS
// ============================================================================

// Debounce function for scroll/resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll/resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================================================
// ERROR HANDLING
// ============================================================================
window.addEventListener('error', function(e) {
    console.error('❌ JavaScript Error:', e.message, e.filename, e.lineno);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('❌ Unhandled Promise Rejection:', e.reason);
});

// ============================================================================
// ACCESSIBILITY FEATURES
// ============================================================================

// Focus trap for modals
document.addEventListener('keydown', function(e) {
    const activeModal = document.querySelector('.modal.active');
    if (!activeModal || e.key !== 'Tab') return;
    
    const focusableElements = activeModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        }
    } else {
        // Tab
        if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
});

// Skip to content link
const skipLink = document.querySelector('.skip-to-content');
if (skipLink) {
    skipLink.addEventListener('click', function(e) {
        e.preventDefault();
        const mainContent = document.querySelector('main') || document.querySelector('.hero');
        if (mainContent) {
            mainContent.setAttribute('tabindex', '-1');
            mainContent.focus();
            setTimeout(() => {
                mainContent.removeAttribute('tabindex');
            }, 1000);
        }
    });
}

// ============================================================================
// SERVICE WORKER REGISTRATION (FOR PWA)
// ============================================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('✅ ServiceWorker registered:', registration.scope);
            })
            .catch(error => {
                console.log('❌ ServiceWorker registration failed:', error);
            });
    });
}

// ============================================================================
// OFFLINE DETECTION
// ============================================================================
window.addEventListener('online', () => {
    showNotification('✅ You are back online', 'success', 3000);
});

window.addEventListener('offline', () => {
    showNotification('⚠️ You are currently offline', 'warning', 5000);
});

// ============================================================================
// ANALYTICS (EXAMPLE - REPLACE WITH YOUR ANALYTICS CODE)
// ============================================================================
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    
    // Log for debugging
    console.log(`📊 Event tracked: ${category} - ${action} - ${label}`);
}

// Track page views
trackEvent('page_view', 'view', window.location.pathname);

// ============================================================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ============================================================================
window.AmolElectricals = {
    showNotification,
    openProductModal,
    closeProductModal,
    animateCounter,
    trackEvent
};

console.log('🎉 Amol Electricals JavaScript loaded successfully!');