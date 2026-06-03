function initDatabase() {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.length === 0) {
        const adminUser = {
            id: 'admin-' + Date.now(),
            fullname: 'Администратор',
            email: 'admin@game.kz',
            password: 'admin123',
            role: 'admin',
            savedGames: [],
            registered: new Date().toLocaleDateString('kk-KZ')
        };
        users.push(adminUser);
        localStorage.setItem('users', JSON.stringify(users));
        console.log('Әдепкі админ қосылды: admin@game.kz / admin123');
    }
    
    if (!localStorage.getItem('contactMessages')) {
        localStorage.setItem('contactMessages', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('news')) {
        const defaultNews = [
            { id: 1, title: 'GTA VI шыққалы жатыр', content: 'Rockstar жаңа GTA ойынын 2026 жылы шығаруды жоспарлап отыр.', date: '15.03.2026' },
            { id: 2, title: 'CS2 жаңартуы', content: 'Counter-Strike 2 жаңа графика және жаңа карталар қосты.', date: '10.03.2026' },
            { id: 3, title: 'Fortnite маусымы жаңартылды', content: 'Epic Games Fortnite ойынының жаңа маусымында жаңа кейіпкерлер мен ареналар пайда болды.', date: '05.03.2026' },
            { id: 4, title: 'Minecraft жаңалығы', content: 'Жаңа биомдар мен мобтар ойынға қосылды.', date: '01.03.2026' },
            { id: 5, title: 'Cyberpunk 2077 жаңартуы', content: 'CD Projekt RED жаңа патч шығарды: графика жақсарды, багтар түзетілді.', date: '28.02.2026' }
        ];
        localStorage.setItem('news', JSON.stringify(defaultNews));
    }
}

initDatabase();

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
}

function saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function removeCurrentUser() {
    localStorage.removeItem('currentUser');
}

function registerUser() {
    console.log('registerUser функциясы шақырылды');
    
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const password2 = document.getElementById('password2');

    if (!fullname || !email || !password || !password2) {
        alert('Форма элементтері табылмады!');
        return;
    }

    const fullnameValue = fullname.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();

    if (!fullnameValue || !emailValue || !passwordValue || !password2Value) {
        alert('Барлық өрістерді толтырыңыз!');
        return;
    }

    if (!emailValue.includes('@') || !emailValue.includes('.')) {
        alert('Дұрыс email енгізіңіз!');
        return;
    }

    if (passwordValue.length < 4) {
        alert('Пароль кемінде 4 таңбадан тұруы керек!');
        return;
    }

    if (passwordValue !== password2Value) {
        alert('Парольдер сәйкес емес!');
        return;
    }

    const users = getUsers();
    const existingUser = users.find(u => u.email === emailValue);
    
    if (existingUser) {
        alert('Бұл email бұрын тіркелген!');
        return;
    }

    let role = 'user';0
    if (emailValue === 'admin@game.kz') {
        role = 'admin';
    }

    const newUser = {
        id: 'user-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        fullname: fullnameValue,
        email: emailValue,
        password: passwordValue,
        role: role,
        savedGames: [],
        registered: new Date().toLocaleDateString('kk-KZ')
    };

    users.push(newUser);
    saveUsers(users);
    
    console.log('Жаңа пайдаланушы қосылды:', newUser);
    alert('Тіркелу сәтті! Енді кіруіңізге болады.');
    window.location.href = 'login.html';
}

function loginUser() {
    console.log('loginUser функциясы шақырылды');
    
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');

    if (!email || !password) {
        alert('Форма элементтері табылмады!');
        return;
    }

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (!emailValue || !passwordValue) {
        alert('Email және парольді енгізіңіз!');
        return;
    }

    const users = getUsers();
    console.log('Барлық пайдаланушылар:', users);
    
    const user = users.find(u => u.email === emailValue && u.password === passwordValue);
    console.log('Табылған пайдаланушы:', user);

    if (!user) {
        alert('Email немесе пароль қате!');
        return;
    }

    saveCurrentUser(user);
    alert(`Қош келдіңіз, ${user.fullname}!`);
    
    if (user.role === 'admin') {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'profile.html';
    }
}

function logoutUser() {
    removeCurrentUser();
    alert('Сіз жүйеден шықтыңыз.');
    window.location.href = 'index.html';
}

function loadProfilePage() {
    console.log('Профиль беті жүктелуде...');
    
    const user = getCurrentUser();
    console.log('Ағымдағы пайдаланушы:', user);
    
    const notLoggedIn = document.getElementById('notLoggedIn');
    const loggedIn = document.getElementById('loggedIn');
    const adminQuickLink = document.getElementById('adminQuickLink');

    if (!user) {
        if (notLoggedIn) notLoggedIn.style.display = 'block';
        if (loggedIn) loggedIn.style.display = 'none';
        return;
    }

    if (notLoggedIn) notLoggedIn.style.display = 'none';
    if (loggedIn) loggedIn.style.display = 'block';

    const profileId = document.getElementById('profileId');
    const profileFullname = document.getElementById('profileFullname');
    const profileEmail = document.getElementById('profileEmail');
    const profileRole = document.getElementById('profileRole');
    const profileDate = document.getElementById('profileDate');
    
    if (profileId) profileId.textContent = user.id;
    if (profileFullname) profileFullname.textContent = user.fullname;
    if (profileEmail) profileEmail.textContent = user.email;
    if (profileRole) profileRole.textContent = user.role === 'admin' ? 'Администратор' : 'Пайдаланушы';
    if (profileDate) profileDate.textContent = user.registered || '-';
    
    if (adminQuickLink && user.role === 'admin') {
        adminQuickLink.style.display = 'block';
    }

    displaySavedGames(user.savedGames || []);
}

function displaySavedGames(games) {
    const container = document.getElementById('savedGamesList');
    if (!container) return;
    
    if (!games || games.length === 0) {
        container.innerHTML = '<p style="color: #94a3b8;">Әзірге сақталған ойындар жоқ.</p>';
        return;
    }
    
    let html = '<ul style="list-style: none; padding: 0;">';
    games.forEach(game => {
        html += `
            <li style="background: #26334d; margin: 10px 0; padding: 12px 20px; border-radius: 40px; display: flex; justify-content: space-between; align-items: center;">
                <span>🎮 ${game}</span>
                <button onclick="removeSavedGame('${game}')" style="padding: 5px 12px; background: #ef4444; font-size: 0.8rem; border-radius: 20px;">Өшіру</button>
            </li>
        `;
    });
    html += '</ul>';
    container.innerHTML = html;
}

function removeSavedGame(gameName) {
    const user = getCurrentUser();
    if (!user) return;
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        users[userIndex].savedGames = users[userIndex].savedGames.filter(g => g !== gameName);
        saveUsers(users);
        saveCurrentUser(users[userIndex]);
        displaySavedGames(users[userIndex].savedGames);
    }
}

function clearSavedGames() {
    if (!confirm('Барлық сақталған ойындарды жоюға сенімдісіз бе?')) return;
    
    const user = getCurrentUser();
    if (!user) return;
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        users[userIndex].savedGames = [];
        saveUsers(users);
        saveCurrentUser(users[userIndex]);
        displaySavedGames([]);
        alert('Сақталған ойындар тазартылды.');
    }
}

function saveGame(gameName) {
    console.log('saveGame шақырылды:', gameName);
    
    const user = getCurrentUser();
    
    if (!user) {
        alert('Ойынды сақтау үшін жүйеге кіріңіз!');
        window.location.href = 'login.html';
        return;
    }
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
        if (!users[userIndex].savedGames) {
            users[userIndex].savedGames = [];
        }
        
        if (!users[userIndex].savedGames.includes(gameName)) {
            users[userIndex].savedGames.push(gameName);
            saveUsers(users);
            saveCurrentUser(users[userIndex]);
            alert('✅ "' + gameName + '" сақталды!');
        } else {
            alert('⚠️ "' + gameName + '" бұрын сақталған.');
        }
    }
}

function loadAdminPage() {
    console.log('Админ беті жүктелуде...');
    
    const user = getCurrentUser();
    console.log('Ағымдағы пайдаланушы:', user);
    
    const accessDenied = document.getElementById('accessDenied');
    const adminPanel = document.getElementById('adminPanel');

    if (!user) {
        if (accessDenied) accessDenied.style.display = 'block';
        if (adminPanel) adminPanel.style.display = 'none';
        return;
    }

    if (user.role !== 'admin') {
        if (accessDenied) accessDenied.style.display = 'block';
        if (adminPanel) adminPanel.style.display = 'none';
        alert('Сізде админ құқығы жоқ!');
        return;
    }

    if (accessDenied) accessDenied.style.display = 'none';
    if (adminPanel) adminPanel.style.display = 'block';

    const adminName = document.getElementById('adminName');
    const adminEmail = document.getElementById('adminEmail');
    
    if (adminName) adminName.textContent = user.fullname;
    if (adminEmail) adminEmail.textContent = user.email;

    loadUsersTable();
    loadContactMessages();
}

function loadUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    const users = getUsers();
    console.log('Кестеге жүктелетін пайдаланушылар:', users);
    
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td>
            <td><strong>${user.fullname}</strong></td>
            <td>${user.email}</td>
            <td>${user.registered || '-'}</td>
            <td>
                <select onchange="updateUserRole('${user.id}', this.value)" class="role-select" style="padding: 5px; border-radius: 5px;">
                    <option value="user" ${user.role === 'user' ? 'selected' : ''}>👤 User</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>🛠️ Admin</option>
                </select>
            </td>
            <td>
                <button onclick="deleteUser('${user.id}')" style="padding: 5px 12px; background: #ef4444; color: white; border: none; border-radius: 5px; cursor: pointer;">🗑️ Өшіру</button>
            </td>
        `;
        tbody.appendChild(tr);
        
        const gamesRow = document.createElement('tr');
        const savedGamesList = user.savedGames && user.savedGames.length > 0 ? user.savedGames.join(', ') : 'Жоқ';
        gamesRow.innerHTML = `
            <td colspan="6" style="background: #1a2538; padding: 10px 15px; color: #a855f7;">
                <strong>🎮 Сақталған ойындар:</strong> ${savedGamesList}
            </td>
        `;
        tbody.appendChild(gamesRow);
    });
}

function updateUserRole(userId, newRole) {
    const currentUser = getCurrentUser();
    
    if (currentUser.id === userId) {
        alert('Өзіңіздің рөліңізді өзгерте алмайсыз!');
        loadUsersTable();
        return;
    }
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
        users[userIndex].role = newRole;
        saveUsers(users);
        loadUsersTable();
        alert('Рөл жаңартылды');
    }
}

function deleteUser(userId) {
    const currentUser = getCurrentUser();
    
    if (currentUser.id === userId) {
        alert('Өзіңізді жоя алмайсыз!');
        return;
    }
    
    if (!confirm('Бұл пайдаланушыны жоюға сенімдісіз бе?')) return;
    
    let users = getUsers();
    users = users.filter(u => u.id !== userId);
    saveUsers(users);
    loadUsersTable();
    alert('Пайдаланушы жойылды.');
}

function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.style.display = 'none');
    
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) selectedTab.style.display = 'block';
    
    const activeButton = Array.from(buttons).find(btn => btn.textContent.includes(
        tabName === 'users' ? 'Пайдаланушылар' : 'Хабарламалар'
    ));
    if (activeButton) activeButton.classList.add('active');
}

function sendContactMessage() {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    
    if (!nameInput || !emailInput || !messageInput) {
        alert('Форма элементтері табылмады!');
        return;
    }
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    if (!name || !email || !message) {
        alert('Барлық өрістерді толтырыңыз!');
        return;
    }
    
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messages.push({
        id: 'msg-' + Date.now(),
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString('kk-KZ')
    });
    
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    alert('Хабарлама жіберілді!');
    
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
}

function loadContactMessages() {
    const container = document.getElementById('contactMessagesList');
    if (!container) return;
    
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    
    if (messages.length === 0) {
        container.innerHTML = '<p style="color: #94a3b8;">Хабарламалар жоқ.</p>';
        return;
    }
    
    const sortedMessages = [...messages].reverse();
    
    let html = '';
    sortedMessages.forEach(msg => {
        html += `
            <div class="news-card" style="margin-bottom: 15px;">
                <h3>${msg.name} (${msg.email})</h3>
                <p>${msg.message}</p>
                <small>${msg.date}</small>
                <button onclick="deleteContactMessage('${msg.id}')" style="margin-top: 10px; padding: 5px 12px; background: #ef4444; color: white; border: none; border-radius: 5px; cursor: pointer;">Өшіру</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function deleteContactMessage(msgId) {
    let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messages = messages.filter(m => m.id !== msgId);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    loadContactMessages();
}

function openImage(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    if (modal && modalImg) {
        modal.style.display = 'flex';
        modalImg.src = src;
    }
}

function closeImage() {
    const modal = document.getElementById('modal');
    if (modal) modal.style.display = 'none';
}

function setupGamesSearch() {
    const searchInput = document.getElementById('gamesSearchInput');
    const searchBtn = document.getElementById('gamesSearchBtn');
    if (!searchInput || !searchBtn) return;

    const gameRoutes = {
        'gta v': 'gta.html',
        'cs go': 'cs.html',
        'minecraft': 'minecraft.html',
        'forza horizon 5': 'for.html',
        'red dead redemption 2': 'red.html',
        'valorant': 'valorant.html',
        'fifa 26': 'fifa.html',
        'call of duty modern warfare ii': 'cod.html',
        'assassin\'s creed valhalla': 'acvalhalla.html',
        'batman arkham knight': 'batman.html',
        'hollow knight': 'hollow.html',
        'zelda tears of the kingdom': 'zelda.html',
        'elden ring': 'elden.html',
        'starfield': 'starfield.html',
        'cyberpunk 2077': 'cyberpunk2077.html',
        'the witcher 3': 'witcher3.html',
        'god of war': 'godofwar.html',
        'need for speed heat': 'nfsheat.html'
    };

    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) {
            document.querySelectorAll('.games .card').forEach(c => c.style.display = 'flex');
            return;
        }
        
        if (gameRoutes[query]) {
            window.location.href = gameRoutes[query];
            return;
        }
        
        const cards = document.querySelectorAll('.games .card');
        cards.forEach(card => {
            const gameAttr = card.getAttribute('data-game') || '';
            const title = card.querySelector('p b')?.textContent.toLowerCase() || '';
            if (gameAttr.includes(query) || title.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });
}

function loadNews() {
    const container = document.querySelector('.news-list');
    if (!container) return;
    
    const news = JSON.parse(localStorage.getItem('news')) || [];
    
    let html = '';
    news.forEach(item => {
        html += `
            <div class="news-card" onclick="openNewsModal('${item.title.replace(/'/g, "\\'")}', '${item.content.replace(/'/g, "\\'")}')">
                <h3>${item.title}</h3>
                <p>${item.content.substring(0, 100)}...</p>
                <small>${item.date}</small>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function openNewsModal(title, content) {
    let modal = document.getElementById('newsModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'newsModal';
        modal.style.cssText = `
            display: flex;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            justify-content: center;
            align-items: center;
        `;
        document.body.appendChild(modal);
    }
    
    modal.innerHTML = `
        <div style="background: #1e293b; padding: 30px; border-radius: 20px; max-width: 500px; width: 90%;">
            <h2 style="color: white; margin-bottom: 20px;">${title}</h2>
            <p style="color: #cbd5e1; margin-bottom: 20px;">${content}</p>
            <button onclick="closeNewsModal()" style="padding: 10px 20px; background: #3b82f6; color: white; border: none; border-radius: 10px; cursor: pointer;">Жабу</button>
        </div>
    `;
    modal.style.display = 'flex';
}

function closeNewsModal() {
    const modal = document.getElementById('newsModal');
    if (modal) modal.style.display = 'none';
}

function setupNewsSearch() {
    const searchInput = document.getElementById('newsSearchInput');
    const searchBtn = document.getElementById('newsSearchBtn');
    if (!searchInput || !searchBtn) return;
    
    searchBtn.addEventListener('click', () => {
        const filter = searchInput.value.toLowerCase();
        document.querySelectorAll('.news-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(filter) ? 'block' : 'none';
        });
    });
    
    searchInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const filter = searchInput.value.toLowerCase();
            document.querySelectorAll('.news-card').forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(filter) ? 'block' : 'none';
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM жүктелді, ағымдағы бет:', window.location.pathname);
    
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', closeImage);
    }
    
    if (window.location.pathname.includes('profile.html')) {
        loadProfilePage();
    }
    
    if (window.location.pathname.includes('admin.html')) {
        loadAdminPage();
    }
    
    if (window.location.pathname.includes('news.html')) {
        loadNews();
        setupNewsSearch();
    }
    
    setupGamesSearch();
});

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
    
    const newsModal = document.getElementById('newsModal');
    if (event.target === newsModal) {
        newsModal.style.display = 'none';
    }
};
