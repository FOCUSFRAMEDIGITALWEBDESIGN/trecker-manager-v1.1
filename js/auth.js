/**
 * auth.js - Authentication and Session Management
 */
const AuthModule = {
    SESSION_KEY: 'trecker_session',
    // Hardcoded credentials as requested
    CREDENTIALS: {
        user: 'Maxi',
        pass: 'Wilko345?'
    },

    init() {
        const loginBtn = document.getElementById('btn-login-submit');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.handleLogin());
        }

        // Allow enter key to submit
        const passInput = document.getElementById('login-pass');
        if (passInput) {
            passInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleLogin();
            });
        }

        // Add logout listener if button exists
        const logoutBtn = document.getElementById('btn-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    },

    isAuthenticated() {
        const session = localStorage.getItem(this.SESSION_KEY);
        return session === 'active';
    },

    handleLogin() {
        const user = document.getElementById('login-user').value.trim();
        const pass = document.getElementById('login-pass').value;

        if (user === this.CREDENTIALS.user && pass === this.CREDENTIALS.pass) {
            localStorage.setItem(this.SESSION_KEY, 'active');
            document.getElementById('login-screen').classList.remove('active');
            Toast.show('Willkommen, Maxi! 🚜', 'success');
            // Re-init app state if needed
            if (window.App && window.App.navigate) {
                window.App.navigate('map');
            }
        } else {
            Toast.show('Falsches Passwort oder Benutzername', 'error');
            // Shake effect or feedback
            const card = document.querySelector('.login-card');
            if (card) {
                card.classList.add('shake');
                setTimeout(() => card.classList.remove('shake'), 500);
            }
        }
    },

    logout() {
        localStorage.removeItem(this.SESSION_KEY);
        location.reload(); // Hard reset for security
    }
};

window.AuthModule = AuthModule;
