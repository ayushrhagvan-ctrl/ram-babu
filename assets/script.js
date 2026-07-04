document.addEventListener('DOMContentLoaded', () => {

    // ============ BOOKING MODAL ============
    const modal = document.getElementById('bookingModal');
    const openBtns = document.querySelectorAll('.book-btn');
    const closeBtn = document.querySelector('.close-btn');

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for booking with LIFO Smart Gardener! We will contact you shortly to confirm your appointment.');
            modal.classList.remove('active');
            bookingForm.reset();
        });
    }

    // ============ HERO SLIDER ============
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');

    if (slides.length > 0) {
        let current = 0;
        let autoSlideTimer;

        function goToSlide(index) {
            slides[current].classList.remove('active');
            dots[current].classList.remove('active');
            current = (index + slides.length) % slides.length;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
        }

        function startAuto() {
            autoSlideTimer = setInterval(() => goToSlide(current + 1), 5500);
        }

        function stopAuto() {
            clearInterval(autoSlideTimer);
        }

        if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(current - 1); stopAuto(); startAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(current + 1); stopAuto(); startAuto(); });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                goToSlide(parseInt(dot.dataset.index));
                stopAuto();
                startAuto();
            });
        });

        // Swipe support
        let touchStartX = 0;
        const sliderEl = document.querySelector('.hero-slider');
        if (sliderEl) {
            sliderEl.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; });
            sliderEl.addEventListener('touchend', (e) => {
                const diff = touchStartX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 50) {
                    goToSlide(diff > 0 ? current + 1 : current - 1);
                    stopAuto(); startAuto();
                }
            });
        }

        startAuto();
    }

    // ============ STATS COUNTER ANIMATION ============
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsAnimated = true;
            statNumbers.forEach(el => {
                const target = parseInt(el.dataset.target);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // run once on load

    // ============ STICKY HEADER SHRINK ============
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                header.style.padding = '0.6rem 5%';
                header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
            } else {
                header.style.padding = '1rem 5%';
                header.style.boxShadow = '';
            }
        });
    }

});
