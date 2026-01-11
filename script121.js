// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Loaded - Initializing navigation');
    
    // Add loaded class to header
    setTimeout(() => {
        const header = document.querySelector('.header');
        if (header) {
            header.classList.add('loaded');
            console.log('Header loaded class added');
        }
    }, 100);
    
    // MOBILE MENU FIX - Create overlay if it doesn't exist
    if (!document.querySelector('.nav-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
        console.log('Created nav overlay');
    }
    
    const overlay = document.querySelector('.nav-overlay');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    console.log('Elements found:', {
        overlay: !!overlay,
        menuToggle: !!menuToggle,
        navMenu: !!navMenu
    });
    
    // Improved mobile menu toggle with better icon handling
    function toggleMobileMenu() {
        console.log('Toggle mobile menu called');
        if (!menuToggle || !navMenu || !overlay) {
            console.error('Missing menu elements');
            return;
        }
        
        const isActive = navMenu.classList.contains('active');
        console.log('Menu is currently active:', isActive);
        
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Toggle menu icon - more reliable method
        const menuIcon = menuToggle.querySelector('i');
        if (menuIcon) {
            if (menuToggle.classList.contains('active')) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
                console.log('Changed icon to fa-times');
            } else {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                console.log('Changed icon to fa-bars');
            }
        }
        
        console.log('Menu toggled. New state:', navMenu.classList.contains('active'));
    }
    
    // Mobile Navigation Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            console.log('Menu toggle clicked');
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });
    } else {
        console.error('Menu toggle button not found');
    }
    
    // Close mobile menu when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            console.log('Overlay clicked');
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });
    }
    
    // SIMPLE NAVIGATION HANDLING - This is the key fix
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Nav link clicked:', this.getAttribute('href'));
            
            const href = this.getAttribute('href');
            
            // Close mobile menu if it's open
            if (navMenu && navMenu.classList.contains('active')) {
                console.log('Closing mobile menu');
                toggleMobileMenu();
            }
            
            // Handle same-page anchors differently
            if (href.startsWith('#')) {
                // It's a same-page anchor link
                e.preventDefault();
                console.log('Handling same-page anchor:', href);
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                    console.log('Scrolled to:', href);
                }
            } 
            // For page links (about.html, products.html, contact.html), 
            // let the browser handle the navigation normally
            // No need to prevent default or do anything else
            else {
                console.log('External page link, allowing browser to handle:', href);
                // The browser will navigate to the page
                // The menu will be closed by the toggleMobileMenu() call above
            }
        });
    });
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            console.log('Escape key pressed, closing menu');
            toggleMobileMenu();
        }
    });
    
    // Close mobile menu when clicking outside on desktop
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            menuToggle && !menuToggle.contains(e.target)) {
            console.log('Clicked outside menu, closing');
            toggleMobileMenu();
        }
    });
    
    // Sticky Header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }
    
    // Smooth scrolling for same-page anchors only
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                console.log('Smooth scroll to:', href);
            }
        });
    });
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Trigger element-specific animations
                if (entry.target.classList.contains('animate-on-scroll')) {
                    entry.target.style.animationDelay = entry.target.dataset.delay || '0s';
                }
                
                // Trigger child animations
                const children = entry.target.querySelectorAll('.animate-on-scroll');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animated');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe all animate-on-scroll elements
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
    
    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Counter Animation for Stats
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString() + (element.dataset.suffix || '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString() + (element.dataset.suffix || '');
            }
        }, 16);
    }
    
    // Initialize counters when in viewport
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
                    if (!isNaN(target)) {
                        setTimeout(() => {
                            animateCounter(counter, target);
                        }, 500);
                    }
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    // Observe stats sections
    document.querySelectorAll('.stats-section, .hero-stats, .global-stats').forEach(section => {
        counterObserver.observe(section);
    });
    
    // FAQ Functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = faqItem.querySelector('.faq-icon i');
            
            if (!answer || !icon) return;
            
            // Toggle active class
            faqItem.classList.toggle('active');
            answer.classList.toggle('active');
            
            // Rotate icon
            if (faqItem.classList.contains('active')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
            
            // Close other FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    const otherFaqItem = otherQuestion.parentElement;
                    const otherAnswer = otherFaqItem.querySelector('.faq-answer');
                    const otherIcon = otherFaqItem.querySelector('.faq-icon i');
                    
                    if (otherFaqItem && otherAnswer && otherIcon) {
                        otherFaqItem.classList.remove('active');
                        otherAnswer.classList.remove('active');
                        otherIcon.style.transform = 'rotate(0deg)';
                    }
                }
            });
        });
    });
    
    // Form Submission with Animation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name')?.value || '',
                email: document.getElementById('email')?.value || '',
                phone: document.getElementById('phone')?.value || '',
                company: document.getElementById('company')?.value || '',
                product: document.getElementById('product')?.value || '',
                subject: document.getElementById('subject')?.value || '',
                message: document.getElementById('message')?.value || ''
            };
            
            // Validate form
            if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!validateEmail(formData.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state with animation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (!submitBtn) return;
            
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            submitBtn.style.transform = 'scale(0.95)';
            
            // Simulate API call with animation
            setTimeout(() => {
                submitBtn.style.transform = 'scale(1)';
                showNotification('Thank you for your message! Our team will contact you within 24 hours.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Add success animation
                submitBtn.classList.add('pulse');
                setTimeout(() => {
                    submitBtn.classList.remove('pulse');
                }, 2000);
            }, 1500);
        });
    }
    
    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Notification function with animation
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // Close notification on button click
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        });
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.transform = 'translateX(100%)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Initialize hover animations
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
        });
    });
    
    // Add parallax effect to hero images
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image img');
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // Loading screen animation
    window.addEventListener('load', () => {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.visibility = 'hidden';
            }, 500);
        }
    });
    
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentElement) {
                    ripple.remove();
                }
            }, 600);
        });
    });
    
    console.log('Navigation initialization complete');
});

// Product Gallery Animation for Products Page
if (document.querySelector('.product-gallery')) {
    const productImages = document.querySelectorAll('.product-image img');
    
    productImages.forEach(image => {
        image.addEventListener('mouseenter', () => {
            image.style.transform = 'scale(1.1) rotate(1deg)';
        });
        
        image.addEventListener('mouseleave', () => {
            image.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Product filter animation
    const filterTabs = document.querySelectorAll('.filter-tab');
    const productCategories = document.querySelectorAll('.category-section');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            
            // Animate current tab
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            tab.style.transform = 'scale(0.95)';
            setTimeout(() => {
                tab.style.transform = 'scale(1)';
            }, 150);
            
            // Show selected category with animation
            productCategories.forEach(cat => {
                if (cat.id === `${category}-category`) {
                    cat.style.display = 'block';
                    cat.style.opacity = '0';
                    cat.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        cat.style.opacity = '1';
                        cat.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    cat.style.display = 'none';
                }
            });
        });
    });
}