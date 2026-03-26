// ==========================================
// WESTERN WEAR COLLECTION - INTERACTIVE FEATURES
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all features
    initLazyLoading();
    initCardInteractions();
    initSmoothScroll();
    initSearchFilter();
    initImageErrorHandling();
    
});

// ==========================================
// 1. LAZY LOADING FOR IMAGES
// ==========================================

function initLazyLoading() {
    const images = document.querySelectorAll('.card img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                // Simulate loading effect
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 100);
                
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==========================================
// 2. CARD INTERACTIONS
// ==========================================

function initCardInteractions() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        // Add click ripple effect
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on link
            if (e.target.tagName === 'A') return;
            
            createRipple(e, this);
        });
        
        // Add tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        // Reset on mouse leave
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Create ripple effect
function createRipple(e, card) {
    const ripple = document.createElement('span');
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(212, 175, 55, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    card.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// 3. SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// 4. SEARCH/FILTER FUNCTIONALITY
// ==========================================

function initSearchFilter() {
    // Create search box dynamically
    const section = document.querySelector('.women-western');
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.innerHTML = `
        <input type="text" id="searchInput" placeholder="Search western wear..." 
               style="
                   width: 100%;
                   max-width: 400px;
                   padding: 15px 25px;
                   border: 2px solid #d4af37;
                   border-radius: 50px;
                   font-size: 16px;
                   outline: none;
                   background: rgba(255,255,255,0.1);
                   color: #fff;
                   margin: 0 auto 30px;
                   display: block;
                   transition: all 0.3s ease;
                   font-family: 'Poppins', sans-serif;
               ">
    `;
    
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.card');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
    
    // Search input focus effects
    searchInput.addEventListener('focus', function() {
        this.style.background = 'rgba(255,255,255,0.2)';
        this.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.3)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.style.background = 'rgba(255,255,255,0.1)';
        this.style.boxShadow = 'none';
    });
}

// ==========================================
// 5. IMAGE ERROR HANDLING
// ==========================================

function initImageErrorHandling() {
    const fallbackImages = {
        'aline.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=A-line+Dress',
        'bodycon.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Bodycon+Dress',
        'wrap.jpg': 'https://via.placeholder.com/300x400/0f3460/d4af37?text=Wrap+Dress',
        'T10.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=T-shirt',
        'tanktop.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Tank+Top',
        'croptop.jpg': 'https://via.placeholder.com/300x400/0f3460/d4af37?text=Crop+Top',
        'blouse.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=Blouse',
        'tunic.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Tunic',
        'shirt.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=Shirts',
        'je10.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Jeans',
        'tr14.jpg': 'https://via.placeholder.com/300x400/0f3460/d4af37?text=Trousers',
        'pants.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=Pants',
        's3.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Skirts',
        'jumpsuit.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=Jumpsuit',
        'playsuit.jpg': 'https://via.placeholder.com/300x400/16213e/d4af37?text=Playsuit',
        'sh2.jpg': 'https://via.placeholder.com/300x400/0f3460/d4af37?text=Shorts',
        'coord.jpg': 'https://via.placeholder.com/300x400/1a1a2e/d4af37?text=Co-ord+Sets'
    };
    
    document.querySelectorAll('.card img').forEach(img => {
        img.addEventListener('error', function() {
            const src = this.src.split('/').pop();
            if (fallbackImages[src]) {
                this.src = fallbackImages[src];
            } else {
                this.src = `https://via.placeholder.com/300x400/1a1a2e/d4af37?text=${encodeURIComponent(this.alt)}`;
            }
        });
    });
}

// ==========================================
// 6. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card').forEach(card => {
    scrollObserver.observe(card);
});