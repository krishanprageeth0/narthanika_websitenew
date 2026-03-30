/* script.js */
document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Glass Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('glass-modern');
            navbar.classList.remove('bg-transparent', 'border-transparent');
        } else {
            navbar.classList.remove('glass-modern');
            navbar.classList.add('bg-transparent', 'border-transparent');
        }
    });

    if (window.scrollY <= 20) {
        navbar.classList.add('bg-transparent', 'border-transparent');
        navbar.classList.remove('glass-modern');
    }

    // --- Mobile Menu Toggle with Animated Hamburger ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const line1 = document.getElementById('line1');
    const line2 = document.getElementById('line2');
    const line3 = document.getElementById('line3');

    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('translate-x-full');
            // Colors logic for light theme
            line1.classList.remove('bg-brand-blue');
            line2.classList.remove('bg-brand-blue');
            line3.classList.remove('bg-brand-blue');
            line1.classList.add('bg-brand-maroon', 'rotate-45', 'translate-y-[8px]');
            line2.classList.add('bg-brand-maroon', 'opacity-0');
            line3.classList.add('bg-brand-maroon', '-rotate-45', '-translate-y-[8px]');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.add('translate-x-full');
            line1.classList.remove('bg-brand-maroon', 'rotate-45', 'translate-y-[8px]');
            line2.classList.remove('bg-brand-maroon', 'opacity-0');
            line3.classList.remove('bg-brand-maroon', '-rotate-45', '-translate-y-[8px]');
            line1.classList.add('bg-brand-blue');
            line2.classList.add('bg-brand-blue');
            line3.classList.add('bg-brand-blue');
            document.body.style.overflow = '';
        }
    }

    mobileBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // --- High-End Reveal Animations via Intersection Observer ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });

    // --- Gallery Photo List (photo1.jpeg – photo61.jpeg from gallery/ folder) ---
    const galleryContainer = document.getElementById('lightbox-gallery');

    // All 61 photos explicitly listed from the gallery folder
    const galleryPhotos = [
        'gallery/photo1.jpeg',
        'gallery/photo2.jpeg',
        'gallery/photo3.jpeg',
        'gallery/photo4.jpeg',
        'gallery/photo5.jpeg',
        'gallery/photo6.jpeg',
        'gallery/photo7.jpeg',
        'gallery/photo8.jpeg',
        'gallery/photo9.jpeg',
        'gallery/photo10.jpeg',
        'gallery/photo11.jpeg',
        'gallery/photo12.jpeg',
        'gallery/photo13.jpeg',
        'gallery/photo14.jpeg',
        'gallery/photo15.jpeg',
        'gallery/photo16.jpeg',
        'gallery/photo17.jpeg',
        'gallery/photo18.jpeg',
        'gallery/photo19.jpeg',
        'gallery/photo20.jpeg',
        'gallery/photo21.jpeg',
        'gallery/photo22.jpeg',
        'gallery/photo23.jpeg',
        'gallery/photo24.jpeg',
        'gallery/photo25.jpeg',
        'gallery/photo26.jpeg',
        'gallery/photo27.jpeg',
        'gallery/photo28.jpeg',
        'gallery/photo29.jpeg',
        'gallery/photo30.jpeg',
        'gallery/photo31.jpeg',
        'gallery/photo32.jpeg',
        'gallery/photo33.jpeg',
        'gallery/photo34.jpeg',
        'gallery/photo35.jpeg',
        'gallery/photo36.jpeg',
        'gallery/photo37.jpeg',
        'gallery/photo38.jpeg',
        'gallery/photo39.jpeg',
        'gallery/photo40.jpeg',
        'gallery/photo41.jpeg',
        'gallery/photo42.jpeg',
        'gallery/photo43.jpeg',
        'gallery/photo44.jpeg',
        'gallery/photo45.jpeg',
        'gallery/photo46.jpeg',
        'gallery/photo47.jpeg',
        'gallery/photo48.jpeg',
        'gallery/photo49.jpeg',
        'gallery/photo50.jpeg',
        'gallery/photo51.jpeg',
        'gallery/photo52.jpeg',
        'gallery/photo53.jpeg',
        'gallery/photo54.jpeg',
        'gallery/photo55.jpeg',
        'gallery/photo56.jpeg',
        'gallery/photo57.jpeg',
        'gallery/photo58.jpeg',
        'gallery/photo59.jpeg',
        'gallery/photo60.jpeg',
        'gallery/photo61.jpeg'
    ];

    if (galleryContainer) {
        const delays = ['', 'animation-delay-100', 'animation-delay-200', 'animation-delay-300', 'animation-delay-400'];

        galleryPhotos.forEach((src, index) => {
            const delay = delays[index % delays.length];

            const div = document.createElement('div');
            div.className = `gallery-item rounded-2xl overflow-hidden shadow-md group cursor-pointer reveal-up ${delay} relative`;
            div.dataset.index = index;
            div.dataset.src = src;
            div.innerHTML = `
                <img src="${src}"
                     alt="Class Photo ${index + 1}"
                     loading="lazy"
                     class="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                     onerror="this.closest('.gallery-item').style.display='none'">
                <div class="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/40 transition-all duration-300 flex items-center justify-center pointer-events-none">
                    <i class="fas fa-expand text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"></i>
                </div>`;
            galleryContainer.appendChild(div);

            // Re-observe for scroll animation
            observer.observe(div);
        });
    }

    // --- Lightbox Gallery ---
    // Re-query after dynamic build
    const getGalleryItems = () => document.querySelectorAll('.gallery-item');
    const overlay = document.getElementById('lightbox-overlay');
    const lbImage = document.getElementById('lb-image');
    const lbCounter = document.getElementById('lb-counter');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    let currentLbIndex = 0;

    function openLightbox(index) {
        const items = getGalleryItems();
        currentLbIndex = index;
        const item = items[index];
        const img = item.querySelector('img');
        lbImage.style.opacity = '0';
        lbImage.src = img ? img.src : item.dataset.src;
        lbImage.onload = () => { lbImage.style.opacity = '1'; };
        lbCounter.textContent = `${index + 1} / ${items.length}`;
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }

    function showNext() {
        const total = getGalleryItems().length;
        openLightbox((currentLbIndex + 1) % total);
    }
    function showPrev() {
        const total = getGalleryItems().length;
        openLightbox((currentLbIndex - 1 + total) % total);
    }

    // Delegate click — works for dynamically added items
    galleryContainer && galleryContainer.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item');
        if (!item) return;
        const items = Array.from(getGalleryItems());
        openLightbox(items.indexOf(item));
    });

    // Media gallery simple lightbox triggers
    document.querySelectorAll('.lightbox-trigger').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lbImage.style.opacity = '0';
            lbImage.src = img ? img.src : item.getAttribute('data-src');
            lbImage.onload = () => { lbImage.style.opacity = '1'; };
            lbCounter.textContent = '';
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbNext) lbNext.addEventListener('click', showNext);
    if (lbPrev) lbPrev.addEventListener('click', showPrev);

    overlay && overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (overlay && overlay.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        }
    });

});
