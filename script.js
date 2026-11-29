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

    // Background Hero statis (tanpa auto-slider / animasi geser)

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

    // 13. Fitur Interaktif jQuery (Filter Kartu, Lightbox Galeri, Smooth Scroll)
    if (typeof window.jQuery !== 'undefined') {
        const $ = window.jQuery;

        // Filter Kuliner & Spot Wisata dengan transisi jQuery
        $('.filter-btn').off('click').on('click', function () {
            const $btn = $(this);
            const filter = $btn.data('filter');

            $('.filter-btn').removeClass('active');
            $btn.addClass('active');

            const $cards = $('.item-card');
            $cards.stop(true, true).fadeOut(160).promise().done(function () {
                $cards.each(function () {
                    const $card = $(this);
                    if (filter === 'all' || $card.data('category') === filter) {
                        $card.fadeIn(220);
                    }
                });
            });
        });

        // Lightbox Galeri Foto dengan jQuery
        const $galleryItems = $('.gallery-item');
        const $lightbox = $('#gallery-lightbox');
        const $lightboxImg = $('#lightbox-img');
        const $lightboxCaption = $('#lightbox-caption');
        const $lightboxCounter = $('#lightbox-counter');
        let currentGalleryIdx = 0;

        function openLightbox(index) {
            if ($galleryItems.length === 0) return;
            currentGalleryIdx = (index + $galleryItems.length) % $galleryItems.length;
            const $item = $galleryItems.eq(currentGalleryIdx);
            const src = $item.find('img').attr('src') || '';
            const alt = $item.find('img').attr('alt') || '';
            const label = $item.find('.gallery-overlay span').text().trim() || alt;

            $lightboxImg.stop(true, true).fadeOut(100, function () {
                $lightboxImg.attr({ src, alt }).fadeIn(180);
            });
            $lightboxCaption.text(label);
            $lightboxCounter.text(`${currentGalleryIdx + 1} / ${$galleryItems.length}`);

            if (!$lightbox.is(':visible')) {
                $lightbox.css('display', 'flex').hide().fadeIn(220);
            }
        }

        function closeLightbox() {
            $lightbox.fadeOut(180);
        }

        $galleryItems.on('click', function () {
            openLightbox($galleryItems.index(this));
        });

        $('#lightbox-prev').on('click', function (e) {
            e.stopPropagation();
            openLightbox(currentGalleryIdx - 1);
        });

        $('#lightbox-next').on('click', function (e) {
            e.stopPropagation();
            openLightbox(currentGalleryIdx + 1);
        });

        $('#lightbox-close').on('click', closeLightbox);

        $lightbox.on('click', function (e) {
            if (e.target === this) {
                closeLightbox();
            }
        });

        $(document).on('keydown.lightbox', function (e) {
            if (!$lightbox.is(':visible')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') openLightbox(currentGalleryIdx - 1);
            if (e.key === 'ArrowRight') openLightbox(currentGalleryIdx + 1);
        });

        // Toggle Peta & Form Laporkan pada Panduan Berkunjung (jQuery)
        $('.guide-tab-btn').on('click', function () {
            const $btn = $(this);
            const targetTab = $btn.data('guide-tab');

            if ($btn.hasClass('active')) return;

            $('.guide-tab-btn').removeClass('active').attr('aria-selected', 'false');
            $btn.addClass('active').attr('aria-selected', 'true');

            const $petaPanel = $('#guide-panel-peta');
            const $laporkanPanel = $('#guide-panel-laporkan');

            if (targetTab === 'peta') {
                $laporkanPanel.stop(true, true).fadeOut(150, function () {
                    $petaPanel.stop(true, true).fadeIn(200);
                });
            } else {
                // Isi otomatis tanggal & jam saat ini jika masih kosong
                const now = new Date();
                if (!$('#report-date').val()) {
                    const yyyy = now.getFullYear();
                    const mm = String(now.getMonth() + 1).padStart(2, '0');
                    const dd = String(now.getDate()).padStart(2, '0');
                    $('#report-date').val(`${yyyy}-${mm}-${dd}`);
                }
                if (!$('#report-time').val()) {
                    const hh = String(now.getHours()).padStart(2, '0');
                    const min = String(now.getMinutes()).padStart(2, '0');
                    $('#report-time').val(`${hh}:${min}`);
                }

                $petaPanel.stop(true, true).fadeOut(150, function () {
                    $laporkanPanel.stop(true, true).fadeIn(200);
                });
            }
        });

        $('#guide-report-form').on('submit', function (e) {
            e.preventDefault();
            const nama = $.trim($('#report-name').val());
            const keluhan = $.trim($('#report-complaint').val());
            const tanggal = $('#report-date').val();
            const jam = $('#report-time').val();

            if (!nama || !keluhan || !tanggal || !jam) return;

            $('#report-feedback')
                .stop(true, true)
                .hide()
                .html(
                    `Terima kasih, <strong>${$('<div>').text(nama).html()}</strong>. Laporan keluhan Anda untuk tanggal <strong>${tanggal}</strong> pukul <strong>${jam}</strong> telah dicatat.`
                )
                .fadeIn(220);

            this.reset();
        });
    }
});