import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: Boolean(window.localStorage.getItem('pulse_token')),

      setAuth: (user, token) => {
        window.localStorage.setItem('pulse_token', token);
        set({ user, token, isAuthenticated: true });
      },

      logout: () => {
        window.localStorage.removeItem('pulse_token');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'pulse-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
      onRehydrateStorage: () => (state) => {
        const storedToken = window.localStorage.getItem('pulse_token');
        if (!storedToken || !state?.user) {
          window.localStorage.removeItem('pulse_token');
        } else {
          state.setAuth(state.user, storedToken);
        }
      },
    }
  )
);
