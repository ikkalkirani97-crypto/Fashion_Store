// Mobile Menu Toggle
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  const navAuth = document.querySelector('.nav-auth');
  const mobileToggle = document.querySelector('.mobile-toggle');
  
  navLinks.classList.toggle('active');
  navAuth.classList.toggle('active');
  mobileToggle.classList.toggle('active');
}

// ── Auth state: show username or login/signup buttons ─────────────────────────
function updateNavAuth() {
  const raw        = localStorage.getItem('user') || sessionStorage.getItem('user');
  const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');

  const btnSignup     = document.getElementById('btnSignup');
  const btnLogin      = document.getElementById('btnLogin');
  const userGreeting  = document.getElementById('userGreeting');
  const userNameEl    = document.getElementById('userName');
  const userAvatarEl  = document.getElementById('userAvatar');

  if (isLoggedIn && raw) {
    try {
      const user = JSON.parse(raw);
      const displayName = user.username || user.fullName || user.email || 'User';
      const initial     = displayName.charAt(0).toUpperCase();

      // Hide login/signup, show greeting
      if (btnSignup)    btnSignup.style.display    = 'none';
      if (btnLogin)     btnLogin.style.display     = 'none';
      if (userGreeting) userGreeting.style.display = 'flex';
      if (userNameEl)   userNameEl.textContent     = `Hi, ${displayName}`;
      if (userAvatarEl) userAvatarEl.textContent   = initial;

    } catch (e) {
      console.error('Could not parse user from storage', e);
    }
  } else {
    // Show login/signup, hide greeting
    if (btnSignup)    btnSignup.style.display    = '';
    if (btnLogin)     btnLogin.style.display     = '';
    if (userGreeting) userGreeting.style.display = 'none';
  }
}

// ── Logout ────────────────────────────────────────────────────────────────────
function handleLogout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('user');
  sessionStorage.removeItem('isLoggedIn');
  sessionStorage.removeItem('user');
  updateNavAuth();
  // Optional: redirect to login
  // window.location.href = 'login.html';
}

// Run on page load
updateNavAuth();

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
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

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(0, 0, 0, 0.9)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.3)';
  }
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-item')) {
    document.querySelectorAll('.dropdown').forEach(dropdown => {
      dropdown.style.opacity = '0';
      dropdown.style.visibility = 'hidden';
    });
  }
});

// Image Error Handling
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    console.log('Failed to load:', this.src);
    this.style.display = 'none';
  });
});

// Logo Load Check
window.addEventListener('load', () => {
  const logo = document.querySelector('.logo img');
  if (logo) {
    console.log('Logo loaded successfully:', logo.src);
    logo.style.opacity = '1';
    logo.style.visibility = 'visible';
  }
});