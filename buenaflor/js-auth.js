// User authentication system using LocalStorage
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('readlateUsers') || '[]');
        this.userBooks = JSON.parse(localStorage.getItem('readlateUserBooks') || '{}');
        this.init();
    }

    init() {
        this.checkLoginStatus();
        this.setupEventListeners();
    }

    register(username, password) {
        console.log('Register attempt:', username);
        
        // Validate input
        if (!username || !password) {
            return { success: false, message: 'Please fill in all fields!' };
        }

        // Check if user exists
        const existingUser = this.users.find(user => user.username === username);
        if (existingUser) {
            return { success: false, message: 'User already exists!' };
        }

        try {
            // Add new user
            this.users.push({ 
                username: username, 
                password: password,
                joined: new Date().toISOString()
            });
            localStorage.setItem('readlateUsers', JSON.stringify(this.users));
            
            // Initialize user's book data
            this.userBooks[username] = {
                favorites: [],
                reading: [],
                read: []
            };
            localStorage.setItem('readlateUserBooks', JSON.stringify(this.userBooks));
            
            // Auto login after registration
            return this.login(username, password);
            
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Registration failed!' };
        }
    }

    login(username, password) {
        console.log('Login attempt:', username);
        
        if (!username || !password) {
            return { success: false, message: 'Please fill in all fields!' };
        }

        const user = this.users.find(u => 
            u.username === username && u.password === password
        );
        
        if (user) {
            this.currentUser = username;
            localStorage.setItem('currentUser', username);
            return { success: true, message: 'Login successful!' };
        } else {
            return { success: false, message: 'Invalid username or password!' };
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }

    checkLoginStatus() {
        this.currentUser = localStorage.getItem('currentUser');
        return this.currentUser;
    }

    getUserBooks() {
        const user = this.checkLoginStatus();
        if (!user) return null;
        return this.userBooks[user] || { favorites: [], reading: [], read: [] };
    }

    updateUI() {
        const user = this.checkLoginStatus();
        const loginLink = document.getElementById('login-link');
        const userWelcome = document.getElementById('user-welcome');
        const usernameDisplay = document.getElementById('username-display');
        
        if (user && loginLink && userWelcome && usernameDisplay) {
            loginLink.style.display = 'none';
            userWelcome.style.display = 'inline';
            usernameDisplay.textContent = user;
        }
    }

    setupEventListeners() {
        // Logout functionality
        document.addEventListener('click', (e) => {
            if (e.target.id === 'logout-link') {
                e.preventDefault();
                this.logout();
            }
        });

        // Update UI on page load
        document.addEventListener('DOMContentLoaded', () => {
            this.updateUI();
        });
    }
}

// Initialize auth system
const auth = new AuthSystem();
