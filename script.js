document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const loadingScreen = document.getElementById('loadingScreen');
    const scrollProgress = document.getElementById('scrollProgress');
    const mouseGlow = document.getElementById('mouseGlow');
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const heroBgImage = document.getElementById('heroBgImage');
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-zoom');
    const counterElements = document.querySelectorAll('.stat-number[data-count]');
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuGrids = document.querySelectorAll('.menu-grid');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const sliderPrev = document.getElementById('sliderPrev');
    const sliderNext = document.getElementById('sliderNext');
    const sliderDots = document.getElementById('sliderDots');
    const faqItems = document.querySelectorAll('.faq-item');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const backToTop = document.getElementById('backToTop');
    const scrollIndicator = document.getElementById('scrollIndicator');

    function hideLoadingScreen() {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => { loadingScreen.style.display = 'none'; }, 800);
        }
    }

    window.addEventListener('load', function() {
        setTimeout(hideLoadingScreen, 2500);
    });
    setTimeout(hideLoadingScreen, 4000);

    function updateScrollProgress() {
        if (!scrollProgress) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    if (mouseGlow && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0, isMouseActive = false, mouseTimeout;
        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMouseActive = true;
            mouseGlow.classList.add('active');
            clearTimeout(mouseTimeout);
            mouseTimeout = setTimeout(() => {
                isMouseActive = false;
                mouseGlow.classList.remove('active');
            }, 100);
        }, { passive: true });

        (function animateGlow() {
            if (isMouseActive) {
                glowX += (mouseX - glowX) * 0.1;
                glowY += (mouseY - glowY) * 0.1;
                mouseGlow.style.left = glowX + 'px';
                mouseGlow.style.top = glowY + 'px';
            }
            requestAnimationFrame(animateGlow);
        })();
    }

    function handleNavbarScroll() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', (window.scrollY || document.documentElement.scrollTop) > 50);
    }
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', function() {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            const nextExpanded = !expanded;
            navToggle.setAttribute('aria-expanded', String(nextExpanded));
            navToggle.classList.toggle('active', nextExpanded);
            mobileMenu.classList.toggle('active', nextExpanded);
            mobileMenu.setAttribute('aria-hidden', String(!nextExpanded));
            document.body.style.overflow = nextExpanded ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                mobileMenu.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            });
        });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    function updateActiveNav() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('data-section') === id));
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    function handleHeroParallax() {
        if (!heroBgImage) return;
        const scrollY = window.scrollY || document.documentElement.scrollTop;
        const heroSection = document.getElementById('hero');
        if (!heroSection) return;
        if (scrollY < heroSection.offsetHeight) {
            heroBgImage.style.transform = 'translateY(' + (scrollY * 0.4) + 'px) scale(1.1)';
        }
    }
    window.addEventListener('scroll', handleHeroParallax, { passive: true });

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                const prefix = el.getAttribute('data-prefix') || '';
                const suffix = el.getAttribute('data-suffix') || '';
                const duration = 2000;
                const startTime = performance.now();
                function updateCounter(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const value = Math.floor((1 - Math.pow(1 - progress, 3)) * target);
                    el.textContent = prefix + value + suffix;
                    if (progress < 1) requestAnimationFrame(updateCounter);
                }
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counterElements.forEach(el => counterObserver.observe(el));

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            menuTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            menuGrids.forEach(grid => grid.classList.toggle('active', grid.getAttribute('data-category') === category));
        });
    });

    if (lightbox && lightboxImage) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const caption = this.querySelector('.gallery-caption');
                if (img) {
                    lightboxImage.src = img.src;
                    lightboxImage.alt = img.alt || '';
                    if (lightboxCaption && caption) lightboxCaption.textContent = caption.textContent;
                    lightbox.classList.add('active');
                    lightbox.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            setTimeout(() => { lightboxImage.src = ''; }, 300);
        }

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox(); });
    }

    if (testimonialsTrack) {
        const slides = testimonialsTrack.querySelectorAll('.testimonial-card');
        const totalSlides = slides.length;
        let currentSlide = 0;
        let autoSlideInterval;

        if (sliderDots) {
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('button');
                dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
                dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
                dot.addEventListener('click', () => goToSlide(i));
                sliderDots.appendChild(dot);
            }
        }

        const dots = sliderDots ? sliderDots.querySelectorAll('.slider-dot') : [];

        function updateSlider() {
            testimonialsTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
            dots.forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
        }

        function goToSlide(index) {
            currentSlide = (index + totalSlides) % totalSlides;
            updateSlider();
            resetAutoSlide();
        }

        function nextSlide() { goToSlide(currentSlide + 1); }
        function prevSlide() { goToSlide(currentSlide - 1); }
        function startAutoSlide() { autoSlideInterval = setInterval(nextSlide, 5000); }
        function resetAutoSlide() { clearInterval(autoSlideInterval); startAutoSlide(); }

        if (sliderPrev) sliderPrev.addEventListener('click', prevSlide);
        if (sliderNext) sliderNext.addEventListener('click', nextSlide);

        let touchStartX = 0;
        testimonialsTrack.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        testimonialsTrack.addEventListener('touchend', e => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
        }, { passive: true });

        startAutoSlide();
    }

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const expanded = this.getAttribute('aria-expanded') === 'true';
                faqItems.forEach(other => {
                    if (other !== item) {
                        other.classList.remove('active');
                        const otherQuestion = other.querySelector('.faq-question');
                        if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });
                item.classList.toggle('active');
                this.setAttribute('aria-expanded', String(!expanded));
            });
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            const requiredFields = contactForm.querySelectorAll('[required]');

            requiredFields.forEach(field => {
                const formGroup = field.closest('.form-group');
                const value = field.value.trim();
                if (!value) {
                    isValid = false;
                    if (formGroup) formGroup.classList.add('error');
                    return;
                }
                if (formGroup) formGroup.classList.remove('error');
                if (field.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        if (formGroup) formGroup.classList.add('error');
                    }
                }
            });

            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span>Message Sent!</span>';
                submitBtn.style.background = '#22C55E';
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 3000);
            }
        });

        contactForm.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', function() {
                const formGroup = this.closest('.form-group');
                if (formGroup) formGroup.classList.remove('error');
            });
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const button = this.querySelector('button');
            if (input && input.value.trim()) {
                const originalHTML = button.innerHTML;
                button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
                button.style.background = '#22C55E';
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.style.background = '';
                    input.value = '';
                }, 2000);
            }
        });
    }

    function handleBackToTop() {
        if (!backToTop) return;
        backToTop.classList.toggle('visible', (window.scrollY || document.documentElement.scrollTop) > 500);
    }
    window.addEventListener('scroll', handleBackToTop, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    document.querySelectorAll('.btn-ripple').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                    imageObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '50px 0px' });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => imageObserver.observe(img));
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (heroBgImage) heroBgImage.style.transform = 'none';
        revealElements.forEach(el => el.classList.add('revealed'));
        document.querySelectorAll('.shape').forEach(shape => { shape.style.animation = 'none'; });
    }

    if (scrollIndicator) {
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            scrollIndicator.style.opacity = scrollY > 100 ? '0' : '1';
            scrollIndicator.style.pointerEvents = scrollY > 100 ? 'none' : 'auto';
        }, { passive: true });
    }

    document.addEventListener('visibilitychange', function() {
        document.querySelectorAll('.shape').forEach(shape => {
            shape.style.animationPlayState = document.hidden ? 'paused' : 'running';
        });
    });

    console.log('Brooklyn Eatery website initialized successfully!');
});