document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation ---
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger to close icon (simple text change for now, could use actual icons)
            if (navLinks.classList.contains('active')) {
                navToggle.innerHTML = '✕'; // Close symbol
            } else {
                navToggle.innerHTML = '☰'; // Hamburger
            }
        });
    }

    // Close mobile nav on link click
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (navToggle) navToggle.innerHTML = '☰';
            }
        });
    });

    // --- Navbar Scroll Effect & Scroll To Top ---
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.querySelector('.scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (scrollTopBtn) {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    
    // Check if prefers reduced motion
    const prefersReducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

    if (!prefersReducedMotion && revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // If reduced motion or fallback, show all immediately
        revealElements.forEach(el => el.classList.add('active'));
    }

    // --- Number Counter Animation ---
    const counterElements = document.querySelectorAll('.stat-number');
    
    if (!prefersReducedMotion && counterElements.length > 0 && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target') || entry.target.innerText.replace(/\D/g, ''));
                    if(!isNaN(target) && !entry.target.classList.contains('counted')) {
                        entry.target.classList.add('counted');
                        animateValue(entry.target, 0, target, 2000);
                    }
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach(el => counterObserver.observe(el));
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // easeOutQuart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start) + (obj.getAttribute('data-suffix') || '+');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }


        // --- Hero Slider ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        const intervalTime = 4000;

        const updateSlider = (newIndex) => {
            slides[currentSlide].classList.remove('active');
            if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
            
            currentSlide = newIndex;
            
            slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            updateSlider((currentSlide + 1) % slides.length);
        };

        const prevSlide = () => {
            updateSlider((currentSlide - 1 + slides.length) % slides.length);
        };

        const resetInterval = () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        }

        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    if (index < slides.length) {
                        updateSlider(index);
                        resetInterval();
                    }
                });
            });
        }

        // Swipe support
        const heroSlider = document.querySelector('.hero');
        if (heroSlider) {
            let touchStartX = 0;
            let touchEndX = 0;
            
            heroSlider.addEventListener('touchstart', e => {
                touchStartX = e.changedTouches[0].screenX;
            }, {passive: true});
            
            heroSlider.addEventListener('touchend', e => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, {passive: true});

            function handleSwipe() {
                if (touchEndX < touchStartX - 50) {
                    nextSlide();
                    resetInterval();
                }
                if (touchEndX > touchStartX + 50) {
                    prevSlide();
                    resetInterval();
                }
            }
        }

        // Start auto play
        resetInterval();
    }

    // --- Testimonial Slider ---
    const testimonialTrack = document.querySelector('.testimonial-track');
    if (testimonialTrack) {
        const testimonialSlides = document.querySelectorAll('.testimonial-slide');
        let currentTestimonial = 0;
        
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
            testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
        }, 5000);
    }

    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#dc3545';
                } else {
                    field.style.borderColor = '#ddd';
                    
                    if (field.type === 'email') {
                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailPattern.test(field.value)) {
                            isValid = false;
                            field.style.borderColor = '#dc3545';
                        }
                    }
                }
            });

            if (isValid) {
                // Hide form and show success message
                const formElements = form.querySelectorAll('.form-row, .form-group, button');
                formElements.forEach(el => el.style.display = 'none');
                
                let successMsg = form.querySelector('.form-success');
                if (!successMsg) {
                    successMsg = document.createElement('div');
                    successMsg.className = 'form-success';
                    successMsg.innerHTML = '<strong>Success!</strong> Your message has been sent successfully. We will get back to you soon.';
                    form.appendChild(successMsg);
                }
                successMsg.style.display = 'block';
                form.reset();
            }
        });

        // Clear error styling on input
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = '#ddd';
            });
        });
    });
});



