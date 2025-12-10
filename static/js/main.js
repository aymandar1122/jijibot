document.addEventListener('DOMContentLoaded', () => {
    // Enhanced Mobile Navigation
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', () => {
            navbarCollapse.classList.toggle('show');
            navbarToggler.setAttribute('aria-expanded', 
                navbarCollapse.classList.contains('show')
            );
        });
    }

    // Enhanced Smooth Scrolling with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const offset = 80; // Account for fixed navbar
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                history.pushState(null, null, targetId);
                
                // Close mobile menu
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                    navbarToggler.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // Enhanced Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                
                // Hide navbar on scroll down, show on scroll up
                if (window.scrollY > lastScrollY && window.scrollY > 100) {
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    navbar.style.transform = 'translateY(0)';
                }
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = window.scrollY;
        });
    }

    // Enhanced Intersection Observer with staggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add delay for child elements
                const children = entry.target.querySelectorAll('.card, .stat-item, .step-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 150);
                });
            }
        });
    }, observerOptions);

    // Observe sections for scroll reveal
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Enhanced Stats Counter Animation
    const animateCounts = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const targetValue = stat.textContent.trim();
            
            if (targetValue.includes('/')) {
                // For "24/7" format
                const [number] = targetValue.split('/');
                animateCounter(stat, parseInt(number), targetValue, 'slash');
            } else if (targetValue.includes('%')) {
                // For percentage format
                const number = parseInt(targetValue);
                animateCounter(stat, number, targetValue, 'percentage');
            } else {
                // For regular numbers
                const number = parseInt(targetValue);
                animateCounter(stat, number, targetValue, 'number');
            }
        });
    };

    function animateCounter(element, target, originalText, type) {
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += increment;
            if (current < target) {
                let displayValue = Math.ceil(current);
                
                switch (type) {
                    case 'slash':
                        element.textContent = `${displayValue}/7`;
                        break;
                    case 'percentage':
                        element.textContent = `${displayValue}%`;
                        break;
                    default:
                        element.textContent = displayValue;
                }
                
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = originalText;
            }
        };
        
        updateCount();
    }

    // Enhanced Video Lazy Loading
    const videos = document.querySelectorAll('video');
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target;
                video.play().catch(e => console.log('Video autoplay failed:', e));
            }
        });
    }, { threshold: 0.5 });

    videos.forEach(video => {
        video.setAttribute('preload', 'metadata');
        videoObserver.observe(video);
    });

    // Enhanced Form Interactions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
            submitBtn.disabled = true;
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Show success state
                submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Success!';
                submitBtn.classList.remove('btn-primary');
                submitBtn.classList.add('btn-success');
                
                // Reset form
                setTimeout(() => {
                    form.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('btn-success');
                    submitBtn.classList.add('btn-primary');
                    submitBtn.disabled = false;
                }, 3000);
                
            } catch (error) {
                submitBtn.innerHTML = '<i class="fas fa-times me-2"></i>Error';
                submitBtn.classList.remove('btn-primary');
                submitBtn.classList.add('btn-danger');
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('btn-danger');
                    submitBtn.classList.add('btn-primary');
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });

    // Enhanced Splash Screen
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        // Preload critical images
        const criticalImages = [
            '{{ url_for("static", filename="images/hero-laptop.png") }}',
            '{{ url_for("static", filename="images/analytics-mockup.png") }}'
        ];
        
        let imagesLoaded = 0;
        const totalImages = criticalImages.length;
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.onload = img.onerror = () => {
                imagesLoaded++;
                if (imagesLoaded === totalImages) {
                    setTimeout(() => {
                        splashScreen.classList.add('fade-out');
                        setTimeout(() => {
                            splashScreen.style.display = 'none';
                            document.body.style.overflow = 'auto';
                        }, 500);
                    }, 1000);
                }
            };
            img.src = src;
        });
        
        // Fallback timeout
        setTimeout(() => {
            splashScreen.classList.add('fade-out');
            setTimeout(() => {
                splashScreen.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 500);
        }, 3000);
    }

    // Enhanced Loading Animation for Hero
    window.addEventListener('load', function () {
        const heroElements = document.querySelectorAll('.hero-badge, .display-4, .lead, .btn');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('loading');
            }, index * 200);
        });
    });

    // Enhanced Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        // Skip to main content
        if (e.key === '1' && e.altKey) {
            e.preventDefault();
            document.querySelector('main').focus();
        }
        
        // Focus management for modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                const closeBtn = openModal.querySelector('[data-bs-dismiss="modal"]');
                closeBtn?.click();
            }
        }
    });

    // Performance Monitoring
    const perfObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            console.log(`${entry.name}: ${entry.duration}ms`);
        });
    });
    
    perfObserver.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint'] });

    // Enhanced Error Handling
    window.addEventListener('error', (e) => {
        console.error('Script error:', e.error);
        // You can send this to your error tracking service
    });

    // Service Worker Registration (if available)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    }

    console.log('🚀 Footzy Enhanced - Professional AI Analytics Platform Loaded');
});

// Enhanced Utility Functions
class FootzyUtils {
    static debounce(func, wait) {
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

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    static formatNumber(num) {
        return new Intl.NumberFormat().format(num);
    }

    static isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
}

// Export for global access
window.FootzyUtils = FootzyUtils;


document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("conversionPieChart");

    // Check if canvas exists on this page
    if (!canvas) {
        console.warn("conversionPieChart not found on this page.");
        return;
    }

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Visitors Who Purchased", "Visitors Who Left"],
            datasets: [{
                data: [18, 82],
                backgroundColor: ["#009688", "#FFB300"], // green + orange
                borderWidth: 0,
                hoverOffset: 5
            }]
        },
        options: {
            cutout: "70%", // donut thickness
            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                }
            }
        }
    });

});