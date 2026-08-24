// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const mobileOverlay = document.getElementById('mobileOverlay');
const allNavLinks = document.querySelectorAll('.nav-link');

// ===== Navbar Scroll Effect =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Mobile Menu Toggle =====
function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);
mobileOverlay.addEventListener('click', toggleMenu);

// Close menu when clicking a nav link
allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function setActiveLink() {
    const scrollY = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            allNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ===== Scroll Reveal Animation =====
function reveal() {
    const elements = document.querySelectorAll('.reveal');

    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('visible');
        }
    });
}

// Add reveal class to elements
function initReveal() {
    const revealSelectors = [
        '.service-card',
        '.price-card',
        '.gallery-item',
        '.contact-card',
        '.contact-info-box',
        '.about-content',
        '.about-images',
        '.feature',
        '.section-header'
    ];

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${index * 0.08}s`;
        });
    });
}

initReveal();
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Counter Animation for Stats =====
function animateCounter(element, target, suffix = '', duration = 2000) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentCount = Math.floor(progress * target);
        element.textContent = currentCount.toLocaleString() + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = target.toLocaleString() + suffix;
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stats when hero is in view
let statsAnimated = false;
const heroStats = document.querySelector('.hero-stats');

if (heroStats) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const num = parseInt(text.replace(/[^0-9]/g, ''));
                    const suffix = text.replace(/[0-9]/g, '');
                    stat.textContent = '0' + suffix; // Reset to 0 before starting
                    setTimeout(() => {
                        animateCounter(stat, num, suffix);
                    }, 200);
                });
            }
        });
    }, { threshold: 0.2 });

    observer.observe(heroStats);
}

// ===== Close mobile menu on ESC key =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        toggleMenu();
    }
});

// ===== Resize handler =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 868 && navLinks.classList.contains('active')) {
        toggleMenu();
    }
});

// ===== Custom Cursor =====
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

if (cursorDot && cursorRing) {
    let ringX = 0, ringY = 0;
    let dotX  = 0, dotY  = 0;
    let mouseX = 0, mouseY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animCursor() {
        // Dot follows fast
        dotX += (mouseX - dotX) * 0.25;
        dotY += (mouseY - dotY) * 0.25;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top  = dotY + 'px';

        // Ring follows with more delay for "liquid" feel
        ringX += (mouseX - ringX) * 0.1;
        ringY += (mouseY - ringY) * 0.1;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top  = ringY + 'px';

        requestAnimationFrame(animCursor);
    }
    animCursor();

    // Hide when leaving window
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity  = '0';
        cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity  = '1';
        cursorRing.style.opacity = '0.55';
    });

    // Grow and Magnetic effect on hover
    const hoverTargets = 'a, button, .service-card, .price-card, .gallery-item, .contact-card, .feature, .nav-link, .logo, .floating-whatsapp';
    document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ===== Lightbox for Gallery =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentLightboxIndex = 0;
const galleryImages = [];

if (lightbox && lightboxImg) {
    // Populate galleryImages array
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            galleryImages.push(img.src);
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(index);
            });
        }
    });

    function openLightbox(index) {
        currentLightboxIndex = index;
        lightboxImg.src = galleryImages[currentLightboxIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function changeLightboxImage(direction) {
        currentLightboxIndex += direction;
        if (currentLightboxIndex < 0) {
            currentLightboxIndex = galleryImages.length - 1;
        } else if (currentLightboxIndex >= galleryImages.length) {
            currentLightboxIndex = 0;
        }
        lightboxImg.src = galleryImages[currentLightboxIndex];
    }

    if (lightboxPrev && lightboxNext) {
        lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); changeLightboxImage(-1); });
        lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); changeLightboxImage(1); });
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', () => closeLightbox());
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') changeLightboxImage(-1);
        if (e.key === 'ArrowRight') changeLightboxImage(1);
    });

    // Mobile Swipe functionality
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});

    lightbox.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe Left -> Next Image
            changeLightboxImage(1);
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe Right -> Prev Image
            changeLightboxImage(-1);
        }
    }
}

// ===== Toggle Floating Button (WhatsApp / Instagram) =====
const floatingBtn = document.getElementById('floating-whatsapp');
if (floatingBtn) {
    const floatIcon = floatingBtn.querySelector('i');
    const floatTooltip = floatingBtn.querySelector('.floating-tooltip');
    
    const states = [
        {
            icon: 'fab fa-whatsapp',
            color: '#25D366',
            link: 'https://wa.me/994554092001',
            label: 'WhatsApp ilə yazın'
        },
        {
            icon: 'fab fa-instagram',
            color: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
            link: 'https://www.instagram.com/cicek_xali',
            label: 'Instagramda izləyin'
        }
    ];
    
    let currentState = 0;
    
    setInterval(() => {
        currentState = (currentState + 1) % states.length;
        const state = states[currentState];
        
        floatingBtn.style.opacity = '0';
        floatingBtn.style.transform = 'scale(0.9) translateY(10px)';
        
        setTimeout(() => {
            floatIcon.className = state.icon;
            floatingBtn.style.background = state.color;
            floatingBtn.href = state.link;
            if (floatTooltip) floatTooltip.textContent = state.label;
            
            floatingBtn.style.opacity = '1';
            floatingBtn.style.transform = 'scale(1) translateY(0)';
        }, 800);
    }, 15000);
}
