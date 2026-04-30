import { createRouter, createWebHistory } from 'vue-router';
import { auth } from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

const SplashView          = () => import('@/views/SplashView.vue');
const LoginView           = () => import('@/views/LoginView.vue');
const RegisterView        = () => import('@/views/RegisterView.vue');
const DashboardView       = () => import('@/views/DashboardView.vue');
const AddMedicationView   = () => import('@/views/AddMedicationView.vue');
const MedicationDetailView= () => import('@/views/MedicationDetailView.vue');
const HistoryView         = () => import('@/views/HistoryView.vue');
const ReportsView         = () => import('@/views/ReportsView.vue');
const ProfileView         = () => import('@/views/ProfileView.vue');
const AdminView           = () => import('@/views/AdminView.vue');

const routes = [
  { path: '/',                    name: 'splash',     component: SplashView,           meta: { public: true  } },
  { path: '/login',               name: 'login',      component: LoginView,            meta: { public: true  } },
  { path: '/register',            name: 'register',   component: RegisterView,         meta: { public: true  } },
  { path: '/dashboard',           name: 'dashboard',  component: DashboardView,        meta: { requiresAuth: true } },
  { path: '/add-medication',      name: 'add-med',    component: AddMedicationView,    meta: { requiresAuth: true } },
  { path: '/edit-medication/:id', name: 'edit-med',   component: AddMedicationView,    meta: { requiresAuth: true } },
  { path: '/medication/:id',      name: 'med-detail', component: MedicationDetailView, meta: { requiresAuth: true } },
  { path: '/history',             name: 'history',    component: HistoryView,          meta: { requiresAuth: true } },
  { path: '/reports',             name: 'reports',    component: ReportsView,          meta: { requiresAuth: true } },
  { path: '/profile',             name: 'profile',    component: ProfileView,          meta: { requiresAuth: true } },
  { path: '/admin',               name: 'admin',      component: AdminView,            meta: { requiresAuth: true, requiresAdmin: true } },
  { path: '/:pathMatch(.*)*',     redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
});

let authResolved = false;
const waitForAuth = () => new Promise(resolve => {
  if (authResolved) return resolve(auth.currentUser);
  const unsubscribe = onAuthStateChanged(auth, user => {
    authResolved = true;
    unsubscribe();
    resolve(user);
  });
});

router.beforeEach(async (to) => {
  const user = await waitForAuth();

  if (to.meta.requiresAuth && !user) {
    return { name: 'splash' };
  }
  if (to.meta.public && user && to.name !== 'splash') {
    return { name: 'dashboard' };
  }
  if (to.name === 'splash' && user) {
    return { name: 'dashboard' };
  }
});

export default router;
