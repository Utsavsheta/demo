import { createRouter, createWebHistory } from '@ionic/vue-router';
import HomePage from '../pages/HomePage.vue';
import AuthPage from '../pages/AuthPage.vue';
import ResultPage from '../pages/ResultPage.vue';
import DashboardPage from '../pages/DashboardPage.vue';
import { useAuthStore } from '../store/authStore';

const routes = [
  { path: '/', component: HomePage, meta: { requiresAuth: true } },
  { path: '/auth', component: AuthPage },
  { path: '/result/:id', component: ResultPage, meta: { requiresAuth: true } },
  { path: '/dashboard', component: DashboardPage, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.token) return '/auth';
  if (to.path === '/auth' && auth.token) return '/';
  return true;
});

export default router;
