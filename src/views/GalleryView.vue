<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import PageHero from '../components/PageHero.vue'
import Icon from '../components/Icon.vue'
import CtaBand from '../components/CtaBand.vue'
import { gallery } from '../data'

const current = ref(-1)
const open = (i) => (current.value = i)
const close = () => (current.value = -1)
const step = (d) => (current.value = (current.value + d + gallery.length) % gallery.length)
const key = (e) => {
  if (current.value < 0) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
watch(current, (v) => document.body.classList.toggle('is-locked', v >= 0))
onMounted(() => window.addEventListener('keydown', key))
onBeforeUnmount(() => { window.removeEventListener('keydown', key); document.body.classList.remove('is-locked') })
</script>

<template>
  <div>
    <PageHero
      crumb="Gallery"
      eyebrow="Gallery"
      :lines="['Moments from', 'the <em>field.</em>']"
      lead="Outreach visits, celebrations, handovers and the people who make this work possible."
    />

    <section class="section section--tight" style="padding-top: 0">
      <div class="wrap">
        <div class="masonry">
          <button v-for="(g, i) in gallery" :key="i" class="tile" v-reveal="(i % 3) * 90" @click="open(i)" :aria-label="`Open photo: ${g.caption}`">
            <div class="tile__img"><img :src="g.src" :alt="g.caption" :width="g.w" :height="g.h" loading="lazy" /></div>
            <span class="tile__cap"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ g.caption }}</span>
          </button>
        </div>
      </div>
    </section>

    <Transition name="lb">
      <div v-if="current >= 0" class="lb" role="dialog" aria-modal="true" :aria-label="gallery[current].caption" @click.self="close">
        <button class="lb__btn lb__close" @click="close" aria-label="Close"><Icon name="close" /></button>
        <button class="lb__btn lb__prev" @click="step(-1)" aria-label="Previous photo"><Icon name="chevron-left" /></button>
        <figure class="lb__fig">
          <Transition name="lbimg" mode="out-in">
            <img :key="current" :src="gallery[current].src" :alt="gallery[current].caption" />
          </Transition>
          <figcaption><span>{{ current + 1 }} / {{ gallery.length }}</span>{{ gallery[current].caption }}</figcaption>
        </figure>
        <button class="lb__btn lb__next" @click="step(1)" aria-label="Next photo"><Icon name="chevron-right" /></button>
      </div>
    </Transition>

    <CtaBand />
  </div>
</template>

<style scoped>
.masonry { columns: 3 320px; column-gap: 24px; }
.tile { display: block; width: 100%; margin: 0 0 24px; break-inside: avoid; text-align: left; }
.tile__img { overflow: hidden; border-radius: 4px; background: var(--paper-2); position: relative; }
.tile__img::after { content: '+'; position: absolute; right: 16px; bottom: 16px; width: 46px; height: 46px; border-radius: 50%; background: var(--orange); color: #fff; display: grid; place-items: center; font-size: 26px; line-height: 1; transform: scale(0) rotate(-90deg); transition: transform .5s var(--ease); }
.tile:hover .tile__img::after, .tile:focus-visible .tile__img::after { transform: none; }
.tile img { width: 100%; transition: transform 1.2s var(--ease); }
.tile:hover img { transform: scale(1.05); }
.tile__cap { display: flex; gap: 12px; padding-top: 12px; font-size: 14px; color: var(--ink-2); }
.tile__cap span { font-family: var(--f-display); font-style: italic; color: var(--orange); }

.lb { position: fixed; inset: 0; z-index: 9300; background: rgba(5, 20, 38, .96); display: grid; grid-template-columns: 80px 1fr 80px; align-items: center; padding: 40px 10px; }
.lb__fig { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 18px; min-width: 0; }
.lb__fig img { max-width: 100%; max-height: calc(100vh - 160px); object-fit: contain; border-radius: 3px; }
.lb__fig figcaption { color: rgba(255,255,255,.8); font-size: 15px; display: flex; gap: 16px; text-align: center; }
.lb__fig figcaption span { color: var(--orange); font-variant-numeric: tabular-nums; }
.lb__btn { width: 56px; height: 56px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.25); color: #fff; display: grid; place-items: center; justify-self: center; transition: background .3s, border-color .3s; }
.lb__btn:hover { background: var(--orange); border-color: var(--orange); }
.lb__btn svg { width: 22px; height: 22px; }
.lb__close { position: absolute; top: 24px; right: 24px; }
.lb-enter-active, .lb-leave-active { transition: opacity .45s var(--ease); }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.lbimg-enter-active, .lbimg-leave-active { transition: opacity .3s, transform .45s var(--ease); }
.lbimg-enter-from { opacity: 0; transform: scale(.96); }
.lbimg-leave-to { opacity: 0; transform: scale(1.02); }
@media (max-width: 700px) {
  .lb { grid-template-columns: 1fr; }
  .lb__prev, .lb__next { position: absolute; bottom: 24px; }
  .lb__prev { left: calc(50% - 70px); }
  .lb__next { right: calc(50% - 70px); }
}
</style>
