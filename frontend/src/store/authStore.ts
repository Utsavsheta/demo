import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({ token: localStorage.getItem('token') || '', email: localStorage.getItem('email') || '' }),
  actions: {
    async login(email: string, password: string) {
      const { data } = await api.post('/auth/login', { email, password });
      this.setSession(data.token, email);
    },
    async signup(email: string, password: string) {
      const { data } = await api.post('/auth/signup', { email, password });
      this.setSession(data.token, email);
    },
    setSession(token: string, email: string) {
      this.token = token;
      this.email = email;
      localStorage.setItem('token', token);
      localStorage.setItem('email', email);
    },
    logout() {
      this.token = '';
      this.email = '';
      localStorage.clear();
    }
  }
});
