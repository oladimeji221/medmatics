<script setup>
// "Orbit" hero.
// Real photos sit on a 3D ring that slowly turns around a large centred headline.
// - On load the ring blooms open from the centre.
// - The mouse tilts and rolls the ring.
// - On scroll the ring widens and the camera flies through it, then the stage fades to paper
//   so the next section flows on naturally.
// All per-frame work writes styles directly (no reactive state) to stay smooth.
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import Icon from './Icon.vue'
import { ready } from '../composables/ready'

const files = import.meta.glob('../assets/thumbs/*.jpg', { eager: true, import: 'default' })
const pick = (n) => files[`../assets/thumbs/${n}.jpg`]
const photos = [
  'team-duo', 'abeokuta-handover', 'mentoring-session', 'team-celebration', 'juvenile-team',
  'signing', 'oregun-visit', 'session-wave', 'donations', 'volunteers-group',
  'chapel', 'stakeholder-meeting', 'outreach-team', 'abeokuta-visit',
].map(pick)
const N = photos.length

const root = ref(null)
const stage = ref(null)
const ring = ref(null)
const copy = ref(null)
const foot = ref(null)
const cards = ref([])
const shades = ref([])
const entered = ref(false)

const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 4)

let raf = 0, last = 0, introStart = 0, visible = true
let angle = 0, tilt = -13, tTilt = -13, roll = 0, tRoll = 0, shiftX = 0, tShiftX = 0
let R = 600, cw = 200
const step = 360 / N

function measure() {
  const w = window.innerWidth
  cw = Math.round(clamp(w * 0.13, 104, 220))
  R = (N * cw * 1.38) / (2 * Math.PI)
  root.value && root.value.style.setProperty('--cw', `${cw}px`)
}

function frame(t) {
  raf = 0
  const dt = last ? Math.min(64, t - last) : 16
  last = t

  const intro = introStart ? easeOut(clamp((t - introStart) / 2400)) : 0

  // scroll progress through the pinned section
  const r = root.value.getBoundingClientRect()
  const vh = window.innerHeight
  const p = clamp(-r.top / Math.max(1, r.height - vh))

  // motion
  if (!reduce) angle += dt * 0.0075 * (1 + (1 - intro) * 10)
  tilt += (tTilt - tilt) * 0.05
  roll += (tRoll - roll) * 0.05
  shiftX += (tShiftX - shiftX) * 0.05

  // on scroll: the ring spins on, tilts back and recedes into the distance
  const ease = p * p * (3 - 2 * p)
  const radius = R * (0.15 + 0.85 * intro) * (1 - ease * 0.2)
  const spin = angle + ease * 150
  ring.value.style.transform =
    `translate3d(${shiftX}px, ${vh * (0.1 - ease * 0.32)}px, ${-ease * 700}px) rotateX(${tilt - ease * 24}deg) rotateZ(${roll}deg) rotateY(${spin}deg)`

  const fadeOut = 1 - clamp((p - 0.6) / 0.4) * 0.45
  foot.value.style.opacity = 1 - clamp(p * 2.5)
  for (let i = 0; i < N; i++) {
    const card = cards.value[i]
    if (!card) continue
    const a = i * step
    const appear = clamp(intro * 1.6 - (i / N) * 0.6)
    card.style.transform = `rotateY(${a}deg) translateZ(${radius}px) scale(${0.6 + 0.4 * appear})`
    card.style.opacity = appear * fadeOut
    // darken cards turning away, and cards passing directly behind the text
    const c = Math.cos(((a + spin) % 360) * (Math.PI / 180))
    const back = 0.8 * (1 - (c + 1) / 2)
    const behindText = 0.6 * clamp((c - 0.55) / 0.4) * (1 - ease)
    shades.value[i].style.opacity = Math.max(back, behindText)
  }

  copy.value.style.opacity = 1 - clamp(p * 1.8)
  copy.value.style.transform = `translateY(${-ease * 110}px)`

  if (visible && !reduce) raf = requestAnimationFrame(frame)
}

const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }

function onMove(e) {
  const x = e.clientX / window.innerWidth - 0.5
  const y = e.clientY / window.innerHeight - 0.5
  tTilt = -13 + y * 12
  tRoll = x * -5
  tShiftX = x * -40
}

let io
const begin = () => {
  if (introStart) return
  introStart = performance.now()
  entered.value = true
  kick()
}

onMounted(() => {
  measure()
  window.addEventListener('resize', () => { measure(); kick() })
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('scroll', kick, { passive: true })
  io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
  io.observe(root.value)
  if (ready.value) begin()
  kick()
})
watch(ready, (v) => v && begin())
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('scroll', kick)
  io && io.disconnect()
})
</script>

<template>
  <section ref="root" class="ob" :class="{ 'is-in': entered }" aria-label="Introduction">
    <div ref="stage" class="ob__stage">
      <div class="ob__glow" aria-hidden="true" />
      <div class="ob__orbit-line" aria-hidden="true" />

      <div class="ob__scene" aria-hidden="true">
        <div ref="ring" class="ob__ring">
          <figure v-for="(src, i) in photos" :key="i" :ref="(el) => (cards[i] = el)" class="ob__card">
            <img :src="src" alt="" draggable="false" />
            <span :ref="(el) => (shades[i] = el)" class="ob__shade" />
          </figure>
        </div>
      </div>

      <div class="ob__scrim" aria-hidden="true" />

      <div ref="copy" class="ob__copy">
        <p class="ob__eyebrow"><span class="ob__dot" /><span class="ob__org">Medmatics Prisons Initiative · </span>Nigeria</p>
        <h1 class="ob__title">
          <span class="ln"><span>Every young life</span></span>
          <span class="ln"><span>deserves <em>another</em></span></span>
          <span class="ln"><span><em>chance.</em></span></span>
        </h1>
        <p class="ob__lead">Supporting, empowering and restoring hope to children and young people in correctional facilities across Nigeria.</p>
        <div class="ob__btns">
          <router-link to="/get-involved#give" class="btn btn--orange">Support our work <Icon /></router-link>
          <router-link to="/our-work" class="btn ob__ghost">See what we do</router-link>
        </div>
      </div>

      <div class="ob__foot-wrap" ref="foot"><div class="ob__foot wrap">
        <span class="ob__pillars"><i>01</i> Outreach <i>02</i> Education <i>03</i> Advocacy <i>04</i> Community</span>
        <span class="ob__cue">Scroll to enter <b /></span>
        <span class="ob__place"><Icon name="pin" /> Nigeria</span>
      </div></div>
    </div>
  </section>
</template>

<style scoped>
.ob { position: relative; height: 175vh; background: #041a33; }
.ob__stage {
  --fade: 0;
  position: sticky; top: 0; height: 100vh; height: 100svh; min-height: 640px; overflow: hidden;
  color: #fff; isolation: isolate;
  background: radial-gradient(120% 90% at 50% 45%, #0e5398 0%, #083a6c 38%, #041a33 100%);
  perspective: 1500px; perspective-origin: 50% 42%;
}

.ob__glow { position: absolute; left: 50%; top: 46%; width: 70vmax; height: 70vmax; transform: translate(-50%, -50%); background: radial-gradient(circle, rgba(241,90,36,.16), rgba(241,90,36,0) 60%); z-index: -1; animation: breathe 9s ease-in-out infinite; }
@keyframes breathe { 50% { transform: translate(-50%, -50%) scale(1.12); opacity: .7; } }
.ob__orbit-line { position: absolute; left: 50%; top: 55%; width: 118vw; height: 30vw; transform: translate(-50%, -50%); border: 1px solid rgba(255,255,255,.08); border-radius: 50%; z-index: -1; opacity: 0; transition: opacity 2s 1s; }
.ob.is-in .ob__orbit-line { opacity: 1; }

/* ---------- 3D ring ---------- */
.ob__scene { position: absolute; inset: 0; transform-style: preserve-3d; z-index: 1; pointer-events: none; }
.ob__ring { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d; will-change: transform; }
.ob__card {
  position: absolute; margin: 0;
  width: var(--cw, 200px); height: calc(var(--cw, 200px) * 1.32);
  left: calc(var(--cw, 200px) / -2); top: calc(var(--cw, 200px) * -0.66);
  border-radius: 6px; overflow: hidden; opacity: 0;
  box-shadow: 0 30px 60px -20px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08);
  backface-visibility: visible; will-change: transform, opacity;
}
.ob__card img { width: 100%; height: 100%; object-fit: cover; user-select: none; }
.ob__shade { position: absolute; inset: 0; background: #041a33; opacity: 0; }

/* soft dark pool behind the text so it always reads */
.ob__scrim { position: absolute; inset: 0; z-index: 2; pointer-events: none; background:
  radial-gradient(46% 40% at 50% 47%, rgba(4,26,51,.72) 0%, rgba(4,26,51,.4) 55%, rgba(4,26,51,0) 100%),
  linear-gradient(180deg, rgba(4,26,51,0) 72%, rgba(4,26,51,.85) 100%); }

/* ---------- copy ---------- */
.ob__copy { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 90px var(--gutter) 110px; will-change: transform, opacity; }
.ob__eyebrow { display: inline-flex; align-items: center; gap: 12px; margin: 0 0 28px; font-size: 12px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: rgba(255,255,255,.85); opacity: 0; transform: translateY(16px); transition: all 1s var(--ease) .5s; }
.ob__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--orange); animation: pulse 2.4s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(241,90,36,.6); } 70%, 100% { box-shadow: 0 0 0 12px rgba(241,90,36,0); } }

.ob__title { font-size: clamp(40px, 6.8vw, 108px); line-height: 1; letter-spacing: -.045em; font-weight: 900; }
.ob__title .ln { display: block; overflow: hidden; padding: 0 .06em .1em; margin-bottom: -.1em; }
.ob__title .ln > span { display: inline-block; transform: translateY(115%) rotate(4deg); transform-origin: left bottom; transition: transform 1.4s var(--ease); }
.ob__title .ln:nth-child(1) > span { transition-delay: .55s; }
.ob__title .ln:nth-child(2) > span { transition-delay: .67s; }
.ob__title .ln:nth-child(3) > span { transition-delay: .79s; }
.ob__title em { color: var(--orange); }

.ob__lead { max-width: 46ch; margin: 34px 0 0; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.6; color: rgba(255,255,255,.8); opacity: 0; transform: translateY(16px); transition: all 1s var(--ease) 1.05s; }
.ob__btns { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 36px; opacity: 0; transform: translateY(16px); transition: all 1s var(--ease) 1.2s; }
.ob__ghost { --bg: rgba(255,255,255,.08); --fg: #fff; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.3); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.ob__ghost::before { background: #fff; }
.ob__ghost:hover { --fg: var(--navy-900); }

.ob.is-in .ob__eyebrow, .ob.is-in .ob__lead, .ob.is-in .ob__btns { opacity: 1; transform: none; }
.ob.is-in .ob__title .ln > span { transform: none; }

/* ---------- footer row ---------- */
.ob__foot-wrap { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; }
.ob__foot { position: absolute; left: 0; right: 0; bottom: 30px; margin: 0 auto; z-index: 3; display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; font-size: 13px; color: rgba(255,255,255,.7); opacity: 0; transition: opacity 1.2s 1.5s; }
.ob.is-in .ob__foot { opacity: 1; }
.ob__pillars i { font-style: normal; color: var(--orange); font-size: 11px; margin: 0 4px 0 14px; }
.ob__pillars i:first-child { margin-left: 0; }
.ob__cue { display: flex; flex-direction: column; align-items: center; gap: 12px; font-size: 10px; letter-spacing: .3em; text-transform: uppercase; }
.ob__cue b { width: 1px; height: 44px; background: rgba(255,255,255,.25); position: relative; overflow: hidden; }
.ob__cue b::after { content: ''; position: absolute; inset: 0; background: #fff; animation: drop 2s var(--ease-in-out) infinite; }
@keyframes drop { from { transform: translateY(-100%); } to { transform: translateY(100%); } }
.ob__place { justify-self: end; display: inline-flex; align-items: center; gap: 6px; }
.ob__place svg { width: 15px; height: 15px; color: var(--orange); }

@media (max-width: 900px) {
  .ob__pillars, .ob__place { display: none; }
  .ob__foot { grid-template-columns: 1fr; justify-items: center; }
}
@media (max-width: 600px) {
  .ob { height: 165vh; }
  .ob__copy { padding-bottom: 120px; }
  .ob__org { display: none; }
  .ob__scrim { background: radial-gradient(70% 45% at 50% 47%, rgba(4,26,51,.85) 0%, rgba(4,26,51,.5) 60%, rgba(4,26,51,0) 100%); }
}
@media (prefers-reduced-motion: reduce) {
  .ob { height: auto; }
  .ob__glow, .ob__dot, .ob__cue b::after { animation: none; }
}
</style>
