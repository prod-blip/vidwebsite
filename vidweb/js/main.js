/**
 * APEX Creative Agency - Main JavaScript
 * DNEG-Inspired Interactive Features
 */

(function() {
    'use strict';

    // ================================================
    // DOM Elements
    // ================================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');
    const revealElements = document.querySelectorAll('.reveal, .reveal-from-right');

    // ================================================
    // State
    // ================================================
    let lastScrollY = window.scrollY;
    let ticking = false;

    // ================================================
    // Navigation - Scroll Hide/Show
    // ================================================
    function handleNavScroll() {
        const currentScrollY = window.scrollY;
        const scrollThreshold = 100;

        // Add scrolled class when past threshold
        if (currentScrollY > scrollThreshold) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }

        // Hide/show based on scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 300) {
            // Scrolling down - hide nav
            navbar.classList.add('nav-hidden');
        } else {
            // Scrolling up - show nav
            navbar.classList.remove('nav-hidden');
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(handleNavScroll);
            ticking = true;
        }
    }

    // ================================================
    // Mobile Navigation Toggle
    // ================================================
    function toggleMobileNav() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileNav() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ================================================
    // Smooth Scroll for Navigation Links
    // ================================================
    function handleNavClick(e) {
        const href = this.getAttribute('href');

        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                closeMobileNav();

                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }

    // ================================================
    // Intersection Observer - Reveal Animations
    // ================================================
    function createRevealObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Optional: Stop observing after reveal
                    // observer.unobserve(entry.target);
                }
            });
        }, options);

        revealElements.forEach(element => {
            observer.observe(element);
        });

        return observer;
    }

    // ================================================
    // Back to Top Button
    // ================================================
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // ================================================
    // Hero Video Handling
    // ================================================
    function handleHeroVideo() {
        const heroVideo = document.querySelector('.hero-video');

        if (heroVideo) {
            // Ensure video plays on page load
            heroVideo.play().catch(err => {
                console.log('Video autoplay was prevented:', err);
            });

            // Pause video when not visible (performance optimization)
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        heroVideo.play();
                    } else {
                        heroVideo.pause();
                    }
                });
            }, { threshold: 0.25 });

            videoObserver.observe(heroVideo);
        }
    }

    // ================================================
    // Parallax Effect for Hero (Optional Enhancement)
    // ================================================
    function handleParallax() {
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');

        if (!hero || !heroContent) return;

        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;

        if (scrollY < heroHeight) {
            const parallaxSpeed = 0.4;
            const opacity = 1 - (scrollY / heroHeight) * 1.5;

            heroContent.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
            heroContent.style.opacity = Math.max(opacity, 0);
        }
    }

    // ================================================
    // Cursor Effect (Optional - Desktop Only)
    // ================================================
    function initCustomCursor() {
        // Only on desktop
        if (window.matchMedia('(hover: hover)').matches) {
            const cursor = document.createElement('div');
            cursor.className = 'custom-cursor';
            document.body.appendChild(cursor);

            let mouseX = 0;
            let mouseY = 0;
            let cursorX = 0;
            let cursorY = 0;

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            function animateCursor() {
                const speed = 0.15;
                cursorX += (mouseX - cursorX) * speed;
                cursorY += (mouseY - cursorY) * speed;

                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';

                requestAnimationFrame(animateCursor);
            }

            // Cursor hover states
            const hoverTargets = document.querySelectorAll('a, button, .work-card');
            hoverTargets.forEach(target => {
                target.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
                target.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
            });

            animateCursor();
        }
    }

    // ================================================
    // Staggered Animation for Grid Items
    // ================================================
    function initStaggeredAnimations() {
        const grids = document.querySelectorAll('.work-grid, .services-grid, .news-grid');

        grids.forEach(grid => {
            const items = grid.children;

            Array.from(items).forEach((item, index) => {
                if (!item.style.transitionDelay) {
                    item.style.transitionDelay = `${index * 0.1}s`;
                }
            });
        });
    }

    // ================================================
    // Loading Animation
    // ================================================
    function handlePageLoad() {
        document.body.classList.add('loaded');

        // Trigger hero animations after a short delay
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero .reveal');
            heroElements.forEach(el => el.classList.add('revealed'));
        }, 300);
    }

    // ================================================
    // Keyboard Navigation
    // ================================================
    function handleKeyboard(e) {
        // Close mobile nav on Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileNav();
        }
    }

    // ================================================
    // Performance: Debounce/Throttle utilities
    // ================================================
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

    // ================================================
    // Initialize Everything
    // ================================================
    function init() {
        // Scroll events
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('scroll', debounce(handleParallax, 10), { passive: true });

        // Navigation
        navToggle?.addEventListener('click', toggleMobileNav);
        navLinks.forEach(link => link.addEventListener('click', handleNavClick));

        // Back to top
        backToTop?.addEventListener('click', scrollToTop);

        // Keyboard
        document.addEventListener('keydown', handleKeyboard);

        // Initialize features
        createRevealObserver();
        handleHeroVideo();
        initStaggeredAnimations();

        // Optional: Custom cursor (uncomment to enable)
        // initCustomCursor();

        // Page load
        if (document.readyState === 'complete') {
            handlePageLoad();
        } else {
            window.addEventListener('load', handlePageLoad);
        }

        console.log('APEX Creative Agency - Site Initialized');
    }

    // ================================================
    // Start
    // ================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
