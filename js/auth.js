// Authentication management using localStorage
const AuthManager = {
    // Check if user is logged in
    isLoggedIn: function() {
        const user = localStorage.getItem('petsworld_user');
        return user !== null;
    },
    
    // Get current user
    getUser: function() {
        const user = localStorage.getItem('petsworld_user');
        return user ? JSON.parse(user) : null;
    },
    
    // Login user
    login: function(email, password) {
        // Get users from localStorage
        const users = this.getUsers();
        
        // Find user with matching email and password
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store current user in session (localStorage for persistence)
            const sessionUser = {
                id: user.id,
                email: user.email,
                name: user.name
            };
            localStorage.setItem('petsworld_user', JSON.stringify(sessionUser));
            return { success: true, user: sessionUser };
        }
        
        return { success: false, message: "Invalid email or password" };
    },
    
    // Register new user
    register: function(name, email, password, contact, city) {
        // Get existing users
        const users = this.getUsers();
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            return { success: false, message: "Email already exists" };
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            contact: contact,
            city: city
        };
        
        // Add to users array
        users.push(newUser);
        
        // Save to localStorage
        localStorage.setItem('petsworld_users', JSON.stringify(users));
        
        // Create session
        const sessionUser = {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name
        };
        localStorage.setItem('petsworld_user', JSON.stringify(sessionUser));
        
        return { success: true, user: sessionUser };
    },
    
    // Logout user
    logout: function() {
        localStorage.removeItem('petsworld_user');
        // Clear cart on logout
        localStorage.removeItem('petsworld_cart');
    },
    
    // Get all registered users
    getUsers: function() {
        const users = localStorage.getItem('petsworld_users');
        return users ? JSON.parse(users) : [];
    },
    
    // Change password
    changePassword: function(oldPassword, newPassword) {
        const currentUser = this.getUser();
        if (!currentUser) {
            return { success: false, message: "User not logged in" };
        }
        
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        
        if (userIndex === -1) {
            return { success: false, message: "User not found" };
        }
        
        // Check old password
        if (users[userIndex].password !== oldPassword) {
            return { success: false, message: "Wrong old password" };
        }
        
        // Update password
        users[userIndex].password = newPassword;
        localStorage.setItem('petsworld_users', JSON.stringify(users));
        
        return { success: true, message: "Password updated successfully" };
    },
    
    // Initialize with demo users if no users exist
    initDemoUsers: function() {
        if (!localStorage.getItem('petsworld_users')) {
            const demoUsers = [
                {
                    id: 1,
                    name: "Demo User",
                    email: "demo@example.com",
                    password: "demo123",
                    contact: "9000000000",
                    city: "Mumbai"
                }
            ];
            localStorage.setItem('petsworld_users', JSON.stringify(demoUsers));
        }
    }
};

// Initialize demo users on load
AuthManager.initDemoUsers();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthManager;
}
