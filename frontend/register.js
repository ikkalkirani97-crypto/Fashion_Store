// ============================================
// FEMERA FASHION - REGISTER (Firebase Auth)
// ============================================

import { initializeApp }                          from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, setDoc, doc }              from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ── Firebase init ─────────────────────────────────────────────────────────────
const firebaseConfig = {
    apiKey:            "AIzaSyCjyA8XMWgAv4wHuspj5tqvwEk1r84m5D0",
    authDomain:        "fashionstore-95ecc.firebaseapp.com",
    projectId:         "fashionstore-95ecc",
    storageBucket:     "fashionstore-95ecc.firebasestorage.app",
    messagingSenderId: "373396332314",
    appId:             "1:373396332314:web:7683ba376e7f8fc2b9d6a3"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// ── Password toggle ───────────────────────────────────────────────────────────
window.togglePassword = function () {
    const input = document.getElementById('password');
    const icon  = document.querySelector('.toggle-password');
    if (!input) return;
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    if (icon) icon.textContent = hidden ? '🙈' : '👁️';
};

// ── Toast notification ────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
    // Remove any existing toast
    document.querySelectorAll('.reg-toast').forEach(t => t.remove());

    const bg = { success: '#10b981', error: '#ef4444', info: '#3b82f6' };
    const ic = { success: '✅', error: '❌', info: 'ℹ️' };

    const toast = document.createElement('div');
    toast.className = 'reg-toast';
    toast.textContent = `${ic[type] || 'ℹ️'} ${message}`;
    toast.style.cssText = `
        position:fixed; top:24px; left:50%; transform:translateX(-50%);
        background:${bg[type] || bg.info}; color:#fff;
        padding:14px 28px; border-radius:10px; font-size:15px;
        font-family:Poppins,sans-serif; font-weight:600;
        box-shadow:0 6px 24px rgba(0,0,0,0.3); z-index:999999;
        text-align:center; max-width:90vw;
        animation:toastIn 0.3s ease;
    `;
    document.body.appendChild(toast);

    // Also log so it's visible in DevTools
    console.log(`[${type.toUpperCase()}]`, message);

    if (type !== 'success') {
        setTimeout(() => toast.remove(), 5000);
    }
}

// ── Firebase error codes → plain English ─────────────────────────────────────
function friendlyError(code) {
    const map = {
        'auth/email-already-in-use':   '⚠️ This email is already registered. Try logging in.',
        'auth/invalid-email':          '⚠️ Invalid email address.',
        'auth/weak-password':          '⚠️ Password must be at least 6 characters.',
        'auth/network-request-failed': '⚠️ No internet connection.',
        'auth/operation-not-allowed':  '⚠️ Email sign-up is disabled in Firebase Console.',
        'auth/too-many-requests':      '⚠️ Too many attempts. Wait a moment and try again.',
    };
    return map[code] || `⚠️ Error: ${code}`;
}

// ── Register handler ──────────────────────────────────────────────────────────
async function handleRegister(e) {
    e.preventDefault();
    e.stopPropagation();

    const fullName        = document.getElementById('fullName')?.value.trim()        || '';
    const username        = document.getElementById('username')?.value.trim()        || '';
    const email           = document.getElementById('email')?.value.trim()           || '';
    const password        = document.getElementById('password')?.value.trim()        || '';
    const confirmPassword = document.getElementById('confirmPassword')?.value.trim() || '';

    // Validation
    if (!fullName || !username || !email || !password || !confirmPassword) {
        showToast('Please fill in all fields!', 'error'); return;
    }
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error'); return;
    }
    if (password.length < 6) {
        showToast('Password must be at least 6 characters!', 'error'); return;
    }

    const btn          = document.querySelector('.login-btn');
    const originalHTML = btn?.innerHTML || '';
    if (btn) { btn.innerHTML = '⏳ Creating account...'; btn.disabled = true; }

    try {
        // ── Step 1: Firebase Auth ─────────────────────────────────────────────
        console.log('🔵 Calling createUserWithEmailAndPassword...');
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const user = credential.user;
        console.log('✅ Auth user created:', user.uid);

        // ── Step 2: Firestore save ────────────────────────────────────────────
        console.log('🔵 Saving to Firestore...');
        await setDoc(doc(db, 'users', user.uid), {
            uid:       user.uid,
            fullName,
            username,
            email,
            createdAt: new Date().toISOString()
        });
        console.log('✅ Firestore saved');

        // ── Step 3: Session ───────────────────────────────────────────────────
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify({ uid: user.uid, username, email, fullName }));

        // ── Step 4: Show success + redirect ──────────────────────────────────
        showToast('🎉 Account created! Redirecting...', 'success');
        console.log('✅ Redirecting to index.html in 1s...');

        setTimeout(() => {
            window.location.replace('index.html');
        }, 1000);

    } catch (err) {
        console.error('❌ Register failed:', err.code, err.message);

        // Show toast AND alert so error is impossible to miss
        const msg = friendlyError(err.code);
        showToast(msg, 'error');
        alert(msg);  // fallback — always visible

        if (btn) { btn.innerHTML = originalHTML; btn.disabled = false; }
    }
}

// ── Wire up form ──────────────────────────────────────────────────────────────
// type="module" scripts run after DOM is parsed — no DOMContentLoaded needed
const form = document.getElementById('registerForm');
if (form) {
    form.addEventListener('submit', handleRegister);
    console.log('✅ registerForm listener attached');
} else {
    console.error('❌ #registerForm not found — check your HTML id');
}

// ── Keyframe ──────────────────────────────────────────────────────────────────
const s = document.createElement('style');
s.textContent = `
    @keyframes toastIn {
        from { opacity:0; transform:translateX(-50%) translateY(-12px); }
        to   { opacity:1; transform:translateX(-50%) translateY(0); }
    }
`;
document.head.appendChild(s);
