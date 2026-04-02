<template>
  <button class="rounded-full bg-white/80 dark:bg-slate-800 p-2 shadow-soft" @click="theme.toggleTheme">
    {{ theme.isDark ? '☀️' : '🌙' }}
  </button>
</template>

<script setup lang="ts">
import { useThemeStore } from '../store/themeStore';
const theme = useThemeStore();
</script>
