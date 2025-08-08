export interface User {
  id: string;
  email: string;
  name: string;
  zodiacSign: string;
  birthDate: string;
  createdAt: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const AUTH_KEY = 'astro_journal_auth';
const USERS_KEY = 'astro_journal_users';

export const authService = {
  // Get current authenticated user
  getCurrentUser: (): User | null => {
    try {
      const auth = localStorage.getItem(AUTH_KEY);
      if (!auth) return null;

      const { userId } = JSON.parse(auth);
      const users = authService.getAllUsers();
      return users.find(user => user.id === userId) || null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  },

  // Get all registered users
  getAllUsers: (): User[] => {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading users:', error);
      return [];
    }
  },

  // Register new user
  register: (email: string, password: string, name: string, zodiacSign: string, birthDate: string): User => {
    const users = authService.getAllUsers();

    // Check if user already exists
    if (users.find(user => user.email === email)) {
      throw new Error('User with this email already exists');
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      zodiacSign,
      birthDate,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      // Store password separately (in real app, this would be hashed)
      localStorage.setItem(`password_${newUser.id}`, password);

      // Auto-login after registration
      authService.login(email, password);

      return newUser;
    } catch (error) {
      console.error('Error saving user:', error);
      // throw new Error('Failed to register user');
    }
  },

  // Login user
  login: (email: string, password: string): User => {
    const users = authService.getAllUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      throw new Error('User not found');
    }

    // Check password (in real app, this would be properly hashed)
    const storedPassword = localStorage.getItem(`password_${user.id}`);
    if (storedPassword !== password) {
      throw new Error('Invalid password');
    }

    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify({ userId: user.id }));
      return user;
    } catch (error) {
      console.error('Error logging in:', error);
      throw new Error('Failed to login');
    }
  },

  // Logout user
  logout: (): void => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  },

  // Update user profile
  updateProfile: (updates: Partial<Omit<User, 'id' | 'email' | 'createdAt'>>): User => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      throw new Error('No authenticated user');
    }

    const users = authService.getAllUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
      throw new Error('User not found');
    }

    const updatedUser = { ...users[userIndex], ...updates };
    users[userIndex] = updatedUser;

    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return updatedUser;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw new Error('Failed to update profile');
    }
  },

  // Check if authenticated
  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null;
  }
};