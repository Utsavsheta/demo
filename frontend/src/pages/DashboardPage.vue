<template>
  <ion-page>
    <ion-content>
      <div class="p-4 max-w-4xl mx-auto">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold">History</h2>
          <router-link to="/" class="text-indigo-500">New Try-On</router-link>
        </div>
        <div v-if="!store.history.length" class="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-soft animate-pulse">
          No history yet. Create your first look.
        </div>
        <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-3">
          <HistoryCard v-for="entry in store.history" :key="entry.id" :item="entry" @delete="store.deleteHistory" />
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { IonContent, IonPage } from '@ionic/vue';
import HistoryCard from '../components/HistoryCard.vue';
import { useTryOnStore } from '../store/tryOnStore';

const store = useTryOnStore();
onMounted(() => store.fetchHistory());
</script>
