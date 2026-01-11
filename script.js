// script.js - Complete Enhanced JavaScript for Amol Electricals

// ============================================================================
// GLOBAL PRODUCT DATA
// ============================================================================
const productDatabase = {
    'current-main': {
        id: 'current-main',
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
            { label: 'Standards Compliance', value: 'IEC 61869, IEEE C57.13, IS 2705' },
            { label: 'Material', value: 'High-grade electrical steel' },
            { label: 'Mounting Options', value: 'Panel, DIN Rail, Surface' },
            { label: 'IP Rating', value: 'IP54 to IP67' },
            { label: 'Weight', value: '0.5kg to 50kg' }
        ],
        variants: ['nylon-abs-ct', 'resin-cast-ct', 'window-type-ct']
    },
    'nylon-abs-ct': {
        id: 'nylon-abs-ct',
        title: 'Nylon/ABS Current Transformer',
        category: 'Current Transformers',
        description: 'Lightweight current transformers constructed with Nylon/ABS material offering moderate protection for general applications. Ideal for indoor installations where insulation properties, cost-effectiveness, and ease of installation are prioritized. Features excellent dielectric strength and mechanical durability for reliable performance in commercial and light industrial applications.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Material', value: 'Nylon/ABS Composite' },
            { label: 'Protection Rating', value: 'IP54' },
            { label: 'Weight Range', value: '0.5kg - 2kg' },
            { label: 'Application', value: 'Indoor, General Purpose' },
            { label: 'Accuracy Class', value: '0.5, 1.0, 3.0' },
            { label: 'Primary Current', value: 'Up to 3000A' },
            { label: 'Mounting', value: 'Panel/DIN Rail Mount' },
            { label: 'Dielectric Strength', value: '3kV for 1 minute' },
            { label: 'Operating Temp', value: '-20°C to +70°C' },
            { label: 'Dimensions', value: 'Custom sizes available' }
        ]
    },
    'resin-cast-ct': {
        id: 'resin-cast-ct',
        title: 'Resin Cast Current Transformer',
        category: 'Current Transformers',
        description: 'Rugged construction with epoxy resin encapsulation providing enhanced mechanical strength, weather resistance, and excellent insulation properties. Suitable for harsh industrial environments and outdoor applications including substations, industrial plants, and outdoor distribution systems. Features superior protection against moisture, dust, and chemical exposure.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Material', value: 'Epoxy Resin' },
            { label: 'Protection Rating', value: 'IP65/IP67' },
            { label: 'Mechanical Strength', value: 'High Impact Resistance' },
            { label: 'Application', value: 'Outdoor/Harsh Environments' },
            { label: 'Weather Resistance', value: 'UV Resistant' },
            { label: 'Temperature Range', value: '-40°C to +120°C' },
            { label: 'Chemical Resistance', value: 'Excellent' },
            { label: 'Flame Retardant', value: 'UL94 V-0' },
            { label: 'Accuracy Class', value: '0.2, 0.5, 1.0' },
            { label: 'Primary Current', value: 'Up to 5000A' }
        ]
    },
    'window-type-ct': {
        id: 'window-type-ct',
        title: 'Window Type Current Transformer',
        category: 'Current Transformers',
        description: 'Rectangular window CTs designed for busbar applications with easy installation and maintenance-free operation. Perfect for panel mounting in industrial and commercial settings where space optimization and easy maintenance are critical requirements.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Type', value: 'Window/Rectangular' },
            { label: 'Application', value: 'Busbar Systems' },
            { label: 'Installation', value: 'Easy, Maintenance-free' },
            { label: 'Mounting', value: 'Panel Mount' },
            { label: 'Accuracy Class', value: '0.5, 1.0, 3.0' },
            { label: 'Window Size', value: 'Custom sizes available' },
            { label: 'Primary Current', value: 'Up to 4000A' },
            { label: 'Burden', value: '5VA to 30VA' },
            { label: 'Insulation', value: 'Class F' },
            { label: 'Protection Rating', value: 'IP55' }
        ]
    },
    'control-main': {
        id: 'control-main',
        title: 'Control Transformers - Complete Range',
        category: 'Control Transformers',
        description: 'Our control transformers provide stable, clean power for control circuits in industrial automation, motor controls, PLC systems, and instrumentation. Designed for reliable performance in demanding industrial environments with various input/output voltage combinations and high efficiency ratings.',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        specs: [
            { label: 'Input Voltage', value: '110V, 220V, 240V, 415V, 480V' },
            { label: 'Output Voltage', value: '24V, 110V, 120V, 240V' },
            { label: 'Power Rating', value: '25VA to 5000VA' },
            { label: 'Frequency', value: '50/60 Hz' },
            { label: 'Efficiency', value: '>90%' },
            { label: 'Insulation Class', value: 'Class I & II' },
            { label: 'Cooling', value: 'Natural Air Cooled' },
            { label: 'Mounting', value: 'Panel/DIN Rail/Surface' },
            { label: 'Noise Level', value: '<55 dB' },
            { label: 'Temperature Rise', value: '<55°C' }
        ],
        variants: ['single-phase-ct', 'three-phase-ct', 'custom-panel-ct']
    },
    'single-phase-ct': {
        id: 'single-phase-ct',
        title: 'Single Phase Control Transformer',
        category: 'Control Transformers',
        description: 'Designed for control circuits requiring single-phase input with stable output voltage for instrumentation and automation systems. Compact design ideal for panel mounting in limited spaces.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Phase', value: 'Single Phase' },
            { label: 'Power Rating', value: '25VA - 500VA' },
            { label: 'Input Voltage', value: '110V - 480V' },
            { label: 'Output Voltage', value: '24V, 110V, 120V' },
            { label: 'Mounting', value: 'Panel/DIN Rail' },
            { label: 'Dimensions', value: 'Compact' },
            { label: 'Efficiency', value: '>92%' },
            { label: 'Insulation', value: 'Class B' }
        ]
    },
    'three-phase-ct': {
        id: 'three-phase-ct',
        title: 'Three Phase Control Transformer',
        category: 'Control Transformers',
        description: 'For industrial settings requiring three-phase control circuits for motors, PLCs, and heavy automation systems with high power requirements and reliable performance.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Phase', value: 'Three Phase' },
            { label: 'Application', value: 'Industrial Automation' },
            { label: 'Power Rating', value: '500VA - 5000VA' },
            { label: 'Input Voltage', value: '380V - 480V' },
            { label: 'Output Voltage', value: '110V, 240V' },
            { label: 'Mounting', value: 'Surface/Panel' },
            { label: 'Cooling', value: 'Natural/Forced' },
            { label: 'Efficiency', value: '>95%' }
        ]
    },
    'custom-panel-ct': {
        id: 'custom-panel-ct',
        title: 'Custom Panel Transformers',
        category: 'Control Transformers',
        description: 'Tailored designs for specific industrial panel requirements with custom voltage ratios, mounting options, and special environmental protection for unique applications.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Design', value: 'Custom/Made to Order' },
            { label: 'Application', value: 'Panel Integration' },
            { label: 'Voltage Ratios', value: 'Custom' },
            { label: 'Mounting Options', value: 'Custom' },
            { label: 'Environmental', value: 'Special Protection' },
            { label: 'Lead Time', value: '4-6 weeks' },
            { label: 'Minimum Order', value: '50 units' }
        ]
    },
    'power-main': {
        id: 'power-main',
        title: 'Power Transformers - Complete Range',
        category: 'Power Transformers',
        description: 'High-capacity transformers designed for power distribution and transmission applications. Built with advanced cooling systems, superior insulation materials, and robust construction for long-term reliability in demanding environments.',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        specs: [
            { label: 'Power Rating', value: '100kVA to 100MVA' },
            { label: 'Voltage Class', value: 'Up to 400kV' },
            { label: 'Frequency', value: '50/60 Hz' },
            { label: 'Vector Group', value: 'Dyn11, Yyn0, YNd1' },
            { label: 'Impedance', value: '4% to 12%' },
            { label: 'No Load Loss', value: 'As per IS 2026' },
            { label: 'Load Loss', value: 'As per IS 2026' },
            { label: 'Sound Level', value: 'As per NEMA TR-1' },
            { label: 'Cooling Type', value: 'ONAN, ONAF, OFAF' },
            { label: 'Efficiency', value: '>99% at full load' }
        ],
        variants: ['distribution-transformer', 'generator-transformer', 'furnace-transformer']
    },
    'distribution-transformer': {
        id: 'distribution-transformer',
        title: 'Distribution Transformers',
        category: 'Power Transformers',
        description: 'Medium voltage transformers for power distribution networks with excellent load handling capacity and energy efficiency, designed for long-term reliability in utility applications.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Voltage Class', value: '11kV/33kV' },
            { label: 'Application', value: 'Power Distribution' },
            { label: 'Power Rating', value: '100kVA - 2500kVA' },
            { label: 'Efficiency', value: 'High Efficiency' },
            { label: 'Cooling', value: 'ONAN' },
            { label: 'Noise Level', value: '<65 dB' },
            { label: 'Standards', value: 'IS 2026, IEC 60076' }
        ]
    },
    'generator-transformer': {
        id: 'generator-transformer',
        title: 'Generator Transformers',
        category: 'Power Transformers',
        description: 'Step-up transformers for power generation plants connecting generators to transmission grids with high reliability and exceptional performance under demanding conditions.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Application', value: 'Generator Step-up' },
            { label: 'Power Plant Type', value: 'Thermal/Hydro/Nuclear' },
            { label: 'Power Rating', value: '10MVA - 500MVA' },
            { label: 'Voltage Class', value: 'Up to 400kV' },
            { label: 'Capacity', value: 'High Capacity' },
            { label: 'Reliability', value: 'High Reliability' }
        ]
    },
    'furnace-transformer': {
        id: 'furnace-transformer',
        title: 'Furnace Transformers',
        category: 'Power Transformers',
        description: 'Special transformers for electric arc furnaces and industrial heating applications with high current capacity and rugged construction for extreme operating conditions.',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        specs: [
            { label: 'Application', value: 'Arc Furnace/Heating' },
            { label: 'Current Capacity', value: 'High Current' },
            { label: 'Construction', value: 'Rugged Industrial' },
            { label: 'Operating Temp', value: 'Up to 200°C' },
            { label: 'Special Features', value: 'Thermal Management' }
        ]
    }
};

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
    initQuickViewButtons();
    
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
            menuIcon.className = menuToggle.classList.contains('active') 
                ? 'fas fa-times' 
                : 'fas fa-bars';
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
    overlay.addEventListener('click', toggleMobileMenu);
    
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
        link.addEventListener('click', toggleMobileMenu);
    });
    
    console.log('✅ Mobile navigation initialized');
}

// ============================================================================
// PRODUCT MODAL SYSTEM - ENHANCED
// ============================================================================
function initProductModal() {
    console.log('🔄 Initializing product modal system');
    
    const modal = document.getElementById('productModal');
    if (!modal) {
        console.warn('⚠️ Product modal not found');
        return;
    }
    
    // Set up modal close functionality
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProductModal);
    }
    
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
    
    console.log('✅ Product modal system initialized');
}

function openProductModal(productId) {
    console.log(`📦 Opening product modal for: ${productId}`);
    
    const modal = document.getElementById('productModal');
    const product = productDatabase[productId];
    
    if (!modal || !product) {
        console.error('❌ Product not found:', productId);
        showNotification('Product information not available. Please try again.', 'error');
        return;
    }
    
    // Show loading state
    showModalLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        // Update modal content
        updateModalContent(product);
        
        // Show modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Hide loading
        showModalLoading(false);
        
        // Focus trap for accessibility
        setupModalFocusTrap(modal);
        
        // Track analytics
        trackEvent('product_view', 'modal_open', productId);
        
        console.log(`✅ Modal opened for product: ${productId}`);
    }, 300);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Remove focus trap
    removeModalFocusTrap(modal);
    
    console.log('📦 Product modal closed');
}

function updateModalContent(product) {
    const modal = document.getElementById('productModal');
    
    // Update basic information
    modal.querySelector('#modalTitle').textContent = product.title;
    modal.querySelector('#modalCategory').textContent = product.category;
    modal.querySelector('#modalDescription').textContent = product.description;
    
    // Update image
    const modalImage = modal.querySelector('#modalImage');
    modalImage.src = product.image;
    modalImage.alt = product.title;
    
    // Update specifications
    const specsGrid = modal.querySelector('#modalSpecs');
    specsGrid.innerHTML = '';
    
    if (product.specs && product.specs.length > 0) {
        product.specs.forEach(spec => {
            const specItem = document.createElement('div');
            specItem.className = 'modal-spec-item';
            specItem.innerHTML = `
                <span class="spec-label">${spec.label}</span>
                <span class="spec-value">${spec.value}</span>
            `;
            specsGrid.appendChild(specItem);
        });
    } else {
        specsGrid.innerHTML = '<div class="no-specs">No specifications available for this product.</div>';
    }
    
    // Update variants section if available
    if (product.variants && product.variants.length > 0) {
        updateModalVariants(product.variants);
    }
}

function updateModalVariants(variantIds) {
    const modal = document.getElementById('productModal');
    let variantsSection = modal.querySelector('.modal-variants');
    
    if (!variantsSection) {
        variantsSection = document.createElement('div');
        variantsSection.className = 'modal-variants';
        variantsSection.innerHTML = `
            <h4><i class="fas fa-layer-group"></i> Available Variants</h4>
            <div class="variants-grid"></div>
        `;
        modal.querySelector('.modal-body').insertBefore(variantsSection, modal.querySelector('.modal-actions'));
    }
    
    const variantsGrid = variantsSection.querySelector('.variants-grid');
    variantsGrid.innerHTML = '';
    
    variantIds.forEach(variantId => {
        const variant = productDatabase[variantId];
        if (variant) {
            const variantCard = document.createElement('div');
            variantCard.className = 'variant-card';
            variantCard.innerHTML = `
                <h5>${variant.title}</h5>
                <p>${variant.description.substring(0, 100)}...</p>
                <button class="btn btn-small btn-outline" onclick="openProductModal('${variantId}')">
                    <i class="fas fa-eye"></i> View Details
                </button>
            `;
            variantsGrid.appendChild(variantCard);
        }
    });
}

function showModalLoading(show) {
    const modal = document.getElementById('productModal');
    let loading = modal.querySelector('.modal-loading');
    
    if (show) {
        if (!loading) {
            loading = document.createElement('div');
            loading.className = 'modal-loading';
            loading.innerHTML = '<i class="fas fa-spinner"></i>';
            modal.querySelector('.modal-content').appendChild(loading);
        }
        loading.style.display = 'flex';
    } else if (loading) {
        loading.style.display = 'none';
    }
}

function setupModalFocusTrap(modal) {
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    modal._focusTrap = {
        firstElement,
        lastElement,
        handleKeydown: (e) => {
            if (e.key !== 'Tab') return;
            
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
        }
    };
    
    document.addEventListener('keydown', modal._focusTrap.handleKeydown);
    
    // Focus first element
    setTimeout(() => {
        firstElement.focus();
    }, 100);
}

function removeModalFocusTrap(modal) {
    if (modal._focusTrap) {
        document.removeEventListener('keydown', modal._focusTrap.handleKeydown);
        delete modal._focusTrap;
    }
}

// ============================================================================
// QUICK VIEW BUTTONS
// ============================================================================
function initQuickViewButtons() {
    console.log('👁️ Initializing quick view buttons');
    
    // Add quick view buttons to all product cards
    document.querySelectorAll('.sub-product-card').forEach(card => {
        const productId = card.getAttribute('data-product');
        if (!productId) return;
        
        // Create quick view button if not exists
        let quickViewBtn = card.querySelector('.quick-view-btn');
        if (!quickViewBtn) {
            quickViewBtn = document.createElement('button');
            quickViewBtn.className = 'quick-view-btn';
            quickViewBtn.innerHTML = '<i class="fas fa-eye"></i> Quick View';
            quickViewBtn.setAttribute('aria-label', `Quick view ${productId}`);
            
            // Add to card
            const quickViewContainer = card.querySelector('.quick-view') || card.querySelector('.product-tags');
            if (quickViewContainer) {
                quickViewContainer.appendChild(quickViewBtn);
            } else {
                card.querySelector('.sub-product-content')?.appendChild(quickViewBtn);
            }
        }
        
        // Add click event
        quickViewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openProductModal(productId);
        });
    });
    
    // Add click events to main product displays
    document.querySelectorAll('.main-product-display').forEach(display => {
        const productId = display.getAttribute('id');
        if (productId && productDatabase[productId]) {
            display.addEventListener('click', (e) => {
                if (!e.target.closest('button') && !e.target.closest('a')) {
                    openProductModal(productId);
                }
            });
        }
    });
    
    // Add click events to product images
    document.querySelectorAll('.main-product-image').forEach(image => {
        const parent = image.closest('.main-product-display');
        if (parent) {
            const productId = parent.getAttribute('id');
            if (productId && productDatabase[productId]) {
                image.style.cursor = 'pointer';
                image.addEventListener('click', () => {
                    openProductModal(productId);
                });
            }
        }
    });
    
    console.log('✅ Quick view buttons initialized');
}

// ============================================================================
// PRODUCT FILTER
// ============================================================================
function initProductFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const categorySections = document.querySelectorAll('.category-section');
    
    if (filterTabs.length === 0 || categorySections.length === 0) {
        console.log('⚠️ Product filter elements not found');
        return;
    }
    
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
                    
                    // Initialize quick view for newly shown products
                    setTimeout(() => {
                        initQuickViewButtons();
                    }, 100);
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
            
            // Track analytics
            trackEvent('product_filter', 'category_select', category);
            
            console.log(`🏷️ Filtered to: ${category}`);
        });
    });
    
    // Activate initial tab based on URL hash
    const hash = window.location.hash.substring(1);
    if (hash) {
        const initialTab = document.querySelector(`.filter-tab[data-category="${hash}"]`);
        if (initialTab) {
            setTimeout(() => {
                initialTab.click();
            }, 100);
        }
    }
    
    console.log('✅ Product filter initialized');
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
// OTHER INITIALIZATION FUNCTIONS (from previous code)
// ============================================================================

function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });
}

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
    
    document.querySelectorAll('[data-has-counter]').forEach(element => {
        counterObserver.observe(element);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-counter')) || 
                   parseInt(element.textContent.replace(/[^0-9]/g, '')) || 0;
    const suffix = element.getAttribute('data-suffix') || '';
    
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }
    }, 30);
}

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
            } else {
                item.classList.remove('active');
                answer.classList.remove('active');
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
}

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateContactForm()) {
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await simulateAPICall();
            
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
}

function validateContactForm() {
    const requiredFields = document.querySelectorAll('#contactForm [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            clearFieldError(field);
        }
    });
    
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
}

function clearFieldError(field) {
    const error = field.parentNode.querySelector('.field-error');
    if (error) error.remove();
    field.classList.remove('error');
}

async function simulateAPICall() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true });
        }, 1500);
    });
}

function initLogoSlider() {
    const logoSlider = document.querySelector('.logo-slider');
    if (!logoSlider) return;
    
    logoSlider.addEventListener('mouseenter', () => {
        logoSlider.style.animationPlayState = 'paused';
    });
    
    logoSlider.addEventListener('mouseleave', () => {
        logoSlider.style.animationPlayState = 'running';
    });
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initButtonAnimations() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('btn-ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentElement === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    });
}

function initParallaxEffects() {
    // Implementation
}

function initImageLazyLoading() {
    if (!('IntersectionObserver' in window)) return;
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

function initPageSpecificFeatures() {
    // Implementation
}

function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    console.log(`📊 Event: ${category} - ${action} - ${label}`);
}

// ============================================================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ============================================================================
window.AmolElectricals = {
    openProductModal,
    closeProductModal,
    showNotification,
    productDatabase
};

console.log('🎉 Amol Electricals JavaScript loaded successfully!');