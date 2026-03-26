// ============================================
// FEMERA FASHION - LOGIN (Firebase Auth)
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyCjyA8XMWgAv4wHuspj5tqvwEk1r84m5D0",
    authDomain: "fashionstore-95ecc.firebaseapp.com",
    projectId: "fashionstore-95ecc",
    storageBucket: "fashionstore-95ecc.firebasestorage.app",
    messagingSenderId: "373396332314",
    appId: "1:373396332314:web:7683ba376e7f8fc2b9d6a3"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ============================================
// DOM Elements
// ============================================
const passwordInput    = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');

// ============================================
// PASSWORD TOGGLE
// ============================================
window.togglePassword = function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    const icon = document.querySelector('.toggle-password');
    if (icon) icon.textContent = type === 'password' ? '👁️' : '🙈';
};

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed; top: 20px; right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white; padding: 16px 24px; border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        display: flex; align-items: center; gap: 12px;
        font-weight: 500; z-index: 10000;
        animation: slideInRight 0.4s ease;
        min-width: 280px; font-family: Poppins, sans-serif;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.4s';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ============================================
// FIREBASE ERROR → HUMAN MESSAGE
// ============================================
function getFirebaseError(code) {
    const map = {
        'auth/user-not-found':         'No account found with this email!',
        'auth/wrong-password':         'Incorrect password!',
        'auth/invalid-email':          'Invalid email address!',
        'auth/invalid-credential':     'Invalid email or password!',
        'auth/too-many-requests':      'Too many attempts. Try again later.',
        'auth/network-request-failed': 'Network error. Check your connection.',
    };
    return map[code] || `Login failed (${code}). Please try again.`;
}

// ============================================
// LOGIN HANDLER
// ============================================
async function handleLogin(e) {
    e.preventDefault();  // ← prevents page refresh

    // Login uses email — read from whichever field exists (email or username)
    const emailField = document.getElementById('email') || document.getElementById('username');
    const email      = emailField ? emailField.value.trim() : '';
    const password   = passwordInput.value.trim();
    const rememberMe = rememberCheckbox ? rememberCheckbox.checked : false;

    if (!email || !password) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }

    const btn = document.querySelector('.login-btn');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) { btn.innerHTML = '⏳ Logging in...'; btn.disabled = true; }

    try {
        // Sign in with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('✅ Login successful:', user.uid);

        // Store session
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('isLoggedIn', 'true');
        storage.setItem('user', JSON.stringify({ uid: user.uid, email: user.email }));

        showNotification('✅ Login successful! Welcome back!', 'success');
        setTimeout(() => { window.location.replace('index.html'); }, 800);

    } catch (error) {
        console.error('❌ Login Error:', error.code, error.message);
        showNotification(getFirebaseError(error.code), 'error');
        if (btn) { btn.innerHTML = originalText; btn.disabled = false; }
    }
}

// ── Attach listener ──────────────────────────────────────────────────────────
// NOTE: type="module" scripts are deferred — DOM is already ready when this
// runs, so we do NOT wrap in DOMContentLoaded (it would never fire).

// Auto-redirect if already logged in
const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
if (isLoggedIn) {
    window.location.replace('index.html');
}

const loginFormEl = document.getElementById('loginForm');
if (loginFormEl) {
    loginFormEl.addEventListener('submit', handleLogin);
    console.log('✅ Login form listener attached');
} else {
    console.error('❌ #loginForm not found in DOM');
}

// ============================================
// CSS ANIMATIONS
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(110%); opacity: 0; }
        to   { transform: translateX(0);    opacity: 1; }
    }
`;
document.head.appendChild(style);
