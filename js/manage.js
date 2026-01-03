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
    loadSelectedGame();
    initSidebar();
    initLogout();
    initRealTimeUpdates();
    initCodeEditor();
    initChatInput();
    initActionButtons();
});

function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}

function loadSelectedGame() {
    const gameName = sessionStorage.getItem('selectedGame');
    const serverId = sessionStorage.getItem('selectedServer');

    if (gameName) {
        const gameNameElement = document.querySelector('.game-name');
        if (gameNameElement) {
            gameNameElement.textContent = gameName;
        }
    }

    if (serverId) {
        const serverIdElement = document.querySelector('.server-id');
        if (serverIdElement && serverId !== 'all') {
            serverIdElement.textContent = serverId;
        } else if (serverIdElement && serverId === 'all') {
            serverIdElement.textContent = 'Managing All Servers';
        }
    }
}

function initSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.manage-sidebar');
    const navItems = document.querySelectorAll('.nav-item');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            if (window.innerWidth <= 1024) {
                sidebar.classList.remove('active');
            }

            const section = item.querySelector('span').textContent;
            if (section !== 'Overview') {
                NotificationQueue.show(`${section} feature coming soon!`, 'info');
            }
        });
    });
}

function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();

            if (confirm('Are you sure you want to logout?')) {
                sessionStorage.clear();
                window.location.href = 'login.html';
            }
        });
    }
}

function initActionButtons() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.textContent.trim();
            NotificationQueue.show(`${action} - Feature coming soon`, 'info');
        });
    });
}

function initRealTimeUpdates() {
    updatePlayerCount();
    setInterval(updatePlayerCount, 5000);

    updateLogs();
    setInterval(updateLogs, 8000);

    updateServerStats();
    setInterval(updateServerStats, 3000);
}

function updatePlayerCount() {
    const playerStat = document.querySelector('.stat-box:first-child .stat-value');
    if (playerStat) {
        const currentCount = parseInt(playerStat.textContent);
        const change = Math.floor(Math.random() * 3) - 1;
        const newCount = Math.max(0, Math.min(50, currentCount + change));

        if (newCount !== currentCount) {
            playerStat.style.color = change > 0 ? '#22c55e' : '#ff6b6b';
            playerStat.textContent = newCount;

            setTimeout(() => {
                playerStat.style.color = '';
            }, 500);
        }
    }
}

function updateLogs() {
    const logMessages = [
        'Player connected to server',
        'Server heartbeat received',
        'Chat message processed',
        'Player completed quest',
        'Item purchased in shop',
        'Player teleported to zone',
        'Server backup completed',
        'Admin command executed'
    ];

    const logEntries = document.querySelector('.log-entries');
    if (logEntries && Math.random() > 0.5) {
        const newLog = document.createElement('div');
        newLog.className = 'log-entry';
        newLog.style.animation = 'fadeIn 0.5s ease';

        const randomMessage = logMessages[Math.floor(Math.random() * logMessages.length)];
        const logClass = randomMessage.includes('completed') ? 'success' : '';

        newLog.innerHTML = `
            <span class="log-time">just now</span>
            <span class="log-text ${logClass}">${randomMessage}</span>
        `;

        logEntries.insertBefore(newLog, logEntries.firstChild);

        while (logEntries.children.length > 10) {
            logEntries.removeChild(logEntries.lastChild);
        }
    }
}

function updateServerStats() {
    const memoryStat = document.querySelector('.stat-box:nth-child(4) .stat-value');
    if (memoryStat) {
        const currentMemory = parseInt(memoryStat.textContent);
        const change = Math.random() > 0.5 ? 1 : -1;
        const newMemory = Math.max(3, Math.min(15, currentMemory + change));
        memoryStat.textContent = newMemory + '%';
    }

    const fpsStat = document.querySelector('.stat-box:nth-child(5) .stat-value');
    if (fpsStat) {
        const fps = 58 + Math.floor(Math.random() * 4);
        fpsStat.textContent = fps;
    }

    const dataStat = document.querySelector('.stat-box:nth-child(6) .stat-value');
    if (dataStat) {
        const data = (3 + Math.random() * 5).toFixed(1);
        dataStat.textContent = data + ' KB/s';
    }
}

function initCodeEditor() {
    const codeContent = document.querySelector('.code-content');

    if (codeContent) {
        codeContent.contentEditable = true;

        codeContent.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                document.execCommand('insertText', false, '    ');
            }
        });
    }

    const uploadBtn = document.querySelector('.upload-btn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            NotificationQueue.show('File upload feature coming soon', 'info');
        });
    }
}

function initChatInput() {
    const chatInput = document.querySelector('.chat-input input');
    const chatSendBtn = document.querySelector('.chat-input button');
    const chatMessages = document.querySelector('.chat-messages');

    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            const newMessage = document.createElement('div');
            newMessage.className = 'chat-message';
            newMessage.style.animation = 'fadeIn 0.3s ease';

            newMessage.innerHTML = `
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect fill='%23D4AF37' width='32' height='32'/%3E%3C/svg%3E" class="chat-avatar">
                <div class="chat-content">
                    <div class="chat-header">
                        <span class="chat-username">Midas</span>
                        <span class="chat-time">just now</span>
                    </div>
                    <div class="chat-text">${escapeHtml(message)}</div>
                </div>
            `;

            chatMessages.appendChild(newMessage);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.value = '';
        }
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateSessionTimes() {
    const timeElements = document.querySelectorAll('.sessions-table td:nth-child(5)');
    timeElements.forEach(el => {
        if (!el.textContent.includes('—')) {
            const match = el.textContent.match(/(\d+)([smh])/);
            if (match) {
                let value = parseInt(match[1]);
                const unit = match[2];
                value += 1;
                el.textContent = value + unit;
            }
        }
    });
}

setInterval(updateSessionTimes, 1000);

console.log(
    '%c Midas Admin Panel ',
    'background: linear-gradient(135deg, #D4AF37 0%, #F4E4B8 50%, #D4AF37 100%); color: #000; font-size: 16px; font-weight: bold; padding: 8px 16px;'
);
console.log(
    '%c Server Management Active ',
    'color: #D4AF37; font-size: 12px;'
);
