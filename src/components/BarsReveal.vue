<script setup>
// Signature section: the vertical bars of the Medmatics mark stand in front of a photo,
// thin into "bars" as you scroll, then lift away entirely — the gate opening.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useScrollProgress } from '../composables/scroll'

const props = defineProps({
  img: String,
  before: { type: String, default: 'Behind every gate' },
  after: { type: String, default: 'is a young person with a <em>future</em>.' },
})

const root = ref(null)
const p = useScrollProgress(root, 'sticky')
const count = ref(9)
const setCount = () => (count.value = window.innerWidth < 700 ? 5 : 9)
onMounted(() => { setCount(); window.addEventListener('resize', setCount) })
onBeforeUnmount(() => window.removeEventListener('resize', setCount))

const clamp = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => 1 - Math.pow(1 - t, 3)

const thin = computed(() => ease(clamp(p.value / 0.5)))
const bars = computed(() =>
  Array.from({ length: count.value }, (_, i) => {
    const mid = (count.value - 1) / 2
    const order = Math.abs(i - mid) / mid // centre bars lift first
    const lift = ease(clamp((p.value - 0.56 - order * 0.12) / 0.22))
    return {
      transform: `scaleX(${1 - thin.value * 0.93}) translateY(${-lift * 105}%)`,
    }
  })
)
const imgStyle = computed(() => ({ transform: `scale(${1.22 - p.value * 0.22})` }))
const t1 = computed(() => ({ opacity: 1 - clamp(p.value / 0.32), transform: `translateY(${-clamp(p.value / 0.32) * 40}px)` }))
const t2v = computed(() => ease(clamp((p.value - 0.62) / 0.2)))
const shade = computed(() => 0.3 + thin.value * 0.2 + t2v.value * 0.45)
const t2 = computed(() => {
  const v = t2v.value
  return { opacity: v, transform: `translateY(${(1 - v) * 50}px)` }
})
</script>

<template>
  <section ref="root" class="br" aria-label="Behind every gate is a young person with a future">
    <div class="br__stick">
      <div class="br__img"><img :src="img" alt="" :style="imgStyle" loading="lazy" /></div>
      <div class="br__shade" :style="{ opacity: shade }" />
      <div class="br__bars" aria-hidden="true">
        <span v-for="(b, i) in bars" :key="i" class="br__bar"><i :style="b" /></span>
      </div>
      <div class="br__text wrap">
        <h2 class="br__t1" :style="t1">{{ before }}</h2>
        <h2 class="br__t2" :style="t2"><span class="br__small">{{ before }}</span><span v-html="after" /></h2>
      </div>
      <div class="br__hint" :style="{ opacity: 1 - clamp(p * 6) }">Scroll</div>
    </div>
  </section>
</template>

<style scoped>
.br { position: relative; height: 320vh; background: var(--navy-900); }
.br__stick { position: sticky; top: 0; height: 100vh; overflow: hidden; }
.br__img { position: absolute; inset: 0; }
.br__img img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
.br__shade { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(5,36,69,.75), rgba(5,36,69,.95)); }
.br__bars { position: absolute; inset: 0; display: flex; }
.br__bar { flex: 1; display: flex; justify-content: center; overflow: hidden; }
.br__bar i { display: block; width: 100%; height: 100%; background: var(--navy); will-change: transform; }
.br__bar:nth-child(even) i { background: var(--navy-700); }
.br__text { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; pointer-events: none; }
.br__text h2 { grid-area: 1 / 1; color: #fff; font-size: clamp(44px, 7.5vw, 120px); max-width: 14ch; }
.br__t1 { font-style: italic; font-weight: 300; }
.br__small { display: block; font-family: var(--f-body); font-size: 13px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--orange); margin-bottom: 26px; }
.br__t2 :deep(em) { color: var(--orange); }
.br__hint { position: absolute; left: 50%; bottom: 34px; transform: translateX(-50%); font-size: 11px; letter-spacing: .28em; text-transform: uppercase; color: rgba(255,255,255,.7); padding-bottom: 46px; }
.br__hint::after { content: ''; position: absolute; left: 50%; bottom: 0; width: 1px; height: 36px; background: rgba(255,255,255,.5); transform-origin: top; animation: hint 1.8s var(--ease-in-out) infinite; }
@keyframes hint { 0% { transform: scaleY(0); } 50% { transform: scaleY(1); transform-origin: top; } 51% { transform-origin: bottom; } 100% { transform: scaleY(0); transform-origin: bottom; } }
@media (prefers-reduced-motion: reduce) {
  .br { height: auto; }
  .br__stick { position: relative; }
  .br__bars, .br__t1, .br__hint { display: none; }
  .br__t2 { opacity: 1 !important; transform: none !important; }
}
</style>
