import { createRouter, createWebHistory } from 'vue-router'
import { transition } from './composables/transition'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue'), meta: { title: 'Every young life deserves another chance', darkHero: true } },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue'), meta: { title: 'About us' } },
  { path: '/our-work', name: 'work', component: () => import('./views/WorkView.vue'), meta: { title: 'Our work' } },
  { path: '/gallery', name: 'gallery', component: () => import('./views/GalleryView.vue'), meta: { title: 'Gallery' } },
  { path: '/get-involved', name: 'involved', component: () => import('./views/InvolvedView.vue'), meta: { title: 'Get involved' } },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', name: 'notfound', component: () => import('./views/NotFoundView.vue'), meta: { title: 'Page not found' } },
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
  document.title = `${to.meta.title} — Medmatics Prisons Initiative`
  if (transition.active.value) setTimeout(() => transition.reveal(), 80)
})

export default router
