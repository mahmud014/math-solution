
import { User, UserRole } from '../types';
import { dbService } from './dbService';

const SESSION_KEY = 'ia_current_session';

export const authService = {
  register(name: string, email: string, role: UserRole = 'STUDENT'): User {
    const users = dbService.getAllUsers();
    if (users.find(u => u.email === email)) throw new Error('Email already registered');
    
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
      joinedAt: Date.now()
    };
    
    dbService.saveUser(newUser);
    return newUser;
  },

  login(email: string): User {
    if (email === 'admin@ia.com') {
      const admin: User = { id: 'admin-id', name: 'Strategic Admin', email, role: 'ADMIN', joinedAt: Date.now() };
      this.setSession(admin);
      return admin;
    }

    const users = dbService.getAllUsers();
    const user = users.find(u => u.email === email);
    if (!user) throw new Error('User not found');
    
    this.setSession(user);
    return user;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser(): User | null {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  setSession(user: User) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
};
