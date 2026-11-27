<script setup>
// Full-bleed cinematic hero.
// Each photo arrives through vertical "bars" (the Medmatics mark) that rise in a staggered wave,
// then slowly settles (Ken Burns). The last word of the headline rotates with each slide.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'
import LogoMark from './LogoMark.vue'
import { photos } from '../data'
import { ready } from '../composables/ready'

const slides = [
  { img: photos.abeokutaHandover, word: 'potential.', caption: 'Handing over supplies', place: 'Borstal Institution, Abeokuta', pos: 'center 35%' },
  { img: photos.mentoringSession, word: 'future.', caption: 'Mentoring young people', place: 'In-facility session', pos: 'center 60%' },
  { img: photos.juvenileTeam, word: 'worth.', caption: 'Our volunteers', place: 'Juvenile Correctional Institution', pos: 'center 55%' },
  { img: photos.signing, word: 'story.', caption: 'Programme day', place: 'Outreach event', pos: 'center 30%' },
]
const INTERVAL = 7000 // ms — also drives the progress bar and Ken Burns duration
const STRIPS = 8

const cur = ref(-1) // -1 until the preloader has lifted
const base = ref(-1) // slide shown underneath while the next one wipes in
const started = ref(false)

const go = (i) => {
  if (i === cur.value) return
  base.value = cur.value
  cur.value = (i + slides.length) % slides.length
}
const next = () => go(cur.value + 1)

const start = () => {
  if (started.value) return
  started.value = true
  requestAnimationFrame(() => (cur.value = 0))
}

// mouse + scroll parallax
const root = ref(null)
const mx = ref(0), my = ref(0), sy = ref(0)
let tx = 0, ty = 0, raf = 0
const onMove = (e) => {
  tx = (e.clientX / window.innerWidth - 0.5) * -24
  ty = (e.clientY / window.innerHeight - 0.5) * -16
  if (!raf) raf = requestAnimationFrame(tick)
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
function tick() {
  raf = 0
  mx.value += (tx - mx.value) * 0.08
  my.value += (ty - my.value) * 0.08
  const h = root.value ? root.value.offsetHeight : window.innerHeight
  sy.value = Math.min(1, Math.max(0, window.scrollY / h))
  if (Math.abs(tx - mx.value) > 0.1 || Math.abs(ty - my.value) > 0.1) raf = requestAnimationFrame(tick)
}
const mediaStyle = computed(() => ({ transform: `translate3d(${mx.value}px, ${my.value + sy.value * 180}px, 0) scale(1.06)` }))
const contentStyle = computed(() => ({ opacity: 1 - sy.value * 1.4, transform: `translateY(${sy.value * -80}px)` }))

let stopWatch
onMounted(() => {
  if (ready.value) start()
  else {
    // wait for the preloader
    const id = setInterval(() => { if (ready.value) { clearInterval(id); start() } }, 60)
    stopWatch = () => clearInterval(id)
  }
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  stopWatch && stopWatch()
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})

const pad = (n) => String(n + 1).padStart(2, '0')
</script>

<template>
  <section ref="root" class="hs" :class="{ 'is-in': started }" :style="{ '--interval': `${INTERVAL}ms` }" aria-label="Introduction">
    <!-- media -->
    <div class="hs__media" :style="mediaStyle" aria-hidden="true">
      <div v-if="base >= 0" class="hs__base">
        <img :src="slides[base].img" alt="" :style="{ objectPosition: slides[base].pos }" />
      </div>
      <div v-if="cur >= 0" :key="cur" class="hs__strips">
        <div v-for="i in STRIPS" :key="i" class="hs__strip" :style="{ '--i': i - 1, '--n': STRIPS, '--o': Math.abs(i - 1 - (STRIPS - 1) / 2) }">
          <div class="hs__layer"><img :src="slides[cur].img" alt="" :style="{ objectPosition: slides[cur].pos }" /></div>
        </div>
      </div>
    </div>
    <div class="hs__shade" />
    <div class="hs__lines" aria-hidden="true"><i v-for="i in 7" :key="i" :style="{ transitionDelay: `${0.2 + i * 0.08}s` }" /></div>

    <!-- copy -->
    <div class="hs__content wrap" :style="contentStyle">
      <p class="hs__eyebrow"><span class="hs__dot" /> Medmatics Prisons Initiative · Nigeria</p>
      <h1 class="hs__title">
        <span class="ln"><span>Their circumstances</span></span>
        <span class="ln"><span>do not define</span></span>
        <span class="ln"><span>their <span class="hs__rot" :aria-label="slides[Math.max(cur, 0)].word">
          <em v-for="(s, i) in slides" :key="s.word" aria-hidden="true" :class="{ on: i === Math.max(cur, 0), past: i === base && i !== cur }">{{ s.word }}</em>
        </span></span></span>
      </h1>

      <div class="hs__row">
        <p class="hs__lead">
          We support, empower and restore hope to children and young people in correctional facilities in Nigeria — through outreach, education, advocacy and community.
        </p>
        <div class="hs__btns">
          <router-link to="/get-involved#give" class="btn btn--orange">Support our work <Icon /></router-link>
          <router-link to="/our-work" class="btn btn--glass">See what we do</router-link>
        </div>
      </div>
    </div>

    <div class="hs__badge" aria-hidden="true">
      <svg viewBox="0 0 200 200" class="hs__ring">
        <defs><path id="hsCirc" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text><textPath href="#hsCirc" textLength="486" lengthAdjust="spacing">Every young life deserves another chance · </textPath></text>
      </svg>
      <div class="hs__badge-mark"><LogoMark mono="#ffffff" :stroke="22" /></div>
    </div>

    <!-- slide controls -->
    <div class="hs__nav wrap" :style="{ opacity: 1 - sy * 2 }">
      <button
        v-for="(s, i) in slides" :key="s.word" class="hs__tab" :class="{ on: i === cur }"
        :aria-label="`Show slide ${i + 1}: ${s.caption}`" :aria-current="i === cur" @click="go(i)"
      >
        <span class="hs__bar"><i v-if="i === cur" :key="cur" @animationend="next" /></span>
        <span class="hs__tab-txt"><b>{{ pad(i) }}</b> {{ s.caption }}<small>{{ s.place }}</small></span>
      </button>
      <span class="hs__scroll">Scroll <i /></span>
    </div>
  </section>
</template>

<style scoped>
.hs { position: relative; height: 100vh; height: 100svh; min-height: 680px; overflow: hidden; background: var(--navy-900); color: #fff; display: flex; flex-direction: column; justify-content: flex-end; isolation: isolate; }

/* ---------- media ---------- */
.hs__media { position: absolute; inset: -40px; z-index: -3; will-change: transform; }
.hs__base, .hs__strips { position: absolute; inset: 0; }
.hs__base img { width: 100%; height: 100%; object-fit: cover; }
.hs__strip { position: absolute; top: 0; bottom: 0; left: calc(100% / var(--n) * var(--i)); width: calc(100% / var(--n) + 1px); overflow: hidden; }
.hs__layer {
  position: absolute; top: 0; bottom: 0;
  width: calc(100% * var(--n) - var(--n) * 1px); left: calc(-100% * var(--i) + var(--i) * 1px);
  transform: translateY(102%);
  animation: rise 1.25s var(--ease-in-out) forwards;
  animation-delay: calc(var(--o) * 70ms);
}
.hs__strip:nth-child(even) .hs__layer { transform: translateY(-102%); }
.hs__layer img { width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 50%; animation: kb var(--interval) linear forwards; }
@keyframes rise { to { transform: translateY(0); } }
@keyframes kb { from { transform: scale(1.14); } to { transform: scale(1); } }

.hs__shade { position: absolute; inset: 0; z-index: -2; background:
  linear-gradient(180deg, rgba(5,36,69,.55) 0%, rgba(5,36,69,.05) 28%, rgba(5,36,69,.25) 55%, rgba(5,36,69,.92) 100%),
  linear-gradient(90deg, rgba(5,36,69,.7) 0%, rgba(5,36,69,0) 65%); }
/* faint vertical guide lines echoing the bars */
.hs__lines { position: absolute; inset: 0; z-index: -1; display: flex; justify-content: space-evenly; pointer-events: none; }
.hs__lines i { width: 1px; background: rgba(255,255,255,.07); transform: scaleY(0); transform-origin: top; transition: transform 1.6s var(--ease-in-out); }
.hs.is-in .hs__lines i { transform: scaleY(1); }

/* ---------- copy ---------- */
.hs__content { position: relative; padding-bottom: 40px; will-change: transform, opacity; }
.hs__eyebrow { display: inline-flex; align-items: center; gap: 12px; font-size: 12px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: rgba(255,255,255,.85); margin: 0 0 26px; opacity: 0; transform: translateY(20px); transition: all 1s var(--ease) .1s; }
.hs__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--orange); box-shadow: 0 0 0 0 rgba(241,90,36,.6); animation: pulse 2.4s infinite; }
@keyframes pulse { 70% { box-shadow: 0 0 0 12px rgba(241,90,36,0); } 100% { box-shadow: 0 0 0 0 rgba(241,90,36,0); } }

.hs__title { font-size: clamp(50px, 8.4vw, 140px); line-height: .98; letter-spacing: -.035em; max-width: 12ch; margin: 0; }
.hs__title .ln { display: block; overflow: hidden; padding-bottom: .1em; margin-bottom: -.1em; }
.hs__title .ln > span { display: inline-block; transform: translateY(110%); transition: transform 1.3s var(--ease); }
.hs__title .ln:nth-child(2) > span { transition-delay: .1s; }
.hs__title .ln:nth-child(3) > span { transition-delay: .2s; }
.hs.is-in .hs__title .ln > span, .hs.is-in .hs__eyebrow { transform: none; opacity: 1; }

.hs__rot { display: inline-grid; vertical-align: top; overflow: hidden; padding: 0 .08em .12em 0; margin-bottom: -.12em; }
.hs__rot em { grid-area: 1 / 1; color: var(--orange); font-weight: 300; transform: translateY(125%); opacity: 0; transition: none; }
.hs__rot em.on { transform: none; opacity: 1; transition: transform 1.1s var(--ease-in-out) .25s, opacity .4s .25s; }
.hs__rot em.past { transform: translateY(-125%); opacity: 0; transition: transform 1.1s var(--ease-in-out), opacity .6s .3s; }

.hs__row { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; flex-wrap: wrap; margin-top: 40px; opacity: 0; transform: translateY(24px); transition: all 1.1s var(--ease) .55s; }
.hs.is-in .hs__row { opacity: 1; transform: none; }
.hs__lead { margin: 0; max-width: 44ch; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.6; color: rgba(255,255,255,.82); }
.hs__btns { display: flex; gap: 12px; flex-wrap: wrap; }
.btn--glass { --bg: rgba(255,255,255,.1); --fg: #fff; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.3); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.btn--glass::before { background: #fff; }
.btn--glass:hover { --fg: var(--navy-900); }

/* ---------- badge ---------- */
.hs__badge { position: absolute; right: max(var(--gutter), calc((100vw - var(--wrap)) / 2 + var(--gutter))); top: 22%; width: 150px; height: 150px; display: grid; place-items: center; border-radius: 50%; background: rgba(5,36,69,.35); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); opacity: 0; transform: scale(.6) rotate(-40deg); transition: all 1.3s var(--ease) .8s; }
.hs.is-in .hs__badge { opacity: 1; transform: none; }
.hs__ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: spin 24s linear infinite; }
.hs__ring text { font-family: var(--f-body); font-size: 13px; font-weight: 700; text-transform: uppercase; fill: rgba(255,255,255,.9); }
.hs__badge-mark { width: 48px; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ---------- slide nav ---------- */
.hs__nav { position: relative; display: grid; grid-template-columns: repeat(4, 1fr) auto; gap: 24px; padding-top: 24px; padding-bottom: 34px; opacity: 0; transition: opacity 1s .9s; }
.hs.is-in .hs__nav { opacity: 1; }
.hs__tab { text-align: left; color: rgba(255,255,255,.55); transition: color .4s; }
.hs__tab:hover, .hs__tab.on { color: #fff; }
.hs__bar { display: block; height: 2px; background: rgba(255,255,255,.22); overflow: hidden; margin-bottom: 14px; }
.hs__bar i { display: block; height: 100%; background: var(--orange); transform-origin: left; animation: fill var(--interval) linear forwards; }
@keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.hs__tab-txt { display: block; font-size: 14px; font-weight: 600; line-height: 1.35; }
.hs__tab-txt b { font-family: var(--f-display); font-style: italic; font-weight: 400; color: var(--orange); margin-right: 6px; }
.hs__tab-txt small { display: block; font-size: 12px; font-weight: 500; opacity: .65; margin-top: 3px; }
.hs__scroll { align-self: end; display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 10px; letter-spacing: .3em; text-transform: uppercase; color: rgba(255,255,255,.7); writing-mode: vertical-rl; }
.hs__scroll i { width: 1px; height: 46px; background: rgba(255,255,255,.25); position: relative; overflow: hidden; }
.hs__scroll i::after { content: ''; position: absolute; inset: 0; background: #fff; animation: drop 2s var(--ease-in-out) infinite; }
@keyframes drop { from { transform: translateY(-100%); } to { transform: translateY(100%); } }

@media (max-width: 1000px) {
  .hs__badge { width: 116px; height: 116px; top: 16%; }
  .hs__badge-mark { width: 38px; }
  .hs__nav { grid-template-columns: repeat(4, 1fr); }
  .hs__scroll { display: none; }
  .hs__tab-txt small { display: none; }
}
@media (max-width: 640px) {
  .hs { min-height: 620px; }
  .hs__badge { display: none; }
  .hs__tab-txt { font-size: 0; }
  .hs__tab-txt b { font-size: 14px; }
  .hs__tab.on .hs__tab-txt { font-size: 12px; white-space: nowrap; }
  .hs__nav { gap: 12px; }
  .hs__row { margin-top: 28px; gap: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .hs__layer { transform: none !important; animation: none; }
  .hs__layer img, .hs__ring, .hs__dot, .hs__scroll i::after { animation: none; }
  .hs__bar i { animation: none; transform: scaleX(1); }
}
</style>
