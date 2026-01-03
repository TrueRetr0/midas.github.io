class LiquidGoldAnimation {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.waves = [];
        this.time = 0;

        this.init();
    }

    init() {
        this.resizeCanvas();
        this.createParticles();
        this.createWaves();
        this.setupEventListeners();
        this.animate();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 20000);

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                vx: Math.random() * 0.3 - 0.15,
                vy: Math.random() * 0.3 - 0.15,
                opacity: Math.random() * 0.4 + 0.1
            });
        }
    }

    createWaves() {
        for (let i = 0; i < 2; i++) {
            this.waves.push({
                y: this.canvas.height * (0.3 + i * 0.3),
                length: 0.008 + i * 0.004,
                amplitude: 20 + i * 15,
                frequency: 0.008 + i * 0.004,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    setupEventListeners() {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.resizeCanvas();
                this.particles = [];
                this.createParticles();
            }, 250);
        });
    }

    drawParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
                particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
                particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
            }

            particle.vx *= 0.99;
            particle.vy *= 0.99;

            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.radius * 2
            );
            gradient.addColorStop(0, `rgba(244, 228, 184, ${particle.opacity})`);
            gradient.addColorStop(0.5, `rgba(212, 175, 55, ${particle.opacity * 0.6})`);
            gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius * 2, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawWaves() {
        this.waves.forEach((wave, index) => {
            this.ctx.beginPath();
            this.ctx.moveTo(0, wave.y);

            for (let x = 0; x < this.canvas.width; x += 8) {
                const y = wave.y + Math.sin(x * wave.frequency + this.time + wave.phase) * wave.amplitude;
                this.ctx.lineTo(x, y);
            }

            this.ctx.lineTo(this.canvas.width, this.canvas.height);
            this.ctx.lineTo(0, this.canvas.height);
            this.ctx.closePath();

            const gradient = this.ctx.createLinearGradient(0, wave.y - wave.amplitude, 0, wave.y + wave.amplitude);
            gradient.addColorStop(0, `rgba(212, 175, 55, ${0.04 - index * 0.01})`);
            gradient.addColorStop(1, `rgba(212, 175, 55, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        });
    }

    drawFlowingGold() {
        const flowCount = 3;

        for (let i = 0; i < flowCount; i++) {
            const x = (this.time * 40 + i * 300) % (this.canvas.width + 200);
            const y = this.canvas.height * 0.25 + Math.sin(this.time + i) * 80;

            const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, 80);
            gradient.addColorStop(0, 'rgba(244, 228, 184, 0.12)');
            gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.08)');
            gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 80, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.time += 0.008;

        this.drawWaves();
        this.drawFlowingGold();
        this.drawParticles();

        requestAnimationFrame(() => this.animate());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth > 768 || !('ontouchstart' in window)) {
        new LiquidGoldAnimation('liquidGold');
    } else {
        const canvas = document.getElementById('liquidGold');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const gradient = ctx.createRadialGradient(
                canvas.width / 2, canvas.height / 2, 0,
                canvas.width / 2, canvas.height / 2, canvas.width
            );
            gradient.addColorStop(0, 'rgba(212, 175, 55, 0.08)');
            gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = LiquidGoldAnimation;
}
