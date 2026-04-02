<template>
  <ion-app :class="themeStore.isDark ? 'dark' : ''">
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import { useThemeStore } from './store/themeStore';

const themeStore = useThemeStore();
themeStore.initTheme();
</script>
