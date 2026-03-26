// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxPrice = document.getElementById('lightbox-price');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.querySelector('.lightbox-prev');
const nextBtn = document.querySelector('.lightbox-next');

let currentIndex = 0;

// Open lightbox
function openLightbox(index) {
    currentIndex = index;
    const img = galleryItems[index].querySelector('img');
    const price = galleryItems[index].querySelector('.price-tag').textContent;
    
    lightboxImg.src = img.src;
    lightboxPrice.textContent = price;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Next image
function nextImage() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    const img = galleryItems[currentIndex].querySelector('img');
    const price = galleryItems[currentIndex].querySelector('.price-tag').textContent;
    lightboxImg.src = img.src;
    lightboxPrice.textContent = price;
}

// Previous image
function prevImage() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    const img = galleryItems[currentIndex].querySelector('img');
    const price = galleryItems[currentIndex].querySelector('.price-tag').textContent;
    lightboxImg.src = img.src;
    lightboxPrice.textContent = price;
}

// Event listeners
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
});

closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextImage();
});
prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevImage();
});

// Close on outside click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

console.log('Gallery ready with', galleryItems.length, 'images');