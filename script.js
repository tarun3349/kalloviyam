// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu a, .footer-links a');
    
    // Add smooth scroll behavior to all nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle anchor links
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Handle hero buttons
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Carousel functionality for projects
    const carouselContainer = document.querySelector('.carousel-container');
    const carouselArrow = document.querySelector('.carousel-arrow');
    
    if (carouselArrow && carouselContainer) {
        carouselArrow.addEventListener('click', function() {
            const scrollAmount = carouselContainer.offsetWidth * 0.8;
            carouselContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }
    
    // Add scroll effect to navbar (optional - can make it more prominent on scroll)
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle (if needed for smaller screens)
    // This can be enhanced if you want a hamburger menu for mobile
    const handleResize = function() {
        const navMenu = document.querySelector('.nav-menu');
        if (window.innerWidth <= 768) {
            // Mobile-specific adjustments can be added here
        }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
});

