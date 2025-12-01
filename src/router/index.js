import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/detalle/:id',
      name: 'detalle',
      component: () => import('../views/Detalle.vue'),
    },
    {
      path: '/favoritos',
      name: 'favoritos',
      component: () => import('../views/Favoritos.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'error404',
      component: () => import('../views/Error404.vue'),
    },
  ],
})

export default router
