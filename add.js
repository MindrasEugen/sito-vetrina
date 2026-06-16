/**
 * ==========================================================================
 * MAISON AURA — CORE INTERACTION ENGINE
 * ==========================================================================
 */

function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

function initMobileMenu() {
    const toggleBtn = document.querySelector('.header__toggle');
    const navMenu = document.querySelector('.header__nav');
    const menuLinks = document.querySelectorAll('.header__link');

    if (!toggleBtn || !navMenu) return;

    const toggleMenu = () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        
        toggleBtn.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('header__nav--open');
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    };

    const closeMenu = () => {
        toggleBtn.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('header__nav--open');
        document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', toggleMenu);

    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

function initScrollReveal() {
    const targets = document.querySelectorAll('.collection__item, .collection__header, .about__content, .about__image-wrapper');
    
    if (targets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('reveal-element--visible'));
        return;
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-element--visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    targets.forEach(element => {
        element.classList.add('reveal-element');
        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initScrollReveal();
});