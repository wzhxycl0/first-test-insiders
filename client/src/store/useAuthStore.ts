import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  name: string;
  email: string;
  id: number;
}

interface AuthState {
  isAuthorized: boolean;
  user: User | null;
  setAuthorized: (status: boolean) => void;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthorized: false,
      user: null,
      setAuthorized: (status: boolean) => set({ isAuthorized: status }),
      setUser: (user: User) => set({ user, isAuthorized: true }),
      logout: () => set({ isAuthorized: false, user: null }),
    }),
    { name: 'auth-storage' }
  )
);
