import { createRouter, createWebHistory } from 'vue-router'
import { transition } from './composables/transition'
import { applyHead } from './composables/head'
import { pageByName } from './seo'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue'), meta: { darkHero: true } },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue'), meta: {} },
  { path: '/our-work', name: 'work', component: () => import('./views/WorkView.vue'), meta: {} },
  { path: '/gallery', name: 'gallery', component: () => import('./views/GalleryView.vue'), meta: {} },
  { path: '/get-involved', name: 'involved', component: () => import('./views/InvolvedView.vue'), meta: {} },
  { path: '/volunteer', name: 'volunteer', component: () => import('./views/VolunteerView.vue'), meta: {} },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: {} },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFoundView.vue'), meta: {} },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 90 }
    return { top: 0 }
  },
})

router.beforeEach(async (to, from) => {
  if (from.name && to.path !== from.path) await transition.cover()
})

router.afterEach((to) => {
  applyHead(pageByName(to.name))
  if (transition.active.value) setTimeout(() => transition.reveal(), 80)
})

export default router
