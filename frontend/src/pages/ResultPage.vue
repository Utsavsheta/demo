<template>
  <ion-page>
    <ion-content>
      <div class="p-4 max-w-3xl mx-auto" v-if="item">
        <h2 class="text-xl font-bold mb-4">Your Virtual Try-On</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img :src="item.personImage" class="rounded-2xl shadow-soft h-60 w-full object-cover" />
          <img :src="item.resultImage" class="rounded-2xl shadow-soft h-60 w-full object-cover" />
        </div>
        <div class="mt-4 flex flex-wrap gap-2">
          <a :href="item.resultImage" download class="px-4 py-2 rounded-xl bg-indigo-500 text-white">Download</a>
          <button class="px-4 py-2 rounded-xl bg-slate-700 text-white" @click="share">Copy Link</button>
          <router-link to="/dashboard" class="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-soft">Go Dashboard</router-link>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { IonContent, IonPage } from '@ionic/vue';
import { useTryOnStore } from '../store/tryOnStore';

const route = useRoute();
const store = useTryOnStore();
onMounted(() => store.fetchHistory());

const item = computed(() => store.history.find((entry) => entry.id === route.params.id));
const share = async () => {
  if (!item.value) return;
  await navigator.clipboard.writeText(item.value.resultImage);
  alert('Result link copied!');
};
</script>
