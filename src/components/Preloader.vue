<script setup>
import { ref, onMounted } from 'vue'
import LogoMark from './LogoMark.vue'
import { ready } from '../composables/ready'

const phase = ref('in') // in → out → done
onMounted(() => {
  document.body.classList.add('is-locked')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = () => {
    phase.value = 'out'
    setTimeout(() => (ready.value = true), 350)
    document.body.classList.remove('is-locked')
    setTimeout(() => (phase.value = 'done'), 1300)
  }
  if (reduce) return go()
  const minTime = new Promise((r) => setTimeout(r, 2300))
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }))
  Promise.all([minTime, Promise.race([loaded, new Promise((r) => setTimeout(r, 4500))])]).then(go)
})
</script>

<template>
  <div v-if="phase !== 'done'" class="pre" :class="`pre--${phase}`" aria-hidden="true">
    <div class="pre__panel pre__panel--orange" />
    <div class="pre__panel pre__panel--navy">
      <div class="pre__inner">
        <div class="pre__mark"><LogoMark draw mono="#ffffff" :stroke="18" /></div>
        <p class="pre__line"><span>Every young life deserves another chance.</span></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pre { position: fixed; inset: 0; z-index: 9500; pointer-events: none; }
.pre__panel { position: absolute; inset: 0; transition: transform 1.1s var(--ease-in-out); }
.pre__panel--orange { background: var(--orange); }
.pre__panel--navy { background: var(--navy-900); display: grid; place-items: center; }
.pre--out .pre__panel--navy { transform: translateY(-100%); }
.pre--out .pre__panel--orange { transform: translateY(-100%); transition-delay: .14s; }
.pre__inner { text-align: center; transition: opacity .5s, transform 1s var(--ease-in-out); }
.pre--out .pre__inner { opacity: 0; transform: translateY(-60px); }
.pre__mark { width: 96px; margin: 0 auto 34px; }
.pre__line { overflow: hidden; margin: 0; font-family: var(--f-display); font-style: italic; font-weight: 300; font-size: clamp(18px, 2vw, 24px); color: rgba(255,255,255,.85); }
.pre__line span { display: inline-block; transform: translateY(110%); animation: up 1s var(--ease) 1.1s forwards; }
@keyframes up { to { transform: none; } }
</style>
