<template>
  <div class="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-soft">
    <img :src="item.resultImage" class="w-full h-40 object-cover" />
    <div class="p-3">
      <p class="text-xs text-slate-500">{{ new Date(item.createdAt).toLocaleString() }}</p>
      <div class="mt-2 flex justify-between gap-2">
        <router-link :to="`/result/${item.id}`" class="text-indigo-600 text-sm">View</router-link>
        <button class="text-rose-500 text-sm" @click="$emit('delete', item.id)">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HistoryItem } from '../types';
defineProps<{ item: HistoryItem }>();
defineEmits<{ (e: 'delete', id: string): void }>();
</script>
