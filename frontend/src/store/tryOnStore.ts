import { defineStore } from 'pinia';
import api from '../services/api';
import type { HistoryItem } from '../types';

export const useTryOnStore = defineStore('tryon', {
  state: () => ({
    personImage: '',
    clothingImage: '',
    history: [] as HistoryItem[],
    loading: false,
    progress: 0
  }),
  actions: {
    async upload(type: 'person' | 'clothing', file: File) {
      const form = new FormData();
      form.append('image', file);
      const { data } = await api.post(`/upload/${type}`, form);
      if (type === 'person') this.personImage = data.path;
      if (type === 'clothing') this.clothingImage = data.path;
    },
    async runTryOn() {
      this.loading = true;
      this.progress = 15;
      const timer = window.setInterval(() => {
        this.progress = Math.min(this.progress + 10, 90);
      }, 300);
      try {
        const { data } = await api.post('/try-on', { personImage: this.personImage, clothingImage: this.clothingImage });
        this.progress = 100;
        return data.id;
      } finally {
        window.clearInterval(timer);
        setTimeout(() => {
          this.loading = false;
          this.progress = 0;
        }, 500);
      }
    },
    async fetchHistory() {
      const { data } = await api.get('/history');
      this.history = data;
    },
    async deleteHistory(id: string) {
      await api.delete(`/history/${id}`);
      this.history = this.history.filter((item) => item.id !== id);
    }
  }
});
