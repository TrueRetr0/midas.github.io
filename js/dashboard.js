const NotificationQueue = {
    queue: [],
    isShowing: false,

    show(message, type = 'success') {
        this.queue.push({ message, type });
        if (!this.isShowing) {
            this.showNext();
        }
    },

    showNext() {
        if (this.queue.length === 0) {
            this.isShowing = false;
            return;
        }

        this.isShowing = true;
        const { message, type } = this.queue.shift();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 2rem;
            background: var(--black-secondary);
            border: 1px solid var(--gold-primary);
            padding: 1rem 1.5rem;
            color: var(--white-primary);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
            z-index: 10001;
            animation: slideInRight 0.3s ease;
            max-width: 350px;
            backdrop-filter: blur(10px);
        `;

        const icon = type === 'success' ? 'check-circle' :
                     type === 'error' ? 'exclamation-circle' : 'info-circle';
        const iconColor = type === 'success' ? '#22c55e' :
                          type === 'error' ? '#ff6b6b' : 'var(--gold-primary)';

        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <i class="fas fa-${icon}" style="color: ${iconColor}; font-size: 1.2rem;"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
                this.showNext();
            }, 300);
        }, 2500);
    }
};

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initUserMenu();
    initSearch();
    initTabs();
    initGameSelection();
    animateStats();
});

function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function initUserMenu() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userMenu = userMenuBtn?.closest('.user-menu');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userMenuBtn && userMenu) {
        userMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userMenu.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!userMenu.contains(e.target)) {
                userMenu.classList.remove('active');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('isLoggedIn');
            sessionStorage.removeItem('username');
            window.location.href = 'login.html';
        });
    }
}

function initSearch() {
    const searchInput = document.getElementById('searchGames');
    const gameItems = document.querySelectorAll('.game-item');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();

            gameItems.forEach(item => {
                const gameName = item.querySelector('h3').textContent.toLowerCase();
                const gameDesc = item.querySelector('.game-description').textContent.toLowerCase();

                if (gameName.includes(searchTerm) || gameDesc.includes(searchTerm)) {
                    item.style.display = '';
                    item.style.animation = 'fadeIn 0.3s ease';
                } else {
                    item.style.display = 'none';
                }
            });

            const visibleItems = Array.from(gameItems).filter(item => item.style.display !== 'none');
            if (visibleItems.length === 0 && searchTerm) {
                showNoResults();
            } else {
                removeNoResults();
            }
        });
    }
}

function showNoResults() {
    removeNoResults();
    const gamesList = document.querySelector('.games-list');
    const noResults = document.createElement('div');
    noResults.className = 'no-results';
    noResults.innerHTML = `
        <i class="fas fa-search"></i>
        <h3>No games found</h3>
        <p>Try adjusting your search terms</p>
    `;
    noResults.style.cssText = `
        text-align: center;
        padding: 3rem;
        color: var(--white-secondary);
    `;
    gamesList.appendChild(noResults);
}

function removeNoResults() {
    const noResults = document.querySelector('.no-results');
    if (noResults) {
        noResults.remove();
    }
}

function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const gameItems = document.querySelectorAll('.game-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.textContent.toLowerCase().trim();

            gameItems.forEach(item => {
                if (filter === 'all games') {
                    item.style.display = '';
                } else {
                    const status = item.querySelector('.game-status');
                    if (status) {
                        const statusText = status.textContent.toLowerCase().trim();
                        if (statusText.includes(filter)) {
                            item.style.display = '';
                        } else {
                            item.style.display = 'none';
                        }
                    }
                }
            });
        });
    });
}

function initGameSelection() {
    const gameItems = document.querySelectorAll('.game-item');

    gameItems.forEach(item => {
        const actionBtns = item.querySelectorAll('.action-btn');

        actionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        item.addEventListener('click', (e) => {
            if (e.target.closest('.action-btn')) return;

            const gameName = item.querySelector('h3').textContent;
            showServerSelectionModal(gameName);
        });
    });

    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const action = item.querySelector('span').textContent;
            navigateToSection(action);
        });
    });
}

function showServerSelectionModal(gameName) {
    const modal = document.createElement('div');
    modal.className = 'server-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        backdrop-filter: blur(10px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: var(--black-secondary);
        border: 1px solid var(--gold-primary);
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
    `;

    const servers = [
        { id: 'd8f20293-e9ed-4d50-978d-893877d8f81f', players: 6, status: 'Online' },
        { id: 'a3b12456-f7cd-4e90-a12b-567890abcdef', players: 12, status: 'Online' },
        { id: 'e5c67890-a1b2-4c3d-e4f5-678901234567', players: 3, status: 'Maintenance' },
        { id: 'f9d78901-b2c3-4d5e-f6a7-890123456789', players: 8, status: 'Online' }
    ];

    modalContent.innerHTML = `
        <div style="padding: 2rem; border-bottom: 1px solid rgba(212, 175, 55, 0.2);">
            <h2 style="color: var(--white-primary); font-size: 1.8rem; margin-bottom: 0.5rem;">${gameName}</h2>
            <p style="color: var(--white-secondary); font-size: 0.95rem;">Select a server to manage</p>
            <button class="modal-close" style="position: absolute; top: 1.5rem; right: 1.5rem; background: transparent; border: none; color: var(--white-secondary); font-size: 1.5rem; cursor: pointer; transition: color 0.2s;">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div style="padding: 1.5rem;">
            <button class="server-option all-servers" style="width: 100%; padding: 1.2rem; background: rgba(212, 175, 55, 0.15); border: 2px solid var(--gold-primary); color: var(--gold-primary); font-size: 1rem; font-weight: 700; cursor: pointer; margin-bottom: 1.5rem; transition: all 0.3s; text-transform: uppercase; letter-spacing: 1px;">
                <i class="fas fa-layer-group"></i> Manage All Servers
            </button>
            <div class="servers-list">
                ${servers.map(server => `
                    <button class="server-option" data-server-id="${server.id}" style="width: 100%; padding: 1.2rem; background: var(--grey-dark); border: 1px solid rgba(212, 175, 55, 0.2); color: var(--white-primary); font-size: 0.95rem; cursor: pointer; margin-bottom: 1rem; transition: all 0.3s; text-align: left; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div style="font-weight: 600; margin-bottom: 0.3rem; font-family: 'Fira Code', monospace; font-size: 0.85rem;">${server.id}</div>
                            <div style="color: var(--white-secondary); font-size: 0.85rem;">
                                <i class="fas fa-users"></i> ${server.players} players
                                <span style="margin-left: 1rem; color: ${server.status === 'Online' ? '#22c55e' : '#fbbf24'};">
                                    <i class="fas fa-circle" style="font-size: 0.6rem;"></i> ${server.status}
                                </span>
                            </div>
                        </div>
                        <i class="fas fa-chevron-right" style="color: var(--gold-primary);"></i>
                    </button>
                `).join('')}
            </div>
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    const hoverStyle = document.createElement('style');
    hoverStyle.textContent = `
        .server-option:hover {
            border-color: var(--gold-primary) !important;
            background: rgba(212, 175, 55, 0.1) !important;
            transform: translateX(5px);
        }
        .all-servers:hover {
            background: rgba(212, 175, 55, 0.25) !important;
        }
        .modal-close:hover {
            color: var(--gold-primary) !important;
        }
    `;
    document.head.appendChild(hoverStyle);

    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    });

    modal.querySelector('.all-servers').addEventListener('click', () => {
        sessionStorage.setItem('selectedGame', gameName);
        sessionStorage.setItem('selectedServer', 'all');
        window.location.href = 'manage.html';
    });

    modalContent.querySelectorAll('.server-option[data-server-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const serverId = btn.getAttribute('data-server-id');
            sessionStorage.setItem('selectedGame', gameName);
            sessionStorage.setItem('selectedServer', serverId);
            window.location.href = 'manage.html';
        });
    });

    const fadeOutStyle = document.createElement('style');
    fadeOutStyle.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(fadeOutStyle);
}

function navigateToSection(section) {
    const sectionMap = {
        'My Games': null,
        'Analytics': 'analytics.html',
        'Notifications': 'notifications.html',
        'Collections': 'collections.html',
        'Add New Game': 'add-game.html',
        'Import Data': 'import.html',
        'Settings': 'settings.html'
    };

    if (section === 'My Games') {
        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        document.querySelector('.sidebar-item').classList.add('active');
        return;
    }

    const url = sectionMap[section];
    if (url) {
        NotificationQueue.show(`${section} page coming soon!`, 'info');
    }
}

function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');

    statValues.forEach((stat, index) => {
        setTimeout(() => {
            stat.style.opacity = '0';
            stat.style.transform = 'translateY(20px)';

            setTimeout(() => {
                stat.style.transition = 'all 0.6s ease';
                stat.style.opacity = '1';
                stat.style.transform = 'translateY(0)';
            }, 50);
        }, index * 80);
    });
}

function simulateRealTimeUpdates() {
    setInterval(() => {
        const playerCounts = document.querySelectorAll('.game-meta span:first-child');
        playerCounts.forEach(count => {
            const currentText = count.textContent;
            const match = currentText.match(/[\d,]+/);
            if (match) {
                const currentCount = parseInt(match[0].replace(/,/g, ''));
                const change = Math.floor(Math.random() * 20) - 10;
                const newCount = Math.max(0, currentCount + change);
                count.innerHTML = `<i class="fas fa-users"></i> ${newCount.toLocaleString()} players`;
            }
        });
    }, 10000);
}

simulateRealTimeUpdates();
