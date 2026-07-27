let cardsData = [];

fetch("/api/cards")
    .then(r => r.json())
    .then(data => { cardsData = data; });

/* ─── Particles ─── */
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const colors = ['rgba(94,106,210,0.4)', 'rgba(200,80,160,0.3)', 'rgba(120,130,230,0.3)'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = (Math.random() * 20 + 15) + 's';
        p.style.animationDelay = (Math.random() * 20) + 's';
        container.appendChild(p);
    }
}

/* ─── Nav scroll ─── */
function handleNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    if (window.scrollY > 40) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}

/* ─── Card mouse glow ─── */
function handleCardMouse(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
}

/* ─── Ripple on card click ─── */
function addRipple(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    card.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
}

/* ─── Intersection Observer ─── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
});

/* ─── Counter animation ─── */
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const text = el.textContent.trim();
        const match = text.match(/^(\d+)/);
        if (!match) return;
        const target = parseInt(match[1]);
        const suffix = text.replace(match[1], '');
        let current = 0;
        const duration = 1200;
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            current = Math.round(target * eased);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    });
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    handleNav();
    window.addEventListener('scroll', handleNav, { passive: true });

    document.querySelectorAll('.card').forEach((card, i) => {
        card.dataset.delay = i * 70;
        observer.observe(card);
        card.addEventListener('mousemove', handleCardMouse);
        card.addEventListener('click', addRipple);
    });

    document.querySelectorAll('.stat').forEach((el, i) => {
        el.dataset.delay = i * 120;
        observer.observe(el);
    });

    const statsSection = document.getElementById('about');
    if (statsSection) {
        const counterObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    counterObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        counterObs.observe(statsSection);
    }

    const sectionHeader = document.getElementById('sectionHeader');
    if (sectionHeader) {
        const headerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    headerObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        headerObs.observe(sectionHeader);
    }

    document.querySelectorAll('.cta').forEach(el => observer.observe(el));
});

/* ─── Modal ─── */
function openCard(id) {
    const card = cardsData.find(c => c.id === id);
    if (!card) return;

    document.getElementById("modalIcon").style.background = card.gradient;
    document.getElementById("modalIcon").textContent = card.icon;
    document.getElementById("modalTitle").textContent = card.title;
    document.getElementById("modalSubtitle").textContent = card.subtitle;
    document.getElementById("modalDifficulty").textContent = card.difficulty;
    document.getElementById("modalTime").textContent = card.read_time;
    document.getElementById("modalContent").textContent = card.content;

    const overlay = document.getElementById("modalOverlay");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal(e) {
    if (e && e.target !== e.currentTarget) return;
    document.getElementById("modalOverlay").classList.remove("active");
    document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});

/* ─── Smooth scroll ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
