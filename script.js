document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });


    // --- Live Gallery Logic ---
    const galleryContainer = document.getElementById('gallery-container');
    const images = [
        'b9.jpg', 
        'b1.jpg', 
        'b2.jpg',
        'b3.jpg', 
        'b5.jpg',
        'b6.jpg',
        'b7.jpg',
        'b8.jpg',
        'b9.jpg' 
    ];
    let currentImageIndex = 0;

    images.forEach(src => { new Image().src = src; }); // Preload images

    const switchImage = () => {
        if (!galleryContainer) return; // Exit if gallery container not found

        const currentImage = galleryContainer.querySelector('.opacity-100');
        if (currentImage) {
            currentImage.style.opacity = '0';
            setTimeout(() => {
                if (currentImage.parentNode) {
                   currentImage.remove();
                }
            }, 700); // Match transition duration
        }
        
        currentImageIndex = (currentImageIndex + 1) % images.length;
        
        const newImage = document.createElement('img');
        newImage.src = images[currentImageIndex];
        newImage.alt = `Gallery Image ${currentImageIndex + 1}`;
        newImage.className = 'gallery-image w-full h-full object-cover absolute top-0 left-0 opacity-0';
        newImage.onerror = function() {
            this.onerror=null;
            this.src='https://placehold.co/1200x800/cccccc/333333?text=Image+Not+Found';
        };
        
        galleryContainer.appendChild(newImage);
        
        setTimeout(() => newImage.style.opacity = '1', 50);
    };

    setInterval(switchImage, 2500); // 2.5 seconds interval


    // --- Scroll Animations ---
    const sections = document.querySelectorAll('.section-animate');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1 
    });

    sections.forEach(section => {
        observer.observe(section);
    });
    // Trigger animation for the home section on load
    const homeSectionText = document.querySelector('#home .section-animate');
    const homeSectionImage = document.querySelectorAll('#home .section-animate')[1];
    if(homeSectionText) setTimeout(() => homeSectionText.classList.add('is-visible'), 100);
    if(homeSectionImage) setTimeout(() => homeSectionImage.classList.add('is-visible'), 100);


    // --- Dynamic Copyright Year ---
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

});

