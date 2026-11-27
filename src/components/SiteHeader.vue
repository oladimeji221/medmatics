<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import logo from '../assets/brand/logo.png'
import logoWhite from '../assets/brand/logo-white.png'
import Icon from './Icon.vue'
import { contact } from '../data'

const nav = [
  { to: '/about', label: 'About' },
  { to: '/our-work', label: 'Our work' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/get-involved', label: 'Get involved' },
  { to: '/contact', label: 'Contact' },
]

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
let lastY = 0
// white header while sitting over a dark, full-bleed hero
const onDark = computed(() => route.meta.darkHero && !scrolled.value)

const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 40
  hidden.value = y > 300 && y > lastY && !open.value
  lastY = y
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(open, (v) => document.body.classList.toggle('is-locked', v))
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <header class="hd" :class="{ 'is-scrolled': scrolled, 'is-hidden': hidden, 'is-open': open, 'on-dark': onDark }">
    <div class="hd__bar wrap">
      <router-link to="/" class="hd__logo" aria-label="Medmatics Prisons Initiative — home">
        <img :src="logo" alt="Medmatics Prisons Initiative" width="1050" height="336" class="hd__logo-c" />
        <img :src="logoWhite" alt="" width="1050" height="336" class="hd__logo-w" />
      </router-link>

      <nav class="hd__nav" aria-label="Main">
        <router-link v-for="n in nav" :key="n.to" :to="n.to" class="hd__link"><span :data-t="n.label">{{ n.label }}</span></router-link>
      </nav>

      <div class="hd__actions">
        <router-link to="/get-involved#give" class="btn btn--orange hd__cta">Support us</router-link>
        <button class="hd__burger" :aria-expanded="open" aria-controls="menu" @click="open = !open">
          <span class="sr-only">{{ open ? 'Close menu' : 'Open menu' }}</span>
          <i /><i />
        </button>
      </div>
    </div>

    <div id="menu" class="mm" :aria-hidden="!open">
      <div class="wrap mm__inner">
        <nav class="mm__nav" aria-label="Mobile">
          <router-link to="/" class="mm__link" :style="{ '--i': 0 }"><span>Home</span></router-link>
          <router-link v-for="(n, i) in nav" :key="n.to" :to="n.to" class="mm__link" :style="{ '--i': i + 1 }"><span>{{ n.label }}</span></router-link>
        </nav>
        <div class="mm__foot">
          <a :href="`tel:${contact.tel}`"><Icon name="phone" /> {{ contact.phone }}</a>
          <a :href="contact.whatsapp" target="_blank" rel="noopener"><Icon name="whatsapp" /> WhatsApp us</a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hd { position: fixed; top: 0; left: 0; right: 0; z-index: 900; transition: transform .6s var(--ease); }
.hd.is-hidden { transform: translateY(-100%); }
.hd__bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 96px; position: relative; z-index: 2; transition: height .5s var(--ease); }
.hd::before { content: ''; position: absolute; inset: 0; background: rgba(245, 241, 232, .82); backdrop-filter: blur(14px) saturate(1.4); -webkit-backdrop-filter: blur(14px) saturate(1.4); border-bottom: 1px solid var(--line); opacity: 0; transition: opacity .5s; }
.hd.is-scrolled::before { opacity: 1; }
.hd.is-scrolled .hd__bar { height: 76px; }
.hd.is-open::before { opacity: 0; }

.hd__logo { position: relative; display: block; width: 168px; flex-shrink: 0; }
.hd__logo img { width: 100%; transition: opacity .4s; }
.hd__logo-w { position: absolute; inset: 0; opacity: 0; }
.is-open .hd__logo-c, .on-dark .hd__logo-c { opacity: 0; }
.is-open .hd__logo-w, .on-dark .hd__logo-w { opacity: 1; }
.on-dark .hd__link { color: rgba(255,255,255,.82); }
.on-dark .hd__link.router-link-active { color: #fff; }
.on-dark .hd__burger { background: rgba(255,255,255,.14); backdrop-filter: blur(10px); }
.hd__link { transition: color .4s; }

.hd__nav { display: flex; gap: 6px; }
.hd__link { position: relative; padding: 10px 14px; font-size: 15px; font-weight: 500; color: var(--ink-2); }
.hd__link span { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
.hd__link span::after { content: attr(data-t); position: absolute; left: 0; top: 100%; color: var(--orange); }
.hd__link span, .hd__link span::after { transition: transform .5s var(--ease); }
.hd__link:hover span { transform: translateY(-100%); }
.hd__link:hover span::after { transform: none; }
.hd__link::before { content: ''; position: absolute; left: 50%; bottom: 2px; width: 5px; height: 5px; border-radius: 50%; background: var(--orange); transform: translateX(-50%) scale(0); transition: transform .4s var(--ease); }
.hd__link.router-link-active { color: var(--ink); }
.hd__link.router-link-active::before { transform: translateX(-50%) scale(1); }

.hd__actions { display: flex; align-items: center; gap: 12px; }
.hd__cta { padding: 13px 22px; font-size: 14px; }
.hd__burger { display: none; width: 48px; height: 48px; border-radius: 50%; background: var(--navy); position: relative; }
.hd__burger i { position: absolute; left: 15px; right: 15px; height: 1.8px; background: #fff; transition: transform .5s var(--ease); }
.hd__burger i:first-of-type { top: 20px; }
.hd__burger i:last-of-type { top: 27px; right: 21px; }
.is-open .hd__burger { background: var(--orange); }
.is-open .hd__burger i:first-of-type { transform: translateY(3.5px) rotate(45deg); }
.is-open .hd__burger i:last-of-type { right: 15px; transform: translateY(-3.5px) rotate(-45deg); }

.mm { position: fixed; inset: 0; z-index: 1; background: var(--navy-900); color: #fff; clip-path: circle(0 at calc(100% - 48px) 48px); transition: clip-path .9s var(--ease-in-out); visibility: hidden; }
.is-open .mm { clip-path: circle(150% at calc(100% - 48px) 48px); visibility: visible; }
.mm__inner { height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding-top: 130px; padding-bottom: 40px; }
.mm__link { display: block; overflow: hidden; font-family: var(--f-display); font-size: clamp(40px, 10vw, 64px); line-height: 1.15; letter-spacing: -.02em; }
.mm__link span { display: inline-block; transform: translateY(105%); transition: transform .8s var(--ease); }
.is-open .mm__link span { transform: none; transition-delay: calc(.3s + var(--i) * .06s); }
.mm__link.router-link-exact-active span { color: var(--orange); font-style: italic; }
.mm__foot { display: flex; flex-wrap: wrap; gap: 16px 28px; font-size: 15px; color: rgba(255,255,255,.75); opacity: 0; transition: opacity .6s .7s; }
.is-open .mm__foot { opacity: 1; }
.mm__foot a { display: inline-flex; align-items: center; gap: 10px; }
.mm__foot svg { width: 18px; height: 18px; color: var(--orange); }

@media (max-width: 1080px) {
  .hd__nav { display: none; }
  .hd__burger { display: block; }
}
@media (max-width: 520px) {
  .hd__cta { display: none; }
  .hd__logo { width: 140px; }
  .hd__bar { height: 80px; }
}
</style>
