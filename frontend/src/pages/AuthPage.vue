<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div class="max-w-md mx-auto mt-12 rounded-2xl bg-white dark:bg-slate-900 shadow-soft p-6">
        <h1 class="text-2xl font-bold">{{ mode === 'login' ? 'Welcome Back' : 'Create Account' }}</h1>
        <p class="text-sm text-slate-500 mb-4">Virtual Fashion Try-On</p>
        <form class="space-y-3" @submit.prevent="submit">
          <input v-model="email" class="w-full rounded-xl border-slate-300 dark:bg-slate-800" type="email" placeholder="Email" required />
          <input v-model="password" class="w-full rounded-xl border-slate-300 dark:bg-slate-800" type="password" placeholder="Password" required />
          <button class="w-full rounded-xl py-2 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white">{{ mode === 'login' ? 'Login' : 'Sign up' }}</button>
        </form>
        <button class="mt-3 text-indigo-500 text-sm" @click="mode = mode === 'login' ? 'signup' : 'login'">
          {{ mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Login' }}
        </button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonContent, IonPage } from '@ionic/vue';
import { useAuthStore } from '../store/authStore';

const auth = useAuthStore();
const router = useRouter();
const mode = ref<'login' | 'signup'>('login');
const email = ref('');
const password = ref('');

const submit = async () => {
  if (mode.value === 'login') await auth.login(email.value, password.value);
  else await auth.signup(email.value, password.value);
  router.push('/');
};
</script>
