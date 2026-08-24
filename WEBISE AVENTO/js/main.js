// State Management
let currentState = {
    selectedColor: 'black',
    selectedBattery: 'standard',
    selectedAccessoryPreview: null
};

// Initialize the app when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCustomization();
    initializeScrollAnimations();
});

// Navigation System
function initializeNavigation() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Customization System
function initializeCustomization() {
    // Color selection
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const colorLabel = document.getElementById('colorLabel');
    const customizeImage = document.getElementById('customizeImage');
    const accessoryChecks = document.querySelectorAll('.accessory-check');

    function updateCustomizePreview(imageUrl) {
        if (!customizeImage || !imageUrl) {
            return;
        }

        customizeImage.style.opacity = '0';
        setTimeout(() => {
            customizeImage.src = imageUrl;
            customizeImage.style.opacity = '1';
        }, 200);
    }
    
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            // Remove active class from all swatches
            colorSwatches.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked swatch
            this.classList.add('active');
            
            // Update state and UI
            const color = this.getAttribute('data-color');
            const imageUrl = this.getAttribute('data-image');
            currentState.selectedColor = color;
            currentState.selectedAccessoryPreview = null;

            accessoryChecks.forEach(check => {
                check.checked = false;
            });
            
            if (colorLabel && PRODUCT_DATA.colors[color]) {
                colorLabel.textContent = PRODUCT_DATA.colors[color].name;
            }
            
            updateCustomizePreview(imageUrl);
        });
    });
    
    // Battery selection
    const batteryBtns = document.querySelectorAll('.battery-btn');
    
    batteryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            batteryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentState.selectedBattery = this.getAttribute('data-battery');
        });
    });
    
    // Accessory preview radios
    accessoryChecks.forEach(check => {
        check.addEventListener('change', function() {
            if (this.checked) {
                currentState.selectedAccessoryPreview = this.value;
                updateCustomizePreview(this.getAttribute('data-image'));
            }
        });
    });
    
    // Add to cart button
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            addToCart();
        });
    }
}

// Add to Cart Function
function addToCart() {
    const btn = document.getElementById('addToCartBtn');
    const originalText = btn.textContent;
    
    btn.textContent = 'ADDING...';
    btn.style.opacity = '0.7';
    
    setTimeout(() => {
        btn.textContent = '✓ ADDED!';
        
        // Show success notification
        showNotification('Added to cart successfully!');
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.opacity = '1';
        }, 2000);
    }, 800);
}

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        box-shadow: 0 10px 40px rgba(110, 231, 234, 0.28);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Scroll Animations
function initializeScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.spec-item, .section-title');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(el);
    });
}
