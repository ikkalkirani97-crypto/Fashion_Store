// ==========================================
// SIMPLE LIGHTBOX - FAKT IMAGE
// ==========================================

function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = src;
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ==========================================
// GALLERY MODAL
// ==========================================

let slideIndex = 1;

function openGallery() {
    document.getElementById('galleryModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    showSlide(slideIndex);
}

function closeGallery() {
    document.getElementById('galleryModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function changeSlide(n) {
    showSlide(slideIndex += n);
}

function currentSlide(n) {
    showSlide(slideIndex = n);
}

function showSlide(n) {
    const slides = document.getElementsByClassName('gallery-slide');
    const dots = document.getElementsByClassName('dot');
    
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

// Auto-advance gallery
setInterval(() => {
    if (document.getElementById('galleryModal').style.display === 'block') {
        changeSlide(1);
    }
}, 5000);

// ==========================================
// BOOKING MODAL
// ==========================================

function openBooking() {
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('input[type="date"]').min = today;
}

function closeBooking() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function handleBooking(e) {
    e.preventDefault();
    
    const btn = e.target.querySelector('.submit-btn');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
        btn.style.background = '#28a745';
        
        setTimeout(() => {
            closeBooking();
            e.target.reset();
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
            alert('Thank you! Your consultation request has been sent. The team will contact you within 24 hours.');
        }, 1500);
    }, 2000);
}

// ==========================================
// EVENT LISTENERS
// ==========================================

// Close on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeGallery();
        closeBooking();
    }
});

// Close modals on outside click
window.onclick = function(event) {
    const galleryModal = document.getElementById('galleryModal');
    const bookingModal = document.getElementById('bookingModal');
    const lightbox = document.getElementById('lightbox');
    
    if (event.target === galleryModal) {
        closeGallery();
    }
    if (event.target === bookingModal) {
        closeBooking();
    }
    if (event.target === lightbox) {
        closeLightbox();
    }
}

// ==========================================
// ENTRANCE ANIMATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.designer-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        card.style.transition = 'all 1s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});
