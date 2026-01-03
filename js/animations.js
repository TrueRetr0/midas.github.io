class ScrollAnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.setupSimpleScrollAnimations();
        this.setupScrollProgress();
    }

    setupSimpleScrollAnimations() {
        const options = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        document.querySelectorAll('[data-scroll]').forEach(element => {
            observer.observe(element);
        });
    }

    setupScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #D4AF37, #F4E4B8);
            z-index: 10000;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const winScroll = document.documentElement.scrollTop;
                    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                    const scrolled = (winScroll / height) * 100;
                    progressBar.style.width = scrolled + '%';
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
}

class CardAnimator {
    constructor() {
        this.init();
    }

    init() {
        this.animateCards();
    }

    animateCards() {
        const cards = document.querySelectorAll('.metric-card, .pricing-card, .stat-card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            observer.observe(card);
        });
    }
}

class InteractiveElements {
    constructor() {
        this.init();
    }

    init() {
        this.magneticButtons();
        this.subtleTiltCards();
    }

    magneticButtons() {
        const buttons = document.querySelectorAll('.btn-primary:not(.pricing-btn)');

        buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * 0.05;
                const y = (e.clientY - rect.top - rect.height / 2) * 0.05;

                button.style.transform = `translate(${x}px, ${y}px)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }

    subtleTiltCards() {
        const cards = document.querySelectorAll('.pricing-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    }
}

class BackgroundEffects {
    constructor() {
        this.init();
    }

    init() {
        this.createGradientOrbs();
    }

    createGradientOrbs() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        for (let i = 0; i < 3; i++) {
            const orb = document.createElement('div');
            orb.className = 'gradient-orb';
            orb.style.cssText = `
                position: absolute;
                width: ${300 + i * 100}px;
                height: ${300 + i * 100}px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(212, 175, 55, 0.08), transparent);
                filter: blur(60px);
                pointer-events: none;
                animation: float ${8 + i * 2}s ease-in-out infinite;
                animation-delay: ${i * 2}s;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                z-index: 0;
            `;
            hero.appendChild(orb);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimationController();
    new CardAnimator();
    new InteractiveElements();
    new BackgroundEffects();
});

if (window.performance) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    });
}
