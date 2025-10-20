document.addEventListener('DOMContentLoaded', function() {

    // ======== Mobile Navigation Toggle (Hamburger Menu) ========
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                navToggle.classList.remove('active');
            }
        });
    });


    // ======== Fade-in Sections on Scroll ========
    const sections = document.querySelectorAll('section');

    const options = {
        root: null, // it is the viewport
        threshold: 0.1, // 10% of the item must be visible
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        // We don't want to animate the hero section, it's already visible
        if (section.id !== 'hero') {
            observer.observe(section);
        }
    });

});