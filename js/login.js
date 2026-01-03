document.addEventListener('DOMContentLoaded', function() {
    initLogin();
    initLoginBackground();
});

function initLogin() {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            const icon = togglePassword.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const loginBtn = loginForm.querySelector('.login-btn');

            errorMessage.classList.remove('show');

            if (username === 'midas' && password === 'midas') {
                loginBtn.classList.add('loading');
                loginBtn.querySelector('span').textContent = 'Signing In...';

                await new Promise(resolve => setTimeout(resolve, 1200));

                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('username', username);

                window.location.href = 'dashboard.html';
            } else {
                errorMessage.textContent = 'Invalid username or password. Use midas:midas to login.';
                errorMessage.classList.add('show');

                loginForm.classList.add('shake');
                setTimeout(() => {
                    loginForm.classList.remove('shake');
                }, 500);
            }
        });
    }

    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('username').value = 'midas';
            document.getElementById('password').value = 'midas';

            const inputs = document.querySelectorAll('.form-group input');
            inputs.forEach(input => {
                input.style.borderColor = 'var(--gold-primary)';
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 1000);
            });
        });
    });

    if (sessionStorage.getItem('isLoggedIn') === 'true') {
        const banner = document.createElement('div');
        banner.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: rgba(212, 175, 55, 0.2);
            border: 1px solid var(--gold-primary);
            padding: 1rem 1.5rem;
            color: var(--gold-primary);
            font-size: 0.9rem;
            z-index: 1000;
            backdrop-filter: blur(10px);
            animation: slideInRight 0.5s ease;
        `;
        banner.innerHTML = `
            <i class="fas fa-info-circle"></i>
            You are already logged in. <a href="dashboard.html" style="color: var(--gold-light); text-decoration: underline;">Go to Dashboard</a>
        `;
        document.body.appendChild(banner);
    }
}

function initLoginBackground() {
    const canvas = document.getElementById('loginBg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: Math.random() * 0.5 - 0.25,
            vy: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            const gradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.radius * 2
            );
            gradient.addColorStop(0, `rgba(212, 175, 55, ${particle.opacity})`);
            gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius * 2, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

const inputs = document.querySelectorAll('.form-group input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });

    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});
