<script setup>
// A statement whose words light up one by one as it scrolls through the viewport.
import { ref, computed } from 'vue'
import { useScrollProgress } from '../composables/scroll'

const props = defineProps({
  text: String,
  highlight: { type: Array, default: () => [] }, // words to colour orange once lit
})
const root = ref(null)
const p = useScrollProgress(root, 'through')
const words = computed(() => props.text.split(' '))
const lit = computed(() => Math.round(words.value.length * Math.min(1, Math.max(0, (p.value - 0.18) / 0.4))))
const isHi = (w) => props.highlight.includes(w.replace(/[^\w’'-]/g, '').toLowerCase())
</script>

<template>
  <p ref="root" class="sw" :aria-label="text">
    <template v-for="(w, i) in words" :key="i"><span aria-hidden="true" class="sw__w" :class="{ on: i < lit, hi: isHi(w) }">{{ w }}</span>{{ ' ' }}</template>
  </p>
</template>

<style scoped>
.sw { font-family: var(--f-display); font-size: clamp(24px, 3.3vw, 50px); line-height: 1.2; letter-spacing: -0.03em; font-weight: 700; margin: 0; }
.sw__w { color: rgba(13, 23, 38, 0.14); transition: color .5s var(--ease); }
.sw__w.on { color: var(--ink); }
.sw__w.on.hi { color: var(--orange); }
.dark .sw__w { color: rgba(255,255,255,.14); }
.dark .sw__w.on { color: #fff; }
@media (prefers-reduced-motion: reduce) { .sw__w { color: var(--ink); } }
</style>
