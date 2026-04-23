/* =============================================
   KONFIGURASI
   ============================================= */
var SECRET_CODE = '180326';
var WELCOME_TEXT = 'Selamat datang, Tuan Putri \uD83D\uDC96';
var TYPING_SPEED_MIN = 65;
var TYPING_SPEED_MAX = 115;
var HEART_SPAWN_INTERVAL = 650;
var STAR_COUNT = 65;

/* =============================================
   ELEMEN DOM
   ============================================= */
var loginScreen = document.getElementById('login-screen');
var welcomeScreen = document.getElementById('welcome-screen');
var mainScreen = document.getElementById('main-screen');
var secretInput = document.getElementById('secret-code');
var loginBtn = document.getElementById('login-btn');
var errorMsg = document.getElementById('error-msg');
var welcomeText = document.getElementById('welcome-text');
var heartsContainer = document.getElementById('hearts-container');
var welcomeHeartsContainer = document.getElementById('welcome-hearts');
var starsContainer = document.getElementById('stars-container');

/* =============================================
   INISIALISASI
   ============================================= */
function init() {
    generateStars();
    setupListeners();
    setTimeout(function () {
        secretInput.focus();
    }, 500);
}

function setupListeners() {
    loginBtn.addEventListener('click', handleLogin);
    secretInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') handleLogin();
    });
    secretInput.addEventListener('input', function () {
        errorMsg.classList.remove('visible');
    });
}

/* =============================================
   BINTANG BACKGROUND
   ============================================= */
function generateStars() {
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < STAR_COUNT; i++) {
        var star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        var size = Math.random() * 2.5 + 0.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.setProperty('--duration', (Math.random() * 4 + 2) + 's');
        star.style.setProperty('--delay', (Math.random() * 5) + 's');
        fragment.appendChild(star);
    }
    starsContainer.appendChild(fragment);
}

/* =============================================
   LOGIC LOGIN
   ============================================= */
function handleLogin() {
    var code = secretInput.value.trim().toLowerCase();

    if (code === SECRET_CODE) {
        errorMsg.classList.remove('visible');
        secretInput.classList.remove('shake');
        transitionToWelcome();
    } else {
        errorMsg.textContent = 'kode salah sayang\u2026 coba lagi \uD83D\uDC94';
        errorMsg.classList.add('visible');
        secretInput.value = '';
        secretInput.classList.remove('shake');
        void secretInput.offsetWidth;
        secretInput.classList.add('shake');
        secretInput.focus();
    }
}

/* =============================================
   TRANSISI ANTAR SCREEN
   ============================================= */
function transitionToWelcome() {
    loginScreen.classList.add('screen-exit');
    document.body.classList.add('dreamy-active');

    setTimeout(function () {
        loginScreen.classList.remove('active', 'screen-exit');
        loginScreen.style.display = 'none';
        welcomeScreen.classList.add('active');
        startTypingAnimation();
    }, 800);
}

function transitionToMain() {
    welcomeScreen.classList.add('screen-exit');

    setTimeout(function () {
        welcomeScreen.classList.remove('active', 'screen-exit');
        welcomeScreen.style.display = 'none';
        mainScreen.classList.add('active');
        startMainHearts();
    }, 800);
}

/* =============================================
   ANIMASI TYPING EFFECT
   ============================================= */
function startTypingAnimation() {
    var i = 0;
    welcomeText.innerHTML = '<span class="cursor-blink">|</span>';

    function typeChar() {
        if (i < WELCOME_TEXT.length) {
            welcomeText.innerHTML =
                WELCOME_TEXT.substring(0, i + 1) +
                '<span class="cursor-blink">|</span>';
            i++;
            var delay = TYPING_SPEED_MIN + Math.random() * (TYPING_SPEED_MAX - TYPING_SPEED_MIN);
            setTimeout(typeChar, delay);
        } else {
            setTimeout(function () {
                welcomeText.textContent = WELCOME_TEXT;
                burstWelcomeHearts();
            }, 900);
            setTimeout(function () {
                transitionToMain();
            }, 3800);
        }
    }

    setTimeout(typeChar, 600);
}

/* =============================================
   WELCOME HEARTS (BURST SAAT REVEAL)
   ============================================= */
function burstWelcomeHearts() {
    var count = 40;
    for (var i = 0; i < count; i++) {
        (function (idx) {
            setTimeout(function () {
                createWelcomeHeart();
            }, idx * 65);
        })(i);
    }
}

function createWelcomeHeart() {
    var heart = document.createElement('div');
    heart.className = 'welcome-heart';
    heart.textContent = Math.random() > 0.45 ? '\uD83E\uDD0D' : '\u2764\uFE0F';

    var size = Math.random() * 30 + 16;
    heart.style.fontSize = size + 'px';
    heart.style.left = (Math.random() * 80 + 10) + '%';
    heart.style.setProperty('--dur', (Math.random() * 3 + 3.5) + 's');
    heart.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');

    welcomeHeartsContainer.appendChild(heart);
    setTimeout(function () {
        if (heart.parentNode) heart.remove();
    }, 7000);
}

/* =============================================
   FLOATING HEARTS (HALAMAN UTAMA)
   ============================================= */
var heartsInterval = null;

function startMainHearts() {
    for (var i = 0; i < 14; i++) {
        (function (idx) {
            setTimeout(createFloatingHeart, idx * 160);
        })(i);
    }
    heartsInterval = setInterval(createFloatingHeart, HEART_SPAWN_INTERVAL);
}

function createFloatingHeart() {
    var heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.55 ? '\uD83E\uDD0D' : '\u2764\uFE0F';

    var size = Math.random() * 26 + 14;
    heart.style.fontSize = size + 'px';
    heart.style.left = (Math.random() * 94 + 3) + '%';

    var duration = Math.random() * 5 + 8;
    heart.style.setProperty('--dur', duration + 's');
    heart.style.setProperty('--drift', ((Math.random() - 0.5) * 200) + 'px');
    heart.style.setProperty('--heart-opacity', (Math.random() * 0.35 + 0.28).toString());
    heart.style.setProperty('--rot-end', ((Math.random() - 0.5) * 55) + 'deg');

    heart.addEventListener('click', function (e) {
        e.stopPropagation();
        explodeHeart(heart, e.clientX, e.clientY);
    });

    heart.addEventListener('touchend', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var touch = e.changedTouches[0];
        explodeHeart(heart, touch.clientX, touch.clientY);
    });

    heartsContainer.appendChild(heart);

    setTimeout(function () {
        if (heart.parentNode) heart.remove();
    }, duration * 1000 + 300);
}

/* =============================================
   HEART EXPLOSION (PARTIKEL MELEDAK)
   ============================================= */
function explodeHeart(heart, x, y) {
    heart.remove();

    var particleCount = Math.floor(Math.random() * 7) + 11;
    for (var i = 0; i < particleCount; i++) {
        createParticle(x, y, i, particleCount);
    }
    createSparkleRing(x, y);
}

function createParticle(x, y, index, total) {
    var particle = document.createElement('div');
    particle.className = 'heart-particle';

    var emojis = ['\u2764\uFE0F', '\uD83E\uDD0D', '\uD83D\uDC95', '\uD83D\uDC96'];
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    var size = Math.random() * 14 + 6;
    particle.style.fontSize = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.opacity = '1';

    var angle = (Math.PI * 2 * index) / total + (Math.random() - 0.5) * 0.7;
    var speed = Math.random() * 140 + 90;
    var tx = Math.cos(angle) * speed;
    var ty = Math.sin(angle) * speed - 35;

    var duration = 550 + Math.random() * 450;
    particle.style.transition = 'all ' + duration + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';

    document.body.appendChild(particle);

    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            particle.style.transform =
                'translate(' + tx + 'px, ' + ty + 'px) scale(0) rotate(' +
                (Math.random() * 360) + 'deg)';
            particle.style.opacity = '0';
        });
    });

    setTimeout(function () {
        if (particle.parentNode) particle.remove();
    }, duration + 60);
}

function createSparkleRing(x, y) {
    var ring = document.createElement('div');
    ring.className = 'sparkle-ring';
    ring.style.left = (x - 18) + 'px';
    ring.style.top = (y - 18) + 'px';
    document.body.appendChild(ring);

    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            ring.style.transform = 'scale(3)';
            ring.style.opacity = '0';
        });
    });

    setTimeout(function () {
        if (ring.parentNode) ring.remove();
    }, 600);
}

/* =============================================
   MULAI APLIKASI
   ============================================= */
document.addEventListener('DOMContentLoaded', init);