// ============================================
// CLOUDFLOW - VANILLA JAVASCRIPT
// ============================================

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Show toast notification
 */
function showToast(message, type = 'success', duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Get stored user data from localStorage
 */
function getUserData() {
    const data = localStorage.getItem('cloudflow_user');
    return data ? JSON.parse(data) : null;
}

/**
 * Save user data to localStorage
 */
function saveUserData(email, name = null) {
    localStorage.setItem('cloudflow_user', JSON.stringify({
        email: email,
        name: name,
        loginTime: new Date().toISOString()
    }));
}

/**
 * Clear user data
 */
function clearUserData() {
    localStorage.removeItem('cloudflow_user');
}

// ============================================
// NAVIGATION
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

/**
 * Toggle hamburger menu
 */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

/**
 * Close menu when link is clicked
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Handle login and signup specially
        if (link.getAttribute('href') === '#login' || link.getAttribute('href') === '#signup') {
            e.preventDefault();
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            if (link.getAttribute('href') === '#login') {
                openLoginModal();
            } else {
                openSignupModal();
            }
            return;
        }

        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/**
 * Close menu when clicking outside
 */
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/**
 * Update active navigation link on scroll
 */
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// LOGIN & SIGNUP MODALS
// ============================================

const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const closeButtons = document.querySelectorAll('.close');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');

/**
 * Open login modal
 */
function openLoginModal() {
    loginModal.classList.add('active');
    signupModal.classList.remove('active');
}

/**
 * Open signup modal
 */
function openSignupModal() {
    signupModal.classList.add('active');
    loginModal.classList.remove('active');
}

/**
 * Close all modals
 */
function closeAllModals() {
    loginModal.classList.remove('active');
    signupModal.classList.remove('active');
}

/**
 * Close modal when clicking close button
 */
closeButtons.forEach(button => {
    button.addEventListener('click', closeAllModals);
});

/**
 * Close modal when clicking outside
 */
window.addEventListener('click', (e) => {
    if (e.target === loginModal || e.target === signupModal) {
        closeAllModals();
    }
});

/**
 * Close modal on Escape key
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllModals();
    }
});

/**
 * Switch between login and signup
 */
switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    openSignupModal();
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    openLoginModal();
});

/**
 * Handle login form submission
 */
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const rememberMe = document.getElementById('remember-me').checked;

    // Validation
    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    // Save data if remember me is checked
    if (rememberMe) {
        saveUserData(email);
    }

    // Success
    showToast('Login successful! Redirecting...', 'success');
    
    setTimeout(() => {
        closeAllModals();
        loginForm.reset();
    }, 1000);
});

/**
 * Handle signup form submission
 */
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    // Save user data
    saveUserData(email, name);

    // Success
    showToast('Account created successfully!', 'success');
    
    setTimeout(() => {
        closeAllModals();
        signupForm.reset();
    }, 1000);
});

/**
 * Check if user is already logged in
 */
window.addEventListener('load', () => {
    const userData = getUserData();
    if (userData) {
        // Could update UI to show logged-in state
        console.log('User logged in:', userData.email);
    }
});

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================

const carousel = document.querySelector('.testimonials-carousel');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentIndex = 0;

/**
 * Update carousel position
 */
function updateCarousel() {
    const cardWidth = carousel.querySelector('.testimonial-card').offsetWidth;
    const gap = 32; // matches gap in CSS
    const offset = currentIndex * (cardWidth + gap);
    carousel.style.transform = `translateX(-${offset}px)`;
}

/**
 * Next slide
 */
nextBtn.addEventListener('click', () => {
    const cardCount = carousel.querySelectorAll('.testimonial-card').length;
    const cardsPerView = getCardsPerView();
    
    if (currentIndex < cardCount - cardsPerView) {
        currentIndex++;
        updateCarousel();
    }
});

/**
 * Previous slide
 */
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

/**
 * Get number of cards visible at once
 */
function getCardsPerView() {
    if (window.innerWidth < 768) {
        return 1;
    } else if (window.innerWidth < 1024) {
        return 2;
    }
    return 4;
}

/**
 * Auto-advance carousel every 7 seconds
 */
setInterval(() => {
    const cardCount = carousel.querySelectorAll('.testimonial-card').length;
    const cardsPerView = getCardsPerView();
    
    currentIndex++;
    if (currentIndex > cardCount - cardsPerView) {
        currentIndex = 0;
    }
    updateCarousel();
}, 7000);

// ============================================
// TESTIMONIAL REVIEWS MODAL
// ============================================

const reviewModal = document.getElementById('review-modal');
const reviewBody = document.getElementById('review-body');
const readMoreButtons = document.querySelectorAll('.read-more-btn');

// Sample full reviews
const fullReviews = [
    {
        name: 'John Davis',
        company: 'CEO, TechVision Inc',
        text: 'CloudFlow transformed how our team collaborates. We\'ve increased productivity by 40% in just three months. The automation features alone saved us hundreds of hours each month. What impressed me most was how intuitive the interface is – our team needed minimal training to get up to speed. The customer support team is responsive and genuinely helpful. I can\'t imagine managing our operations without CloudFlow now. It\'s been a game-changer for our business growth and team satisfaction.'
    },
    {
        name: 'Sarah Martinez',
        company: 'COO, Digital Ventures',
        text: 'The best investment we made this year. CloudFlow\'s automation features saved us hundreds of hours of manual work. Our team can now focus on strategic initiatives instead of repetitive tasks. The dashboard gives us real-time visibility into our operations, which has improved decision-making significantly. Integration with our existing tools was seamless. The pricing is fair, and the ROI is clear within the first month. We\'ve recommended CloudFlow to several other companies, and they\'ve all had similar positive experiences. Simply put, it\'s an excellent platform that delivers on its promises.'
    },
    {
        name: 'Lisa Chen',
        company: 'Product Manager, CloudSync',
        text: 'Exceptional support and an intuitive interface. CloudFlow makes complex automation accessible to everyone. Our product team uses it daily, and the ease of use means less time spent on administration and more time on innovation. The API documentation is comprehensive, making integrations straightforward. The team behind CloudFlow clearly understands what businesses need. Regular updates bring valuable new features that address our evolving needs. If you\'re considering a platform like this, CloudFlow is definitely worth your investment.'
    },
    {
        name: 'Michael Richardson',
        company: 'Founder, Growth Metrics',
        text: 'Outstanding platform with incredible customer service. We couldn\'t imagine running our operations without CloudFlow. From day one, the onboarding process was smooth and comprehensive. The platform\'s flexibility allows us to customize workflows exactly as we need them. Scalability hasn\'t been an issue as we\'ve grown – CloudFlow grows with us. The 99.9% uptime guarantee is backed by actual performance. Customer support is responsive, professional, and solution-focused. I give my highest recommendation to any business looking to streamline operations and boost productivity.'
    }
];

/**
 * Open review modal
 */
readMoreButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const review = fullReviews[index];
        
        reviewBody.innerHTML = `
            <div style="padding: 2rem 0;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                    <div style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #D4A574 0%, #6B4423 100%); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem;">
                        ${review.name.split(' ')[0][0]}${review.name.split(' ')[1][0]}
                    </div>
                    <div>
                        <h3 style="margin: 0; color: #3D2817;">${review.name}</h3>
                        <p style="margin: 0.5rem 0 0 0; color: #6B4423; font-size: 0.9rem;">${review.company}</p>
                    </div>
                </div>
                <div style="display: flex; gap: 0.3rem; margin-bottom: 1.5rem;">
                    <span style="color: #D4A574;">★★★★★</span>
                </div>
                <p style="color: #6B4423; line-height: 1.8; font-size: 1rem; font-style: italic;">"${review.text}"</p>
            </div>
        `;
        
        reviewModal.classList.add('active');
    });
});

// ============================================
// FAQ ACCORDION
// ============================================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isOpen = faqItem.classList.contains('open');
        
        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('open');
        });
        
        // Toggle current item
        if (!isOpen) {
            faqItem.classList.add('open');
        }
    });
});

// ============================================
// CONTACT FORM
// ============================================

const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const company = document.getElementById('contact-company').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
        formMessage.textContent = 'Please fill in all required fields.';
        formMessage.className = 'error';
        formMessage.style.display = 'block';
        return;
    }

    if (!isValidEmail(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.className = 'error';
        formMessage.style.display = 'block';
        return;
    }

    // Simulate form submission
    formMessage.textContent = 'Sending your message...';
    formMessage.className = 'success';
    formMessage.style.display = 'block';

    setTimeout(() => {
        formMessage.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.';
        formMessage.className = 'success';
        formMessage.style.display = 'block';
        contactForm.reset();

        // Show toast
        showToast('Message sent successfully!', 'success');

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }, 1000);
});

// ============================================
// NEWSLETTER SUBSCRIPTION
// ============================================

const newsletterForm = document.getElementById('newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value.trim();

    if (!email || !isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    showToast('Successfully subscribed to our newsletter!', 'success');
    newsletterForm.reset();
});

// ============================================
// BACK TO TOP BUTTON
// ============================================

const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.remove('hidden');
    } else {
        backToTopBtn.classList.add('hidden');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

/**
 * Observe elements for scroll reveal
 */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

/**
 * Add reveal class to elements for animation on scroll
 */
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll(
        '.feature-card, .pricing-card, .testimonial-card, .screenshot-card, .company-card'
    );
    
    elementsToReveal.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });
});

// ============================================
// HERO SECTION - START FREE TRIAL BUTTON
// ============================================

const trialBtn = document.getElementById('trial-btn');

trialBtn.addEventListener('click', () => {
    openSignupModal();
});

// ============================================
// SMOOTH SCROLLING FOR ALL ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip modal and special links
        if (href === '#login' || href === '#signup' || href === '#') {
            return;
        }

        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            const headerHeight = 80; // Height of fixed navbar
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// HANDLE WINDOW RESIZE
// ============================================

window.addEventListener('resize', () => {
    // Close hamburger menu on resize
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Update carousel on resize
    updateCarousel();
});

// ============================================
// COUNTER ANIMATIONS
// ============================================

/**
 * Animate numbers for statistics
 */
const stats = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            animateCounter(entry.target);
        }
    });
}, {
    threshold: 0.5
});

stats.forEach(stat => {
    counterObserver.observe(stat);
});

/**
 * Animate a counter from 0 to target value
 */
function animateCounter(element) {
    const finalValue = element.textContent;
    const isPercentage = finalValue.includes('%');
    const numericValue = parseInt(finalValue.replace(/[^0-9]/g, ''));
    const duration = 1500;
    const steps = 60;
    const stepValue = numericValue / steps;
    
    let currentStep = 0;

    const timer = setInterval(() => {
        currentStep++;
        const currentValue = Math.floor(stepValue * currentStep);
        
        if (isPercentage) {
            element.textContent = currentValue + '%';
        } else {
            element.textContent = currentValue + 'K+';
        }

        if (currentStep >= steps) {
            clearInterval(timer);
            element.textContent = finalValue;
        }
    }, duration / steps);
}

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================

/**
 * Basic lazy loading implementation
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

/**
 * Enhance accessibility with keyboard navigation
 */
document.addEventListener('keydown', (e) => {
    // Tab key focus management
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('click', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// PAGE LOAD ANIMATION
// ============================================

/**
 * Add fade-in animation on page load
 */
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease-out';

// ============================================
// INITIALIZE APP
// ============================================

console.log('CloudFlow app initialized successfully!');
