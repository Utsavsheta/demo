import { defineStore } from 'pinia';

export const useThemeStore = defineStore('theme', {
  state: () => ({ isDark: false }),
  actions: {
    initTheme() {
      const pref = localStorage.getItem('theme');
      this.isDark = pref ? pref === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', this.isDark);
    },
    toggleTheme() {
      this.isDark = !this.isDark;
      document.documentElement.classList.toggle('dark', this.isDark);
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    }
  }
});
