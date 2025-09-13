// store/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  phone: string;
  email: string;
  name?: string;
  role?: string;
}

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  role: string | null;
  rehydrated: boolean;
}

const storedUser = localStorage.getItem("user");
let parsedUser: User | null = null;

try {
  parsedUser = storedUser ? JSON.parse(storedUser) : null;
} catch {
  parsedUser = null;
}

const initialState: AuthState = {
  isLoggedIn: !!parsedUser,
  user: parsedUser,
  role: parsedUser?.role || null,
  rehydrated: !!parsedUser, // Set true only if user exists
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      state.role = action.payload.role || null;
      state.rehydrated = true;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.role = null;
      state.rehydrated = false;
      localStorage.removeItem("user");
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.role = action.payload?.role || null;
      state.isLoggedIn = !!action.payload;
      state.rehydrated = true;
      if (action.payload) {
        localStorage.setItem("user", JSON.stringify(action.payload));
      } else {
        localStorage.removeItem("user");
      }
    },
  },
});

export const { login, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
