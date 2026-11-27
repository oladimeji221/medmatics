<script setup>
// "What we do": editorial list on the left, a sticky photo panel on the right.
// Hovering / focusing a row swaps the panel photo with a wipe — the photo never covers the text.
import { ref } from 'vue'
import Icon from './Icon.vue'
defineProps({ items: Array, link: { type: String, default: '/our-work' } })

const active = ref(0)
const prev = ref(-1)
const set = (i) => {
  if (i === active.value) return
  prev.value = active.value
  active.value = i
}
</script>

<template>
  <div class="pl">
    <div class="pl__list">
      <router-link
        v-for="(it, i) in items" :key="it.no" :to="`${link}#p-${it.no}`"
        class="pl__row" :class="{ 'is-active': active === i }"
        v-reveal="i * 80" @mouseenter="set(i)" @focus="set(i)"
      >
        <span class="pl__no">{{ it.no }}</span>
        <div class="pl__body">
          <h3 class="pl__title">{{ it.title }}</h3>
          <p class="pl__text">{{ it.short }}</p>
        </div>
        <span class="pl__go"><Icon name="arrow-up-right" /></span>
        <!-- mobile only -->
        <div class="pl__thumb media"><img :src="it.img" :alt="it.title" loading="lazy" /></div>
      </router-link>
    </div>

    <aside class="pl__panel" aria-hidden="true" v-reveal:fade="150">
      <div class="pl__frame">
        <div
          v-for="(it, i) in items" :key="it.no" class="pl__img"
          :class="{ on: active === i, out: prev === i && active !== i }"
        >
          <img :src="it.img" alt="" loading="lazy" />
        </div>
        <div class="pl__cap">
          <span class="pl__count"><b>{{ items[active].no }}</b> / 0{{ items.length }}</span>
          <Transition name="cap" mode="out-in">
            <span :key="active" class="pl__cap-t">{{ items[active].title }}</span>
          </Transition>
        </div>
      </div>
      <div class="pl__dots">
        <button v-for="(it, i) in items" :key="it.no" :class="{ on: active === i }" tabindex="-1" @mouseenter="set(i)" @click="set(i)" />
      </div>
    </aside>
  </div>
</template>

<style scoped>
.pl { display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(40px, 6vw, 100px); align-items: start; }

/* ---------- list ---------- */
.pl__list { border-top: 1px solid var(--line); }
.pl__row { position: relative; display: grid; grid-template-columns: 64px 1fr 54px; gap: 24px; align-items: start; padding: 34px 0; border-bottom: 1px solid var(--line); }
.pl__row::before { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1.5px; background: var(--orange); transform: scaleX(0); transform-origin: left; transition: transform .8s var(--ease); }
.pl__row.is-active::before { transform: scaleX(1); }
.pl__no { font-family: var(--f-display); color: var(--orange); font-size: 15px; font-weight: 700; padding-top: 10px; }
.pl__title { font-size: clamp(22px, 2.4vw, 34px); font-weight: 800; color: rgba(13, 23, 38, .38); transition: color .5s var(--ease), transform .6s var(--ease); }
.pl__row.is-active .pl__title { color: var(--ink); transform: translateX(10px); }
.pl__text { margin: 12px 0 0; max-width: 46ch; color: var(--ink-2); font-size: 16px; opacity: .55; transition: opacity .5s, transform .6s var(--ease); }
.pl__row.is-active .pl__text { opacity: 1; transform: translateX(10px); }
.pl__go { width: 54px; height: 54px; border-radius: 50%; border: 1.5px solid var(--line); display: grid; place-items: center; transition: all .5s var(--ease); }
.pl__go svg { width: 18px; height: 18px; }
.pl__row.is-active .pl__go { background: var(--navy); border-color: var(--navy); color: #fff; }
.pl__row:hover .pl__go { transform: rotate(45deg); }
.pl__thumb { display: none; }

/* ---------- panel ---------- */
.pl__panel { position: sticky; top: 110px; }
.pl__frame { position: relative; aspect-ratio: 4 / 5; max-height: 72vh; border-radius: 4px; overflow: hidden; background: var(--navy-900); }
.pl__img { position: absolute; inset: 0; clip-path: inset(100% 0 0 0); z-index: 1; }
.pl__img img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.2); transition: transform 1.6s var(--ease); }
.pl__img.on { clip-path: inset(0 0 0 0); z-index: 2; transition: clip-path 1s var(--ease-in-out); }
.pl__img.on img { transform: scale(1); }
.pl__img.out { clip-path: inset(0 0 0 0); z-index: 1; }
.pl__frame::after { content: ''; position: absolute; inset: 0; z-index: 3; background: linear-gradient(180deg, transparent 55%, rgba(5,36,69,.8)); pointer-events: none; }
.pl__cap { position: absolute; left: 28px; right: 28px; bottom: 24px; z-index: 4; display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; color: #fff; }
.pl__count { font-size: 13px; letter-spacing: .1em; color: rgba(255,255,255,.7); }
.pl__count b { font-family: var(--f-display); font-weight: 800; font-size: 30px; color: #fff; letter-spacing: 0; margin-right: 2px; }
.pl__cap-t { font-family: var(--f-display); font-size: 18px; font-weight: 700; text-align: right; }
.cap-enter-active, .cap-leave-active { transition: opacity .35s, transform .45s var(--ease); }
.cap-enter-from { opacity: 0; transform: translateY(14px); }
.cap-leave-to { opacity: 0; transform: translateY(-10px); }
.pl__dots { display: flex; gap: 8px; margin-top: 18px; }
.pl__dots button { flex: 1; height: 2px; background: var(--line); position: relative; overflow: hidden; }
.pl__dots button::after { content: ''; position: absolute; inset: 0; background: var(--orange); transform: scaleX(0); transform-origin: left; transition: transform .6s var(--ease); }
.pl__dots button.on::after { transform: scaleX(1); }

/* ---------- small screens: no panel, show each photo inline ---------- */
@media (max-width: 980px) {
  .pl { grid-template-columns: 1fr; }
  .pl__panel { display: none; }
  .pl__row { grid-template-columns: 44px 1fr 48px; gap: 14px; padding: 28px 0; }
  .pl__title { color: var(--ink); }
  .pl__row .pl__title, .pl__row .pl__text, .pl__row.is-active .pl__title, .pl__row.is-active .pl__text { transform: none; }
  .pl__text { opacity: 1; margin-top: 10px; }
  .pl__go { width: 48px; height: 48px; }
  .pl__thumb { display: block; grid-column: 2 / 4; aspect-ratio: 16 / 9; margin-top: 6px; }
}
</style>
