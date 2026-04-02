<template>
  <ion-page>
    <ion-content>
      <div class="p-4 max-w-3xl mx-auto space-y-4">
        <div class="flex justify-between items-center">
          <h1 class="text-2xl font-bold">Try-On Studio</h1>
          <div class="flex gap-2 items-center">
            <ThemeToggle />
            <router-link to="/dashboard" class="text-sm text-indigo-600">Dashboard</router-link>
          </div>
        </div>

        <UploadCard title="Upload Your Photo" :preview="tryOn.personImage" @picked="pickPerson" />
        <UploadCard title="Upload Clothing Image" :preview="tryOn.clothingImage" @picked="pickClothing" />

        <div class="rounded-2xl bg-white dark:bg-slate-900 shadow-soft p-4">
          <button
            class="w-full rounded-2xl py-3 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white font-semibold disabled:opacity-50"
            :disabled="!ready || tryOn.loading"
            @click="run"
          >
            {{ tryOn.loading ? 'Generating...' : 'Try On Outfit' }}
          </button>
          <div v-if="tryOn.loading" class="mt-3">
            <div class="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div class="h-full bg-indigo-500 transition-all" :style="{ width: `${tryOn.progress}%` }"></div>
            </div>
            <p class="text-xs mt-1 animate-pulse">AI is styling your look...</p>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { IonContent, IonPage } from '@ionic/vue';
import UploadCard from '../components/UploadCard.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import { useTryOnStore } from '../store/tryOnStore';

const router = useRouter();
const tryOn = useTryOnStore();

const ready = computed(() => Boolean(tryOn.personImage && tryOn.clothingImage));

const pickPerson = (file: File) => tryOn.upload('person', file);
const pickClothing = (file: File) => tryOn.upload('clothing', file);
const run = async () => {
  const id = await tryOn.runTryOn();
  router.push(`/result/${id}`);
};
</script>
