// --- 1. FANTASTIC PRE-LOADER & ENTRANCE SEQUENCER ---
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    
    // Wait 1.5s for the user to admire the splash screen
    setTimeout(function() {
        preloader.style.opacity = '0';
        
        // THE MAGIC TRIGGER: This adds the class that starts the Navbar & Header animations!
        document.body.classList.add('loaded');
        
        setTimeout(function() { 
            preloader.style.visibility = 'hidden'; 
            preloader.style.display = 'none'; 
            
            // Initialize AOS *AFTER* the preloader is gone so scroll animations are perfectly timed
            if (typeof AOS !== 'undefined') {
                AOS.init({ once: true, offset: 20, duration: 800 });
            }
            
        }, 800); // Wait for the 800ms fade transition to finish
    }, 1500); 
});

// --- 2. NAVBAR SMART SCROLL (Hide on Scroll Down) ---
let lastScrollTop = 0;
const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // If scrolling down and past the initial top area
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('navbar-hidden');
    } else {
        // Scrolling up
        navbar.classList.remove('navbar-hidden');
    }
    lastScrollTop = scrollTop;
});

// Initialize Tooltips & Popovers
document.addEventListener('DOMContentLoaded', function() {
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        const tooltipList = [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));

        const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
        const popoverList =[...popoverTriggerList].map(el => new bootstrap.Popover(el));
    }
});

// --- 3. MODAL CONTROLLER ---
function openModal(imgSrc) {
    document.getElementById('modalImage').src = imgSrc;
    if (typeof bootstrap !== 'undefined') {
        const imgModal = new bootstrap.Modal(document.getElementById('imageModal'));
        imgModal.show();
    }
}

// --- 4. TOAST CONTROLLER (FIXED) ---
const newsletterBtn = document.getElementById('newsletterBtn');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', function() {
        if (typeof bootstrap !== 'undefined') {
            const toast = new bootstrap.Toast(document.getElementById('newsletterToast'));
            toast.show();
            
            // Clear the input field
            const emailInput = document.getElementById('newsletterEmail');
            if (emailInput) emailInput.value = '';
        }
    });
}

// --- 5. SWEETALERT FORM SUBMIT (FIXED for Send Message) ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (typeof Swal !== 'undefined') {
            const isDark = document.body.classList.contains('dark-mode');
            Swal.fire({
                title: 'Message Sent!',
                text: 'Thank you for reaching out. We will get back to you soon.',
                icon: 'success',
                confirmButtonColor: '#00b4d8',
                background: isDark ? '#1e1e1e' : '#ffffff',
                color: isDark ? '#ffffff' : '#212529'
            });
        } else {
            // Fallback if SweetAlert is not loaded
            alert('Message Sent! Thank you for reaching out.');
        }
        this.reset();
    });
}

// --- 6. DARK MODE TOGGLE (FIXED) ---
const darkModeBtn = document.getElementById('darkModeToggle');
if (darkModeBtn) {
    // Check for saved preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeBtn.innerHTML = '<i class="fas fa-sun text-warning fs-5"></i>';
        darkModeBtn.setAttribute('data-bs-original-title', 'Enable Light Mode');
        darkModeBtn.setAttribute('title', 'Enable Light Mode');
    } else {
        darkModeBtn.innerHTML = '<i class="fas fa-moon fs-5" style="color: #00b4d8;"></i>';
        darkModeBtn.setAttribute('data-bs-original-title', 'Enable Dark Mode');
        darkModeBtn.setAttribute('title', 'Enable Dark Mode');
    }

    darkModeBtn.addEventListener('click', function() {
        // Toggle the dark-mode class on the body
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        // Save preference
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
        
        // 1. Change the Icon (FIXED: Better visibility)
        if (isDark) {
            darkModeBtn.innerHTML = '<i class="fas fa-sun text-warning fs-5" style="color: #ffc107 !important; filter: drop-shadow(0 0 5px rgba(255,193,7,0.5));"></i>';
        } else {
            darkModeBtn.innerHTML = '<i class="fas fa-moon fs-5" style="color: #00b4d8 !important; filter: drop-shadow(0 0 5px rgba(0,180,216,0.5));"></i>';
        }

        // 2. Change the Tooltip Text
        const newTooltipText = isDark ? 'Enable Light Mode' : 'Enable Dark Mode';
        darkModeBtn.setAttribute('data-bs-original-title', newTooltipText);
        darkModeBtn.setAttribute('title', newTooltipText);

        // 3. Hide the tooltip momentarily so it resets nicely
        if (typeof bootstrap !== 'undefined') {
            const tooltipInstance = bootstrap.Tooltip.getInstance(darkModeBtn);
            if (tooltipInstance) {
                tooltipInstance.hide();
            }
        }
    });
}

// --- 7. BACK TO TOP BUTTON LOGIC ---
const backToTopBtn = document.getElementById('backToTopBtn');
if (backToTopBtn) {
    // Show/Hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 400) {
            // Show button if scrolled down 400px
            backToTopBtn.classList.add('show');
        } else {
            // Hide button if near the top
            backToTopBtn.classList.remove('show');
        }
    });

    // Smooth scroll to top when clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// --- 8. FOOTER NEWSLETTER FORM SUBMIT (FIXED for Subscribe button) ---
const footerNewsletterForm = document.getElementById('footerNewsletterForm');
if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('.footer-newsletter-input');
        const email = emailInput ? emailInput.value : '';
        
        if (email) {
            if (typeof Swal !== 'undefined') {
                const isDark = document.body.classList.contains('dark-mode');
                Swal.fire({
                    title: 'Subscribed!',
                    text: 'Thank you for subscribing to our newsletter.',
                    icon: 'success',
                    confirmButtonColor: '#00b4d8',
                    background: isDark ? '#1e1e1e' : '#ffffff',
                    color: isDark ? '#ffffff' : '#212529',
                    timer: 2000,
                    timerProgressBar: true
                });
            } else {
                alert('Thank you for subscribing!');
            }
            
            // Clear the input
            emailInput.value = '';
        } else {
            // Show error if email is empty
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    title: 'Error',
                    text: 'Please enter your email address.',
                    icon: 'error',
                    confirmButtonColor: '#00b4d8'
                });
            } else {
                alert('Please enter your email address.');
            }
        }
    });
}

// --- 9. MAIN NEWSLETTER SECTION BUTTON (FIXED for Subscribe button) ---
const mainNewsletterBtn = document.querySelector('.newsletter-floating-card .newsletter-btn');
if (mainNewsletterBtn) {
    mainNewsletterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const emailInput = document.querySelector('.newsletter-floating-card .newsletter-input');
        const email = emailInput ? emailInput.value : '';
        
        if (email) {
            if (typeof Swal !== 'undefined') {
                const isDark = document.body.classList.contains('dark-mode');
                Swal.fire({
                    title: 'Subscribed!',
                    text: 'Thank you for subscribing to our newsletter.',
                    icon: 'success',
                    confirmButtonColor: '#00b4d8',
                    background: isDark ? '#1e1e1e' : '#ffffff',
                    color: isDark ? '#ffffff' : '#212529',
                    timer: 2000
                });
            } else {
                alert('Thank you for subscribing!');
            }
            
            emailInput.value = '';
            
            // Also show toast if available
            if (typeof bootstrap !== 'undefined') {
                const toast = new bootstrap.Toast(document.getElementById('newsletterToast'));
                toast.show();
            }
        } else {
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    title: 'Error',
                    text: 'Please enter your email address.',
                    icon: 'error',
                    confirmButtonColor: '#00b4d8'
                });
            } else {
                alert('Please enter your email address.');
            }
        }
    });
}

// --- 10. INTERACTIVE PLUGINS FUNCTIONS ---
// 1. Alert
function showCustomAlert() {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-info alert-dismissible fade show position-fixed top-50 start-50 translate-middle shadow-lg';
    alertDiv.style.zIndex = '10000';
    alertDiv.innerHTML = `
        <strong><i class="fas fa-exclamation-triangle me-2"></i>Alert Triggered!</strong> 
        Plugin #1 - Bootstrap Alert in action.
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    document.body.appendChild(alertDiv);
    
    // Auto remove after 3 seconds
    setTimeout(function() {
        if (alertDiv.parentNode) alertDiv.remove();
    }, 3000);
    
    updatePluginStatus('Alert shown!');
    addSuccessEffect(event.currentTarget);
}

// 2. Button Toggle
function toggleButtonState(btn) {
    const stateText = btn.querySelector('#btnStateText') || btn.querySelector('p');
    const icon = btn.querySelector('i');
    
    if (btn.classList.contains('active-plugin')) {
        btn.classList.remove('active-plugin');
        stateText.textContent = 'Click to toggle';
        icon.style.color = 'var(--bs-info)';
    } else {
        btn.classList.add('active-plugin');
        stateText.textContent = '✓ Active state';
        icon.style.color = '#28a745';
    }
    
    updatePluginStatus('Button state toggled!');
    addSuccessEffect(btn);
}

// 3. Carousel Modal
function openCarouselModal() {
    if (typeof bootstrap !== 'undefined') {
        const carouselModal = new bootstrap.Modal(document.getElementById('carouselPreviewModal'));
        carouselModal.show();
        updatePluginStatus('Carousel modal opened!');
        addSuccessEffect(event.currentTarget);
    }
}

// 4. Collapse Toggle
function toggleCollapse(card) {
    const collapseContent = card.nextElementSibling;
    if (collapseContent.style.display === 'none' || !collapseContent.style.display) {
        collapseContent.style.display = 'block';
        card.querySelector('h4').innerHTML = 'Collapse <small style="font-size:0.7rem">▼</small>';
    } else {
        collapseContent.style.display = 'none';
        card.querySelector('h4').innerHTML = 'Collapse <small style="font-size:0.7rem">▶</small>';
    }
    updatePluginStatus('Collapse toggled!');
    addSuccessEffect(card);
}

// 5. Dropdown
function showDropdownMenu(card) {
    const dropdown = card.nextElementSibling;
    const rect = card.getBoundingClientRect();
    
    dropdown.style.position = 'fixed';
    dropdown.style.top = rect.bottom + 10 + 'px';
    dropdown.style.left = rect.left + 'px';
    dropdown.style.display = 'block';
    
    // Close when clicking outside
    setTimeout(function() {
        document.addEventListener('click', function closeDropdown(e) {
            if (!dropdown.contains(e.target) && e.target !== card) {
                dropdown.style.display = 'none';
                document.removeEventListener('click', closeDropdown);
            }
        });
    }, 100);
    
    updatePluginStatus('Dropdown opened!');
}

function showSelected(option) {
    updatePluginStatus('Selected: ' + option);
    document.querySelectorAll('.dropdown-menu-custom').forEach(function(d) { 
        d.style.display = 'none'; 
    });
}

// 6. Modal
function openQuickModal() {
    if (typeof bootstrap !== 'undefined') {
        const modal = new bootstrap.Modal(document.getElementById('quickModal'));
        modal.show();
        updatePluginStatus('Modal opened!');
        addSuccessEffect(event.currentTarget);
    }
}

// 7. Offcanvas
function openOffcanvas() {
    if (typeof bootstrap !== 'undefined') {
        const offcanvas = new bootstrap.Offcanvas(document.getElementById('pluginOffcanvas'));
        offcanvas.show();
        updatePluginStatus('Offcanvas opened!');
        addSuccessEffect(event.currentTarget);
    }
}

// 8. Popover
function showPopover(element) {
    const content = element.getAttribute('data-popover-content');
    
    // Create custom popover
    const popover = document.createElement('div');
    popover.className = 'plugin-tooltip';
    popover.innerHTML = content;
    popover.style.position = 'fixed';
    
    const rect = element.getBoundingClientRect();
    popover.style.top = rect.top - 40 + 'px';
    popover.style.left = rect.left + 'px';
    
    document.body.appendChild(popover);
    
    setTimeout(function() {
        if (popover.parentNode) popover.remove();
    }, 2000);
    
    updatePluginStatus('Popover shown!');
    addSuccessEffect(element);
}

// 9. Scrollspy Simulation
function activateScrollspy(element) {
    element.classList.add('plugin-success');
    document.querySelectorAll('.plugin-card').forEach(function(c) { 
        c.style.opacity = '0.5'; 
    });
    element.style.opacity = '1';
    element.style.transform = 'scale(1.05)';
    
    updatePluginStatus('Scrollspy active - tracking this section!');
    
    setTimeout(function() {
        document.querySelectorAll('.plugin-card').forEach(function(c) {
            c.style.opacity = '1';
            c.style.transform = '';
        });
        element.classList.remove('plugin-success');
    }, 2000);
}

// 10. Tab Switch
function switchTabs(element) {
    const indicator = element.nextElementSibling;
    const activeSpan = indicator.querySelector('.tab-active');
    const inactiveSpan = indicator.querySelector('.tab-inactive');
    
    indicator.style.display = 'block';
    
    if (activeSpan.textContent.includes('Tab 1')) {
        activeSpan.textContent = 'Tab 2 Active';
        inactiveSpan.textContent = 'Tab 1';
        element.querySelector('h4').innerHTML = 'Tab <span class="text-accent">#2</span>';
    } else {
        activeSpan.textContent = 'Tab 1 Active';
        inactiveSpan.textContent = 'Tab 2';
        element.querySelector('h4').innerHTML = 'Tab <span class="text-accent">#1</span>';
    }
    
    updatePluginStatus('Tab switched!');
    addSuccessEffect(element);
    
    setTimeout(function() {
        indicator.style.display = 'none';
    }, 1500);
}

// 11. Toast
function showToast() {
    if (typeof bootstrap !== 'undefined') {
        const toast = new bootstrap.Toast(document.getElementById('pluginToast'));
        toast.show();
        updatePluginStatus('Toast notification shown!');
        addSuccessEffect(event.currentTarget);
    }
}

// 12. Tooltip
function showTooltip(element) {
    const content = element.getAttribute('data-tooltip');
    
    const tooltip = document.createElement('div');
    tooltip.className = 'plugin-tooltip';
    tooltip.innerHTML = content;
    tooltip.style.position = 'fixed';
    
    const rect = element.getBoundingClientRect();
    tooltip.style.top = rect.top - 35 + 'px';
    tooltip.style.left = rect.left + rect.width/2 - 40 + 'px';
    tooltip.setAttribute('id', 'active-tooltip');
    
    document.body.appendChild(tooltip);
}

function hideTooltip() {
    const tooltip = document.getElementById('active-tooltip');
    if (tooltip) tooltip.remove();
}

// 13. Preloader Simulation
function simulatePreloader() {
    const preloader = document.createElement('div');
    preloader.style.cssText = `
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        background: var(--bs-primary);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10001;
        opacity: 0.95;
        transition: opacity 0.5s;
    `;
    
    preloader.innerHTML = `
        <div style="text-align: center;">
            <div class="bp-loader" style="margin: 0 auto;">
                <div class="bp-diamond-outer"></div>
                <div class="bp-diamond-inner"></div>
            </div>
            <div style="color: white; margin-top: 20px;">Loading simulation...</div>
        </div>
    `;
    
    document.body.appendChild(preloader);
    
    setTimeout(function() {
        preloader.style.opacity = '0';
        setTimeout(function() { 
            if (preloader.parentNode) preloader.remove(); 
        }, 500);
    }, 1500);
    
    updatePluginStatus('Preloader simulated!');
    addSuccessEffect(event.currentTarget);
}

// Utility Functions
function updatePluginStatus(message) {
    const statusEl = document.getElementById('pluginActivityStatus');
    if (statusEl) {
        statusEl.innerHTML = '⚡ ' + message;
    }
}

function addSuccessEffect(element) {
    element.classList.add('plugin-success');
    setTimeout(function() {
        element.classList.remove('plugin-success');
    }, 500);
}

function resetAllPlugins() {
    // Reset all plugin cards
    document.querySelectorAll('.plugin-card').forEach(function(card) {
        card.classList.remove('active-plugin', 'plugin-success');
        
        // Reset button state
        const btnText = card.querySelector('p');
        if (btnText && card.id === 'interactiveBtn') {
            btnText.textContent = 'Click to toggle';
        }
        
        // Reset collapse
        const collapse = card.nextElementSibling;
        if (collapse && collapse.classList.contains('collapse-content')) {
            collapse.style.display = 'none';
        }
        
        // Reset tab indicators
        const tabIndicators = card.nextElementSibling;
        if (tabIndicators && tabIndicators.classList.contains('tab-indicators')) {
            tabIndicators.style.display = 'none';
        }
        
        // Hide any open dropdowns
        document.querySelectorAll('.dropdown-menu-custom').forEach(function(d) { 
            d.style.display = 'none'; 
        });
    });
    
    // Remove any floating alerts
    document.querySelectorAll('.alert').forEach(function(a) { 
        a.remove(); 
    });
    
    // Reset status
    updatePluginStatus('All plugins reset!');
}