<template>
  <div
    class="rounded-2xl bg-white dark:bg-slate-900 shadow-soft p-4 border border-slate-200 dark:border-slate-800"
    @dragover.prevent
    @drop.prevent="onDrop"
  >
    <p class="font-semibold mb-2">{{ title }}</p>
    <input class="w-full text-sm" type="file" accept="image/*" @change="onFileInput" />
    <button class="mt-3 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white" @click="capture">
      Capture from Camera
    </button>
    <img v-if="preview" :src="preview" class="mt-3 rounded-xl w-full h-52 object-cover" />
  </div>
</template>

<script setup lang="ts">
import { Camera, CameraResultType } from '@capacitor/camera';

const props = defineProps<{ title: string; preview: string }>();
const emit = defineEmits<{ (e: 'picked', file: File): void }>();

const onFileInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files?.[0]) emit('picked', target.files[0]);
};

const onDrop = (e: DragEvent) => {
  const dropped = e.dataTransfer?.files?.[0];
  if (dropped) emit('picked', dropped);
};

const capture = async () => {
  const photo = await Camera.getPhoto({ resultType: CameraResultType.DataUrl, quality: 80 });
  if (!photo.dataUrl) return;
  const blob = await (await fetch(photo.dataUrl)).blob();
  emit('picked', new File([blob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' }));
};
</script>
