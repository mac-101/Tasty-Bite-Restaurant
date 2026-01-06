// Scroll animation — now supports Animate.css via data-animation, plus data-delay and data-duration
document.addEventListener('DOMContentLoaded', function () {
    const ANIMATE_PREFIX = 'animate__';
    const ensureAnimClass = (name) => {
        if (!name) return null;
        return name.startsWith(ANIMATE_PREFIX) ? name : (ANIMATE_PREFIX + name);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;

            // If a data-animation is set, add Animate.css classes
            const rawAnim = el.dataset.animation;
            const animClass = ensureAnimClass(rawAnim) || 'animate__fadeInUp';

            // Apply delay/duration if provided (do not override inline style if not set)
            if (el.dataset.delay) el.style.animationDelay = el.dataset.delay;
            if (el.dataset.duration) el.style.setProperty('--animate-duration', el.dataset.duration);

            el.classList.add('animate__animated', animClass);
            // keep previous visible class for any custom CSS that uses it
            el.classList.add('visible');

            // default: animate once
            observer.unobserve(el);
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

const mobileNav = document.getElementById('mobile-nav');
const toggleNav = () => {
    mobileNav.classList.toggle('hidden');
};
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        mobileNav.classList.add('hidden');
    }
});

document.getElementById('mobile-nav-toggle').addEventListener('click', toggleNav);

