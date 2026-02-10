import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/TabsPage.vue';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/',
    redirect: '/tabs/map'
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/map'
      },
      {
        path: 'map',
        component: () => import('@/views/MapPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'add',
        component: () => import('@/views/AddReportPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'my-reports',
        component: () => import('@/views/MyReportsPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'profile',
        component: () => import('@/views/ProfilePage.vue'),
        meta: { requiresAuth: true }
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

// Attendre que Firebase Auth soit initialisé
let authReady = false;
const authReadyPromise = new Promise<void>((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    authReady = true;
    console.log('🔐 Auth state changed:', user ? 'logged in' : 'logged out');
    unsubscribe();
    resolve();
  });
});

// 🔒 Route guard global
router.beforeEach(async (to, from, next) => {
  // Attendre que l'état d'auth soit prêt
  if (!authReady) {
    await authReadyPromise;
  }
  
  const user = auth.currentUser;
  
  if (to.meta.requiresAuth && !user) {
    console.log('🚫 Accès refusé, redirection vers login');
    next('/login');
  } else if (to.path === '/login' && user) {
    // Si l'utilisateur est déjà connecté et va sur /login, rediriger vers map
    console.log('✅ Utilisateur déjà connecté, redirection vers map');
    next('/tabs/map');
  } else {
    next();
  }
});

export default router;
