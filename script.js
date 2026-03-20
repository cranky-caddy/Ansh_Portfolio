document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor with Lerp ---
    const cursor = document.querySelector('.custom-cursor');
    const hoverTargets = document.querySelectorAll('.hover-target, a, button');
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function renderCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
        requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    document.addEventListener('mouseenter', () => {
        cursor.classList.remove('hidden');
    });
    document.addEventListener('mouseleave', () => {
        cursor.classList.add('hidden');
    });

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => cursor.classList.add('hover-active'));
        target.addEventListener('mouseleave', () => cursor.classList.remove('hover-active'));
    });

    // --- Magnetic Buttons ---
    const magnets = document.querySelectorAll('.view-project-btn, .nav-back');
    magnets.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const menuLinks = document.querySelectorAll('.nav-links a');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            if(navLinksContainer.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Hero Text Staggered Animation ---
    const words = document.querySelectorAll('.hero-title .word');
    words.forEach((word, index) => {
        word.style.transition = `transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1 + 0.2}s`;
    });
    // Trigger animation slightly after load
    setTimeout(() => {
        words.forEach(word => {
            word.style.transform = 'translateY(0)';
        });
    }, 100);

    // --- Reveal on Scroll ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));


    // --- Project Modals ---
    const viewButtons = document.querySelectorAll('.view-project-btn');
    const closeButtons = document.querySelectorAll('.modal-close');
    const modals = document.querySelectorAll('.project-modal');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-project');
            const targetModal = document.getElementById(`modal-${projectId}`);
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // prevent scrolling
            }
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modals.forEach(modal => modal.classList.remove('active'));
            document.body.style.overflow = ''; // restore scrolling
        });
    });

    // Add scale effect to project card scroll stacking
    const projectCards = document.querySelectorAll('.project-card');
    
    // Smooth scrolling using Lenis (Optional, disabled due to vanilla requirement, native scroll is fine)
    // We already added smooth scroll via CSS `scroll-behavior: smooth`. 
    
    // Let's add scale adjustment for project stack (like folding backwards)
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        projectCards.forEach((card, index) => {
            const cardTop = card.offsetTop;
            // When we scroll past the top of the card + some threshold, scale it down slightly
            if(scrolled > cardTop - window.innerHeight/2) {
                // let scale = 1 - ((scrolled - cardTop) * 0.0005);
                // scale = Math.max(0.95, scale);
                // card.style.transform = `scale(${scale})`; // Native sticky looks good enough, skipping scale to avoid complexity
            }
        });
    });
});
