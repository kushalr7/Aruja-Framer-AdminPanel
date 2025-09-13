// src/features/auth/index.ts
import apiUtils from '../../../services/api/apiUtils';

// ✅ Login Types
interface LoginData {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'superadmin' | 'loading_manager';
    // Add more user fields if needed
  };
}

// ✅ Register Types
interface RegisterUserData {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'superadmin' | 'loading_manager';
}

// ✅ User Data (for listing)
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

// ✅ LOGIN
// export const loginUser = async (credentials: LoginData): Promise<LoginResponse | null> => {
//   try {
//     const response = await apiUtils.post<LoginResponse>('/users/login', credentials);
//     return response;
//   } catch (error) {
//     console.error('❌ Error logging in:', error);
//     return null;
//   }
// };

export const loginUser = async (credentials: LoginData): Promise<LoginResponse | null> => {
  // Mock successful login for testing
  return {
    success: true,
    message: "Login successful",
    token: "mock-jwt-token",
    user: {
      id: "1",
      name: "Test Admin",
      email: credentials.email,
      role: "admin" // or "superadmin", "loading_manager", "admin"
    }
  };
};

// ✅ REGISTER USER
export const registerUser = async (data: RegisterUserData): Promise<User | null> => {
  try {
    const response = await apiUtils.post<User>('/users/register', data);
    return response;
  } catch (error) {
    console.error('❌ Error registering user:', error);
    return null;
  }
};

// ✅ GET ALL USERS
export const getAllUsers = async (): Promise<User[] | null> => {
  try {
    const response = await apiUtils.get<{ success: boolean; data: User[] }>('/users');
    return response.data ?? [];
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return null;
  }
};
