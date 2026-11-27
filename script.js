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

    // Update tanggal otomatis sesuai hari ini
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

    // Elemen Hero Slider (Siang -> Sore / Golden Hour -> Malam)

    // Elemen Hero Slider (Siang -> Sore / Golden Hour -> Malam)
    const heroSlides = document.querySelectorAll('.hero-slide');
    const timeIndicator = document.getElementById('time-indicator');
    let currentSlideIndex = 0;

    // 1. Auto-Slider Background Bergerak Perlahan ke Kanan (Siang - Sore - Malam)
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

    // 1b. Slider 2 Gambar di Section Tentang (#tunjunganSlider) + Caption Dinamis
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

    // 2. Toggle Menu Mobile (Hamburger)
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

    // 3. Efek Navbar saat halaman di-scroll & Active Link Spy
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

        // Back to top button
        if (backToTop) {
            if (window.scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    // 4. Back to Top
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Filter Interaktif untuk Bagian Kuliner & Spot Wisata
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

    // 6. Smooth scroll for anchor links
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

    // 7. Close menu on click outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });

    // 8. Escape key to close menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });
});