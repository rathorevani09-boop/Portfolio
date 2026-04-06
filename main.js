document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll Parallax
    const parallaxLayers = document.querySelectorAll('.parallax-layer');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        parallaxLayers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-speed')) || 0.1;
            // Negative speed implies moving up faster than scroll, positive implies lagging behind.
            // Using translateY for performant scrolling. 
            const yPos = -(scrolled * speed);
            
            // To preserve CSS animations (like the floating keyframes), 
            // we should ideally set this via a CSs variable, but applying
            // transform directly overrides the animation. 
            // Better approach: wrap the element or use CSS variables.
            // Since we applied float straight to elements, let's update a custom variable!
            layer.style.setProperty('--scroll-offset', `${yPos}px`);
            
            // Modify styles to compute the transform if needed:
            // "transform: translateY(calc(var(--float-offset, 0px) + var(--scroll-offset, 0px)))"
            // Let's implement this cleanly:
            layer.style.transform = `translateY(${yPos}px)`;
        });
    });

    // 2. 3D Mouse Move Parallax (Tilt Effect for Glass Cards)
    const glassCards = document.querySelectorAll('.glass-card');
    
    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 10 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            // Apply scale slightly on hover, plus the rotation
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            // For CSS transitions to take over nicely
            card.style.transition = 'transform 0.5s ease-out';
            
            setTimeout(() => {
                card.style.transition = '';
            }, 500);
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none'; // remove transition for snappy follow
        });
    });

    // Generate dynamic stars/particles
    function createStars(containerId, count) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.width = Math.random() * 3 + 'px';
            star.style.height = star.style.width;
            star.style.backgroundColor = '#fff';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = Math.random() * 100 + 'vh';
            star.style.opacity = Math.random();
            star.style.animation = `fade-bounce ${3 + Math.random() * 5}s infinite`;
            
            container.appendChild(star);
        }
    }

    createStars('stars', 50);
});
