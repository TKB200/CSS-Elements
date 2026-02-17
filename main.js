document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'theme-light';
    body.className = savedTheme;

    themeToggle.addEventListener('click', () => {
        if (body.className === 'theme-light') {
            body.className = 'theme-dark';
            localStorage.setItem('theme', 'theme-dark');
        } else {
            body.className = 'theme-light';
            localStorage.setItem('theme', 'theme-light');
        }
    });

    // Add some 3D parallax effect to the 3D card (optional enhancement)
    const card = document.querySelector('.card-3d-wrapper');
    if (card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            // Note: This overrides the hover flip, so we use it carefully or skip if we want the 180 flip
            // For this demo, let's keep the flip logic and just add a slight tilt to the wrapper
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    }

    // Scroll reveal effect
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);
    });

    // Handle intersection observer classes dynamically
    const revealSections = () => {
        document.querySelectorAll('.feature-section').forEach(section => {
            if (section.getBoundingClientRect().top < window.innerHeight * 0.8) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', revealSections);
    revealSections();
});
