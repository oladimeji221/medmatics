<script setup>
import Icon from './Icon.vue'
import { photos } from '../data'
import { ref, computed } from 'vue'
import { useScrollProgress } from '../composables/scroll'
const root = ref(null)
const p = useScrollProgress(root)
const shift = computed(() => ({ transform: `translateY(${(p.value - 0.5) * -80}px) scale(1.15)` }))
</script>

<template>
  <section ref="root" class="cta">
    <div class="cta__bg"><img :src="photos.juvenileTeam" alt="" :style="shift" loading="lazy" /></div>
    <div class="wrap cta__in">
      <p class="eyebrow" v-reveal>Stand with us</p>
      <h2 class="lines" v-reveal:fade>
        <span class="ln"><span>Hope travels further</span></span>
        <span class="ln"><span>when we carry it <em class="accent">together.</em></span></span>
      </h2>
      <div class="cta__btns" v-reveal="200">
        <router-link to="/get-involved#give" class="btn btn--orange">Give today <Icon /></router-link>
        <router-link to="/get-involved#volunteer" class="btn btn--light">Become a volunteer <Icon /></router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta { position: relative; overflow: hidden; color: #fff; padding: clamp(120px, 16vw, 220px) 0; background: var(--navy-900); }
.cta__bg { position: absolute; inset: 0; }
.cta__bg img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
.cta__bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(5,36,69,.95) 0%, rgba(5,36,69,.75) 50%, rgba(5,36,69,.35) 100%); }
.cta__in { position: relative; }
.cta .eyebrow { color: #fff; }
.cta h2 { font-size: clamp(42px, 6.2vw, 100px); max-width: 15ch; }
.cta__btns { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 48px; }
</style>
