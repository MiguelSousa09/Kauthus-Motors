// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }

            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07)';
    }

    lastScroll = currentScroll;
});

// Brand Filter
const brandLogos = document.querySelectorAll('.brand-logo');
const vehicleCards = document.querySelectorAll('.vehicle-card');

brandLogos.forEach(logo => {
    logo.addEventListener('click', () => {
        // Update active brand
        brandLogos.forEach(brand => brand.classList.remove('active'));
        logo.classList.add('active');

        const brand = logo.getAttribute('data-brand');

        // Filter vehicles by brand with animation
        vehicleCards.forEach(card => {
            const cardBrand = card.getAttribute('data-brand');
            
            if (brand === 'all' || cardBrand === brand) {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                }, 10);
            } else {
                card.style.display = 'none';
            }
        });

        // Update category tabs to "Todos" when filtering by brand
        const allTabBtn = document.querySelector('.tab-btn[data-category="all"]');
        if (allTabBtn) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            allTabBtn.classList.add('active');
        }

        // Show notification
        const brandName = brand === 'all' ? 'Todas as marcas' : brand.toUpperCase();
        showNotification(`Mostrando carros da marca ${brandName}`, 'success');

        // Smooth scroll to vehicle grid
        const vehicleGrid = document.getElementById('vehicleGrid');
        if (vehicleGrid && brand !== 'all') {
            const headerOffset = 150;
            const elementPosition = vehicleGrid.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Category Tabs Filter
const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active tab
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        // Get current active brand
        const activeBrand = document.querySelector('.brand-logo.active');
        const currentBrand = activeBrand ? activeBrand.getAttribute('data-brand') : 'all';

        // Filter vehicles with animation
        vehicleCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardBrand = card.getAttribute('data-brand');
            
            const categoryMatch = category === 'all' || cardCategory === category;
            const brandMatch = currentBrand === 'all' || cardBrand === currentBrand;
            
            if (categoryMatch && brandMatch) {
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                }, 10);
            } else {
                card.style.display = 'none';
            }
        });

        // Smooth scroll to catalog section
        const catalogSection = document.getElementById('catalogo');
        if (catalogSection && category !== 'all') {
            const headerOffset = 150;
            const elementPosition = catalogSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Filter Section Functionality
const filterButton = document.querySelector('.btn-filter');
const filterSelects = document.querySelectorAll('.filter-select');

if (filterButton) {
    filterButton.addEventListener('click', () => {
        const filters = {};
        
        filterSelects.forEach(select => {
            const label = select.previousElementSibling.textContent;
            const value = select.value;
            if (value) {
                filters[label] = value;
            }
        });

        // Show filter results (in a real app, this would filter the vehicles)
        if (Object.keys(filters).length > 0) {
            // Scroll to catalog
            const catalogSection = document.getElementById('catalogo');
            if (catalogSection) {
                const headerOffset = 100;
                const elementPosition = catalogSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }

            // Show notification (optional)
            showNotification('Filtros aplicados com sucesso!');
        }
    });
}

// Hero CTA Buttons
const heroCTAButtons = document.querySelectorAll('.hero-cta button');

heroCTAButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent.includes('Catálogo')) {
            const catalogSection = document.getElementById('catalogo');
            if (catalogSection) {
                catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else if (button.textContent.includes('Financiamento')) {
            const contactSection = document.getElementById('contato');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Vehicle Card Details Buttons - Removed old popup system
// Now handled by the new modal system in initVehicleModal()

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // Show success message
        showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        console.log('Form Data:', data);
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#0066CC'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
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

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .vehicle-card, .stat-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Search Button Functionality
const searchButton = document.querySelector('.btn-search');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        const searchTerm = prompt('Digite o modelo do veículo que procura:');
        
        if (searchTerm) {
            // Filter vehicles based on search
            let found = false;
            
            vehicleCards.forEach(card => {
                const vehicleName = card.querySelector('.vehicle-name').textContent.toLowerCase();
                
                if (vehicleName.includes(searchTerm.toLowerCase())) {
                    card.style.display = 'block';
                    found = true;
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (found) {
                const catalogSection = document.getElementById('catalogo');
                if (catalogSection) {
                    catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } else {
                showNotification('Nenhum veículo encontrado. Tente outro termo.', 'info');
                vehicleCards.forEach(card => {
                    card.style.display = 'block';
                });
            }
        }
    });
}

// Update Active Nav on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Agendar Visita Button in Header
const scheduleButton = document.querySelector('.nav-actions .btn-primary');

if (scheduleButton) {
    scheduleButton.addEventListener('click', () => {
        const contactSection = document.getElementById('contato');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Focus on the form
            setTimeout(() => {
                const firstInput = contactForm.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 500);
        }
    });
}

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Price Formatter
document.querySelectorAll('.price-value').forEach(priceElement => {
    const price = priceElement.textContent;
    // Already formatted, but you can add more formatting logic here if needed
});

// Dark Mode Toggle
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    if (!themeToggle || !themeIcon) return;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update icon based on current theme
    updateThemeIcon(themeIcon, currentTheme);

    themeToggle.addEventListener('click', (event) => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Update theme
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update icon with animation
        updateThemeIcon(themeIcon, newTheme);
        
        // Add ripple effect
        createRippleEffect(themeToggle, event);
        
        // Show notification
        const themeText = newTheme === 'dark' ? 'Modo escuro ativado' : 'Modo claro ativado';
        showNotification(themeText, 'success');
    });
}

function updateThemeIcon(icon, theme) {
    // Add rotation animation
    icon.style.transform = 'rotate(180deg)';
    
    setTimeout(() => {
        icon.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        icon.style.transform = 'rotate(0deg)';
    }, 150);
}

function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Initialize dark mode
    initDarkMode();
});

// Epic Console Message
console.log('%c🚗 AutoPrime - Concessionária Premium', 'color: #667eea; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #667eea;');
console.log('%c✨ Site desenvolvido com tecnologias de ponta', 'color: #764ba2; font-size: 16px; font-weight: 600;');
console.log('%c🎨 Efeitos visuais incríveis ativados!', 'color: #f093fb; font-size: 14px;');
console.log('%c🔥 Performance otimizada para a melhor experiência', 'color: #ff6b35; font-size: 12px;');
console.log('%c💫 Bem-vindo ao futuro das concessionárias!', 'color: #00ff88; font-size: 14px; font-weight: bold;');

// Performance monitoring
const startTime = performance.now();
window.addEventListener('load', () => {
    const loadTime = performance.now() - startTime;
    console.log(`%c⚡ Site carregado em ${loadTime.toFixed(2)}ms`, 'color: #00ff88; font-size: 12px;');
});

// ============================================
// PREMIUM FEATURES
// ============================================

// Enhanced Header Scroll with Glassmorphism
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Financing Calculator
const vehiclePriceInput = document.getElementById('vehiclePrice');
const downPaymentInput = document.getElementById('downPayment');
const termMonthsInput = document.getElementById('termMonths');
const interestRateInput = document.getElementById('interestRate');
const termValueDisplay = document.getElementById('termValue');
const rateValueDisplay = document.getElementById('rateValue');
const calculateBtn = document.getElementById('calculateBtn');

// Update range displays
if (termMonthsInput && termValueDisplay) {
    termMonthsInput.addEventListener('input', (e) => {
        termValueDisplay.textContent = e.target.value;
    });
}

if (interestRateInput && rateValueDisplay) {
    interestRateInput.addEventListener('input', (e) => {
        rateValueDisplay.textContent = parseFloat(e.target.value).toFixed(2);
    });
}

// Format currency inputs
function formatCurrency(value) {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function parseCurrency(value) {
    return parseFloat(value.replace(/\./g, '')) || 0;
}

if (vehiclePriceInput) {
    vehiclePriceInput.addEventListener('blur', (e) => {
        const value = parseCurrency(e.target.value);
        e.target.value = formatCurrency(value);
    });
    
    vehiclePriceInput.addEventListener('focus', (e) => {
        e.target.value = parseCurrency(e.target.value);
    });
}

if (downPaymentInput) {
    downPaymentInput.addEventListener('blur', (e) => {
        const value = parseCurrency(e.target.value);
        e.target.value = formatCurrency(value);
    });
    
    downPaymentInput.addEventListener('focus', (e) => {
        e.target.value = parseCurrency(e.target.value);
    });
}

// Calculate financing
function calculateFinancing() {
    const vehiclePrice = parseCurrency(vehiclePriceInput.value);
    const downPayment = parseCurrency(downPaymentInput.value);
    const termMonths = parseInt(termMonthsInput.value);
    const monthlyRate = parseFloat(interestRateInput.value) / 100;
    
    // Validate inputs
    if (downPayment >= vehiclePrice) {
        showNotification('A entrada não pode ser maior ou igual ao valor do veículo', 'info');
        return;
    }
    
    const financedAmount = vehiclePrice - downPayment;
    
    // Calculate monthly payment using compound interest formula
    // PMT = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
    const monthlyPayment = financedAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                          (Math.pow(1 + monthlyRate, termMonths) - 1);
    
    const totalAmount = monthlyPayment * termMonths;
    const totalInterest = totalAmount - financedAmount;
    
    // Update display
    document.getElementById('monthlyPayment').textContent = 
        'R$ ' + monthlyPayment.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    document.getElementById('financedAmount').textContent = 
        'R$ ' + financedAmount.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    document.getElementById('totalInstallments').textContent = termMonths + 'x';
    
    document.getElementById('totalAmount').textContent = 
        'R$ ' + totalAmount.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    document.getElementById('totalInterest').textContent = 
        'R$ ' + totalInterest.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    // Animate result card
    const resultCard = document.querySelector('.result-card');
    resultCard.style.animation = 'none';
    setTimeout(() => {
        resultCard.style.animation = 'pulse 0.5s ease';
    }, 10);
    
    showNotification('Cálculo realizado com sucesso!', 'success');
}

// Add pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);

if (calculateBtn) {
    calculateBtn.addEventListener('click', calculateFinancing);
    
    // Calculate on Enter key in inputs
    [vehiclePriceInput, downPaymentInput].forEach(input => {
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    calculateFinancing();
                }
            });
        }
    });
}

// Initialize calculator with default values
window.addEventListener('load', () => {
    if (calculateBtn) {
        calculateFinancing();
    }
});

// Testimonials Animation on Scroll
const testimonialCards = document.querySelectorAll('.testimonial-card');

const testimonialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

testimonialCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    testimonialObserver.observe(card);
});

// Certification Badges Animation
const certBadges = document.querySelectorAll('.cert-badge');

certBadges.forEach((badge, index) => {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(20px)';
    badge.style.transition = `all 0.5s ease ${index * 0.1}s`;
});

const certObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

certBadges.forEach(badge => {
    certObserver.observe(badge);
});

// Enhanced Parallax for Hero
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');
            const heroContent = document.querySelector('.hero-content');
            
            if (heroBackground && scrolled < window.innerHeight) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
            
            if (heroContent && scrolled < window.innerHeight) {
                const opacity = 1 - (scrolled / (window.innerHeight * 0.6));
                heroContent.style.opacity = Math.max(opacity, 0);
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// Number Counter Animation for Stats
function animateValue(element, start, end, duration) {
    const range = end - start;
    let current = start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current.toLocaleString('pt-BR');
        if (current === end) {
            clearInterval(timer);
        }
    }, stepTime);
}

// Trigger counter animation when stats section is visible
const statItems = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            
            // Animate each stat
            const stats = [
                { element: statItems[0], value: 50000 },
                { element: statItems[1], value: 98 },
                { element: statItems[2], value: 24 }
            ];
            
            stats.forEach((stat, index) => {
                setTimeout(() => {
                    const text = stat.element.textContent;
                    const hasPlus = text.includes('+');
                    const hasPercent = text.includes('%');
                    
                    animateValue(stat.element, 0, stat.value, 2000);
                    
                    // Add suffix after animation
                    setTimeout(() => {
                        let suffix = '';
                        if (hasPlus) suffix = '+';
                        if (hasPercent) suffix = '%';
                        if (index === 2) suffix = '/7';
                        
                        stat.element.textContent = stat.element.textContent + suffix;
                    }, 2000);
                }, index * 200);
            });
        }
    });
}, { threshold: 0.5 });

if (statItems.length > 0) {
    statsObserver.observe(statItems[0].parentElement.parentElement);
}

// Add smooth reveal for filter section
const filterCard = document.querySelector('.filter-card');
if (filterCard) {
    filterCard.style.opacity = '0';
    filterCard.style.transform = 'translateY(30px)';
    filterCard.style.transition = 'all 0.8s ease';
    
    setTimeout(() => {
        filterCard.style.opacity = '1';
        filterCard.style.transform = 'translateY(0)';
    }, 300);
}

// Enhanced button hover effects with ripple
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn-primary, .btn-secondary {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Disable right-click on images (optional security)
document.querySelectorAll('.vehicle-image, .about-image').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});

// Tooltip functionality for features
const featureElements = document.querySelectorAll('.feature');

featureElements.forEach(feature => {
    feature.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    feature.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add hover effect to vehicle cards
vehicleCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.vehicle-image').style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.querySelector('.vehicle-image').style.transform = 'scale(1)';
    });
});

// Auto-update copyright year
const footerBottom = document.querySelector('.footer-bottom p');
if (footerBottom) {
    const currentYear = new Date().getFullYear();
    footerBottom.textContent = `© ${currentYear} AutoPrime. Todos os direitos reservados.`;
}

// ============================================
// PREMIUM ENHANCED FEATURES
// ============================================

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <div class="loading-text">AutoPrime</div>
            <div class="loading-progress">
                <div class="loading-bar"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(loadingScreen);
    
    // Hide loading screen after 3 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 3000);
}

// Particle System
function initParticleSystem() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    
    // Create 10 particles
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particlesContainer.appendChild(particle);
    }
    
    hero.appendChild(particlesContainer);
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Magnetic Button Effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .brand-logo');
    
    buttons.forEach(button => {
        button.classList.add('magnetic-btn');
        
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

// Enhanced Reveal Animations
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.vehicle-card, .feature-card, .stat-card, .offer-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Text Animation
function initTextAnimations() {
    const titles = document.querySelectorAll('.hero-title, .section-title');
    
    titles.forEach(title => {
        const text = title.textContent;
        title.innerHTML = '';
        
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${index * 0.05}s`;
            title.appendChild(span);
        });
        
        title.classList.add('animate-text');
    });
}

// Enhanced Parallax
function initEnhancedParallax() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Hero parallax
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${rate}px)`;
        }
        
        // Cards parallax
        const cards = document.querySelectorAll('.vehicle-card, .feature-card');
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const speed = 0.1 + (index * 0.05);
            const yPos = -(rect.top * speed);
            card.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Glowing Text Effect
function initGlowingText() {
    const glowElements = document.querySelectorAll('.hero-title, .section-title');
    
    glowElements.forEach(el => {
        el.classList.add('glow-text');
    });
}

// Enhanced Hover Effects
function initEnhancedHover() {
    const cards = document.querySelectorAll('.vehicle-card, .feature-card, .offer-card');
    
    cards.forEach(card => {
        card.classList.add('hover-lift');
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.02) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
        });
    });
}

// Smooth Scroll with Easing
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Advanced Loading Animation
function initAdvancedLoading() {
    const body = document.body;
    body.style.opacity = '0';
    
    window.addEventListener('load', () => {
        body.style.transition = 'opacity 0.8s ease';
        body.style.opacity = '1';
    });
}

// Initialize essential features only
function initPremiumFeatures() {
    initSmoothScroll();
    initRevealAnimations();
}

// Advanced Visual Effects
function initAdvancedEffects() {
    // Neon glow for special elements
    const specialElements = document.querySelectorAll('.hero-badge, .offer-badge, .vehicle-badge');
    specialElements.forEach(el => {
        el.classList.add('neon-glow');
    });
    
    // Liquid button effect
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(btn => {
        btn.classList.add('liquid-btn');
    });
    
    // Glassmorphism for cards
    const cards = document.querySelectorAll('.vehicle-card, .feature-card, .offer-card');
    cards.forEach(card => {
        card.classList.add('glass-effect');
    });
    
    // Floating animation for icons
    const icons = document.querySelectorAll('.logo-icon, .stat-icon, .feature-icon');
    icons.forEach(icon => {
        icon.classList.add('floating');
    });
    
    // Holographic text for special titles
    const specialTitles = document.querySelectorAll('.hero-title .highlight');
    specialTitles.forEach(title => {
        title.classList.add('holographic');
    });
    
    // Gradient border for premium elements
    const premiumElements = document.querySelectorAll('.filter-card, .result-card');
    premiumElements.forEach(el => {
        el.classList.add('gradient-border');
    });
}

// Matrix Rain Effect
function initMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-rain';
    document.body.appendChild(matrixContainer);
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    
    function createMatrixChar() {
        const char = document.createElement('div');
        char.className = 'matrix-char';
        char.textContent = chars[Math.floor(Math.random() * chars.length)];
        char.style.left = Math.random() * 100 + '%';
        char.style.animationDuration = (Math.random() * 10 + 5) + 's';
        char.style.animationDelay = Math.random() * 5 + 's';
        
        matrixContainer.appendChild(char);
        
        setTimeout(() => {
            if (char.parentNode) {
                char.parentNode.removeChild(char);
            }
        }, 15000);
    }
    
    setInterval(createMatrixChar, 100);
}

// Cyber Grid Background
function initCyberGrid() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const grid = document.createElement('div');
        grid.className = 'cyber-grid';
        hero.appendChild(grid);
    }
}

// Advanced Parallax with Multiple Layers
function initAdvancedParallax() {
    let ticking = false;
    
    function updateAdvancedParallax() {
        const scrolled = window.pageYOffset;
        
        // Multiple parallax layers
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        const particles = document.querySelector('.particles');
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        const cyberGrid = document.querySelector('.cyber-grid');
        if (cyberGrid) {
            cyberGrid.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
        
        // Cards with different parallax speeds
        const cards = document.querySelectorAll('.vehicle-card, .feature-card');
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const speed = 0.1 + (index % 3) * 0.05;
            const yPos = -(rect.top * speed);
            card.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateAdvancedParallax);
            ticking = true;
        }
    });
}

// Morphing Shapes Animation
function initMorphingShapes() {
    const shapes = document.querySelectorAll('.stat-icon, .feature-icon');
    shapes.forEach(shape => {
        shape.classList.add('morphing-shape');
    });
}

// Advanced Hover Effects with 3D
function initAdvanced3DHover() {
    const cards = document.querySelectorAll('.vehicle-card, .feature-card, .offer-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Sound Effects (optional)
function initSoundEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Create a subtle click sound effect using Web Audio API
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        });
    });
}

// Initialize minimal advanced effects
function initAllAdvancedEffects() {
    // Only essential effects for professional look
}

// Easter Egg - Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    console.log('%c🎉 EASTER EGG ATIVADO! 🎉', 'color: #ff00ff; font-size: 20px; font-weight: bold;');
    
    // Create rainbow effect
    document.body.style.animation = 'rainbow 2s ease infinite';
    
    // Add rainbow animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Show special message
    const message = document.createElement('div');
    message.innerHTML = '🎉 PARABÉNS! Você encontrou o easter egg! 🎉';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff006e, #8338ec, #3a86ff, #06ffa5, #ffbe0b, #fb5607);
        color: white;
        padding: 2rem;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 10000;
        animation: bounce 1s ease infinite;
        text-align: center;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
        document.body.style.animation = '';
    }, 5000);
}

// Vehicle Modal Functions
function initVehicleModal() {
    const modal = document.getElementById('vehicleModal');
    const closeBtn = document.querySelector('.modal-close');
    const detailBtns = document.querySelectorAll('.vehicle-detail-btn');
    
    // Open modal when clicking vehicle detail buttons
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const vehicleCard = this.closest('.vehicle-card');
            const vehicleData = JSON.parse(vehicleCard.getAttribute('data-vehicle'));
            openVehicleModal(vehicleData);
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', closeVehicleModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeVehicleModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeVehicleModal();
        }
    });
}

function openVehicleModal(vehicleData) {
    const modal = document.getElementById('vehicleModal');
    
    // Populate modal with vehicle data
    document.getElementById('modalVehicleName').textContent = vehicleData.name;
    document.getElementById('modalPrice').textContent = `R$ ${vehicleData.price.toLocaleString('pt-BR')}`;
    document.getElementById('modalYear').textContent = vehicleData.year;
    document.getElementById('modalMileage').textContent = vehicleData.mileage === 0 ? '0 km' : `${vehicleData.mileage.toLocaleString('pt-BR')} km`;
    document.getElementById('modalFuel').textContent = vehicleData.fuel;
    document.getElementById('modalTransmission').textContent = vehicleData.transmission;
    document.getElementById('modalColor').textContent = vehicleData.color;
    document.getElementById('modalDoors').textContent = vehicleData.doors;
    document.getElementById('modalDescription').textContent = vehicleData.description;
    
    // Calculate installments
    const monthlyPrice = Math.round(vehicleData.price / 48);
    document.getElementById('modalInstallments').textContent = '48x';
    document.getElementById('modalMonthlyPrice').textContent = `R$ ${monthlyPrice.toLocaleString('pt-BR')}`;
    
    // Set main image
    const mainImage = document.getElementById('modalMainImage');
    mainImage.src = vehicleData.images[0];
    mainImage.alt = vehicleData.name;
    
    // Set thumbnails - create more images by cycling through available ones
    const thumbnails = document.querySelectorAll('.thumbnail');
    const availableImages = vehicleData.images;
    
    thumbnails.forEach((thumb, index) => {
        if (index < availableImages.length) {
            // Use available images first
            thumb.src = availableImages[index];
            thumb.alt = `${vehicleData.name} - Vista ${index + 1}`;
            thumb.style.display = 'block';
        } else {
            // Cycle through available images for additional thumbnails
            const imageIndex = index % availableImages.length;
            thumb.src = availableImages[imageIndex];
            thumb.alt = `${vehicleData.name} - Vista ${index + 1}`;
            thumb.style.display = 'block';
        }
    });
    
    // Add thumbnail click functionality
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add active class to clicked thumbnail
            this.classList.add('active');
            // Update main image
            mainImage.src = this.src;
        });
    });
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeVehicleModal() {
    const modal = document.getElementById('vehicleModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Beautiful Interactive Features
function initBeautifulFeatures() {
    // Smooth scroll for hero buttons
    const heroButtons = document.querySelectorAll('.hero-actions button');
    
    heroButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.textContent.includes('Catálogo')) {
                const catalogSection = document.getElementById('catalogo');
                if (catalogSection) {
                    catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } else if (button.textContent.includes('Financiamento')) {
                const contactSection = document.getElementById('contato');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Beautiful hover effects for stat items
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-8px) scale(1.05)';
            item.style.background = 'rgba(255, 255, 255, 0.25)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
            item.style.background = 'rgba(255, 255, 255, 0.1)';
        });
    });
    
    // Feature items hover effects
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px) scale(1.02)';
            item.style.background = 'rgba(255, 255, 255, 0.25)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
            item.style.background = 'rgba(255, 255, 255, 0.1)';
        });
    });
    
    // Floating icons interaction
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.3) rotate(360deg)';
            icon.style.filter = 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.4))';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.filter = 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))';
        });
    });
    
    // Car showcase 3D effect
    const carShowcase = document.querySelector('.car-showcase');
    if (carShowcase) {
        carShowcase.addEventListener('mousemove', (e) => {
            const rect = carShowcase.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;
            
            carShowcase.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        carShowcase.addEventListener('mouseleave', () => {
            carShowcase.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    }
    
    // Parallax scrolling effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero && scrolled < window.innerHeight) {
            const heroShapes = document.querySelectorAll('.hero-shapes .shape');
            const heroParticles = document.querySelector('.hero-particles');
            
            heroShapes.forEach((shape, index) => {
                const speed = 0.5 + (index * 0.1);
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
            
            if (heroParticles) {
                heroParticles.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        }
    });
}

// FAQ Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// Enhanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.service-card, .vehicle-card, .feature-card, .faq-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// Enhanced Loading Animation
function initEnhancedLoading() {
    // Add loading class to body
    document.body.classList.add('loading');
    
    // Remove loading class when page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        }, 500);
    });
}

// Parallax Effects
function initParallaxEffects() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Hero parallax
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${rate}px)`;
        }
        
        // Cards parallax
        const cards = document.querySelectorAll('.service-card, .vehicle-card');
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const speed = 0.1 + (index % 3) * 0.05;
            const yPos = -(rect.top * speed);
            card.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Enhanced Hover Effects
function initEnhancedHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .vehicle-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        });
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initPremiumFeatures();
    initAllAdvancedEffects();
    initVehicleModal();
    initBeautifulFeatures();
    initFAQ();
    initScrollAnimations();
    initEnhancedLoading();
    initParallaxEffects();
    initEnhancedHoverEffects();
});

// Custom Cursor - Removed to fix shadow issue


