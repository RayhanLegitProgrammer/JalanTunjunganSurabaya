document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const itemCards = document.querySelectorAll('.item-card');
    const backToTop = document.getElementById('back-to-top');
    const currentDateEl = document.getElementById('current-date');

    if (currentDateEl) {
        const now = new Date();
        const formattedDate = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(now);

        currentDateEl.textContent =
            formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    }

    const heroSlides = document.querySelectorAll('.hero-slide');
    const timeIndicator = document.getElementById('time-indicator');
    let currentSlideIndex = 0;

    if (heroSlides.length > 0) {
        setInterval(() => {
            const previousSlide = heroSlides[currentSlideIndex];
            currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
            const nextSlide = heroSlides[currentSlideIndex];

            nextSlide.classList.remove('active');
            void nextSlide.offsetWidth;
            nextSlide.classList.add('active');

            setTimeout(() => {
                previousSlide.classList.remove('active');
            }, 2200);

            if (timeIndicator) {
                const timeLabel = nextSlide.getAttribute('data-time');
                timeIndicator.style.opacity = '0';
                setTimeout(() => {
                    timeIndicator.textContent = timeLabel;
                    timeIndicator.style.opacity = '1';
                }, 400);
            }
        }, 9000);
    }

    const tunjunganSlider = document.getElementById('tunjunganSlider');
    if (tunjunganSlider) {
        const aboutSlides = tunjunganSlider.querySelectorAll('.slide-item');
        const dynamicCaption = document.getElementById('dynamicCaption');
        const prevAboutBtn = tunjunganSlider.querySelector('.prev-btn');
        const nextAboutBtn = tunjunganSlider.querySelector('.next-btn');
        let aboutSlideIndex = 0;

        function renderAboutSlide(index) {
            aboutSlides.forEach(slide => slide.classList.remove('active'));
            aboutSlides[index].classList.add('active');

            if (dynamicCaption) {
                const nextCaption = aboutSlides[index].getAttribute('data-caption') || '';
                dynamicCaption.style.opacity = '0';
                setTimeout(() => {
                    dynamicCaption.textContent = nextCaption;
                    dynamicCaption.style.opacity = '1';
                }, 150);
            }
        }

        if (nextAboutBtn) {
            nextAboutBtn.addEventListener('click', () => {
                aboutSlideIndex = (aboutSlideIndex + 1) % aboutSlides.length;
                renderAboutSlide(aboutSlideIndex);
            });
        }

        if (prevAboutBtn) {
            prevAboutBtn.addEventListener('click', () => {
                aboutSlideIndex = (aboutSlideIndex - 1 + aboutSlides.length) % aboutSlides.length;
                renderAboutSlide(aboutSlideIndex);
            });
        }

        renderAboutSlide(aboutSlideIndex);
    }

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        if (backToTop) {
            if (window.scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            itemCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('card-hidden');
                    card.style.display = 'block';
                } else {
                    card.classList.add('card-hidden');
                    setTimeout(() => {
                        if (card.classList.contains('card-hidden')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 20;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });

    const welcomeScreen = document.getElementById('welcome-screen');
    const heroContent = document.querySelector('.hero-content');

    const revealHero = () => {
        if (heroContent) {
            heroContent.classList.add('hero-ready');
        }
    };

    if (welcomeScreen) {
        const dismissWelcome = () => {
            if (!welcomeScreen.classList.contains('is-hidden')) {
                welcomeScreen.classList.add('is-hidden');
                setTimeout(revealHero, 180);
            }
        };

        const welcomeTimer = setTimeout(dismissWelcome, 1650);
        welcomeScreen.addEventListener('click', () => {
            clearTimeout(welcomeTimer);
            dismissWelcome();
        });
        document.addEventListener('keydown', () => {
            clearTimeout(welcomeTimer);
            dismissWelcome();
        }, { once: true });
    } else {
        revealHero();
    }

    const scrollProgress = document.getElementById('scroll-progress');
    const heroSliderEl = document.getElementById('hero-slider');

    const updateScrollEffects = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            scrollProgress.style.width = `${pct}%`;
        }
        if (heroSliderEl && scrollTop < window.innerHeight) {
            heroSliderEl.style.transform = `translate3d(0, ${scrollTop * 0.22}px, 0)`;
        }
    };

    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    updateScrollEffects();

    const revealTargets = document.querySelectorAll(
        '.section-header, .about-text, .about-image-wrapper, .timeline-item, .card, .gallery-item, .guide-card, .guide-map'
    );

    revealTargets.forEach((el, idx) => {
        el.classList.add('reveal-item');
        if (el.matches('.card, .gallery-item, .guide-card')) {
            el.style.transitionDelay = `${(idx % 3) * 80}ms`;
        }
    });

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('in-view'));
    }

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        document.body.appendChild(glow);

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let currentX = targetX;
        let currentY = targetY;

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        }, { passive: true });

        const animateGlow = () => {
            currentX += (targetX - currentX) * 0.1;
            currentY += (targetY - currentY) * 0.1;
            glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateGlow);
        };
        requestAnimationFrame(animateGlow);
    }
});