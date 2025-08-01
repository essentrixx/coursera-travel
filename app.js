// Page Navigation
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.page-section');
        const hamburger = document.getElementById('hamburger');
        const navLinksContainer = document.getElementById('navLinks');
        const navbar = document.getElementById('navbar');
        const loading = document.getElementById('loading');

        // Hide loading screen after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loading.classList.add('hidden');
            }, 1000);
        });

        // Navigation functionality
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                
                // Update active states
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Show target section
                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetPage) {
                        section.classList.add('active');
                        window.scrollTo(0, 0);
                    }
                });
                
                // Close mobile menu
                navLinksContainer.classList.remove('active');
            });
        });

        // Hamburger menu toggle
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll to recommendations
        function scrollToRecommendations() {
            document.getElementById('recommendations').scrollIntoView({ 
                behavior: 'smooth' 
            });
        }

        // Form submission
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            alert(`Thank you for contacting us, ${data.name}! We'll respond to your email (${data.email}) within 24 hours.`);
            
            // Reset form
            contactForm.reset();
        });

        // Add interactive hover effects to cards
        const cards = document.querySelectorAll('.recommendation-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const destination = card.querySelector('h3').textContent;
                alert(`Discover more about ${destination}! Full destination guide coming soon.`);
            });
        });

        // Add animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all cards
        document.querySelectorAll('.recommendation-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });

        // Add parallax effect to hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero && scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });

        // Add dynamic greeting based on time
        const heroH1 = document.querySelector('.hero h1');
        const hour = new Date().getHours();
        let greeting = 'Discover Your Perfect Destination';
        
        if (hour < 12) {
            greeting = 'Good Morning, Traveler! Discover Your Perfect Destination';
        } else if (hour < 18) {
            greeting = 'Good Afternoon! Discover Your Perfect Destination';
        } else {
            greeting = 'Good Evening! Discover Your Perfect Destination';
        }
        
        if (heroH1) {
            heroH1.textContent = greeting;
        }