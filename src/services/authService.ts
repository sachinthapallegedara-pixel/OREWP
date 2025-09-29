import { User, RegisterData } from '../types';

// Mock users database
const mockUsers: User[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@landmarket.com',
    role: 'admin',
    phone: '+1234567890',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'seller-1',
    name: 'John Seller',
    email: 'john@example.com',
    role: 'seller',
    phone: '+1234567891',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'buyer-1',
    name: 'Jane Buyer',
    email: 'jane@example.com',
    role: 'buyer',
    phone: '+1234567892',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResult> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = mockUsers.find(u => u.email === email);
    if (user && password === 'password123') {
      return {
        success: true,
        user,
        token: `mock-jwt-token-${user.id}`
      };
    }
    
    return {
      success: false,
      error: 'Invalid email or password'
    };
  },

  async register(userData: RegisterData): Promise<AuthResult> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if user already exists
    if (mockUsers.find(u => u.email === userData.email)) {
      return {
        success: false,
        error: 'User already exists'
      };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      phone: userData.phone,
      createdAt: new Date().toISOString()
    };

    mockUsers.push(newUser);

    return {
      success: true,
      user: newUser,
      token: `mock-jwt-token-${newUser.id}`
    };
  },

  getCurrentUser(): User | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    const userId = token.replace('mock-jwt-token-', '');
    return mockUsers.find(u => u.id === userId) || null;
  },

  getAllUsers(): User[] {
    return mockUsers;
  }
};