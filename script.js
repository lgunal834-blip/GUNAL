// Mobile nav toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
});

// Close nav when a link is clicked (mobile)
navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Reveal on scroll using IntersectionObserver
const revealTargets = [
    ...document.querySelectorAll('.hero-text, .hero-card, .card, .section-header')
];

revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealTargets.forEach(el => observer.observe(el));

// Subtle parallax hover glow for cards
document.querySelectorAll('.card.glow').forEach(card => {
    card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        card.style.transform = `translateY(-4px) rotateX(${ -y }deg) rotateY(${ x }deg)`;
    });

    card.addEventListener('pointerleave', () => {
        card.style.transform = '';
    });
});
// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================

// Get all anchor links that start with #
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// Add click event listener to each anchor link
anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Get the target section ID from the href attribute
        const targetId = this.getAttribute('href');
        
        // Only prevent default if it's a valid anchor link (not just #)
        if (targetId !== '#' && targetId !== '') {
            e.preventDefault();
            
            // Find the target section element
            const targetSection = document.querySelector(targetId);
            
            // If target section exists, scroll to it smoothly
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// SIMPLE FADE-IN ANIMATION ON SCROLL
// ============================================

// Function to check if an element is visible in the viewport
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get all sections on the page
const sections = document.querySelectorAll('section');

// Function to add fade-in effect when sections come into view
function handleScrollAnimation() {
    sections.forEach(section => {
        if (isElementInViewport(section)) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
}

// Set initial styles for animation
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Add scroll event listener
window.addEventListener('scroll', handleScrollAnimation);

// Call once on page load to check initial viewport
handleScrollAnimation();
