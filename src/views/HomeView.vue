<script setup>
import { ref } from 'vue'
import Icon from '../components/Icon.vue'
import LogoMark from '../components/LogoMark.vue'
import ScrollWords from '../components/ScrollWords.vue'
import PillarList from '../components/PillarList.vue'
import BarsReveal from '../components/BarsReveal.vue'
import Marquee from '../components/Marquee.vue'
import CtaBand from '../components/CtaBand.vue'
import { photos, pillars, places } from '../data'
import HeroSlider from '../components/HeroSlider.vue'

// draggable photo strip
const strip = ref(null)
let drag = null
const down = (e) => { drag = { x: e.pageX, s: strip.value.scrollLeft, moved: false }; strip.value.classList.add('is-drag') }
const moveStrip = (e) => {
  if (!drag) return
  const dx = e.pageX - drag.x
  if (Math.abs(dx) > 4) drag.moved = true
  strip.value.scrollLeft = drag.s - dx
}
const up = () => { drag = null; strip.value && strip.value.classList.remove('is-drag') }
const stripPhotos = [
  { src: photos.abeokutaHandover, cap: 'Abeokuta' },
  { src: photos.teamCelebration, cap: 'Celebration day' },
  { src: photos.signing, cap: 'Programme day' },
  { src: photos.oregunVisit, cap: 'Oregun, Lagos' },
  { src: photos.donations, cap: 'Essentials delivered' },
  { src: photos.sessionWave, cap: 'In session' },
  { src: photos.outreachTeam, cap: 'Outreach team' },
]

const ways = [
  { id: 'give', icon: 'heart', title: 'Give', text: 'Your gift provides essential supplies, learning materials and the outreach visits that keep young people connected to hope.' },
  { id: 'volunteer', icon: 'hand', title: 'Volunteer', text: 'Bring your time and skills. Our volunteers mentor, teach, organise and show up — again and again.' },
  { id: 'partner', icon: 'link', title: 'Partner', text: 'Organisations, faith groups and businesses can multiply impact by partnering with us on programmes and resources.' },
]
</script>

<template>
  <div class="home">
    <HeroSlider />

    <!-- ============ STATEMENT ============ -->
    <section class="section statement">
      <div class="wrap statement__grid">
        <p class="eyebrow" v-reveal>Who we are</p>
        <div>
          <ScrollWords
            text="We go behind the gates of correctional facilities to sit with children and young people — to listen, to teach, to stand up for them, and to remind every one of them that they have not been forgotten."
            :highlight="['listen', 'teach', 'forgotten']"
          />
          <div class="statement__foot" v-reveal>
            <div class="statement__thumb media"><img :src="photos.juvenileTeam" alt="Medmatics team at a Juvenile Correctional Institution" loading="lazy" /></div>
            <p>Medmatics Prisons Initiative is a non-governmental organisation committed to promoting dignity, opportunity and positive futures for young people in custody.</p>
            <router-link to="/about" class="link-arrow">Our story <Icon /></router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ WHAT WE DO ============ -->
    <section class="section section--tight work">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow" v-reveal>What we do</p>
            <h2 class="lines" v-reveal:fade>
              <span class="ln"><span>Four ways we bring</span></span>
              <span class="ln"><span><em>hope</em> through the gate.</span></span>
            </h2>
          </div>
          <router-link to="/our-work" class="link-arrow" v-reveal>Explore our work <Icon /></router-link>
        </div>
        <PillarList :items="pillars" />
      </div>
    </section>

    <!-- ============ BARS ============ -->
    <BarsReveal :img="photos.chapel" />

    <!-- ============ WHERE WE WORK ============ -->
    <section class="section places">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow" v-reveal>Where we've been</p>
            <h2 class="lines" v-reveal:fade>
              <span class="ln"><span>Showing up, facility</span></span>
              <span class="ln"><span>by <em>facility.</em></span></span>
            </h2>
          </div>
          <p class="lead" v-reveal="100">Our volunteers have visited correctional institutions across South-West Nigeria, working alongside the officers and staff who care for young people every day.</p>
        </div>
        <div class="places__grid">
          <article v-for="(pl, i) in places" :key="pl.name" class="place" v-reveal="i * 120">
            <div class="place__img media"><img :src="pl.img" :alt="`Medmatics visit to ${pl.name}`" loading="lazy" /></div>
            <div class="place__meta">
              <span class="place__no">0{{ i + 1 }}</span>
              <div>
                <h3>{{ pl.name }}</h3>
                <p><Icon name="pin" /> {{ pl.place }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <Marquee :items="['Hope', 'Dignity', 'Opportunity', 'Second chances', 'Not forgotten', 'Positive futures']" />

    <!-- ============ BELIEF ============ -->
    <section class="section belief navy">
      <div class="belief__mark"><LogoMark mono="#ffffff" :stroke="6" /></div>
      <div class="wrap grid-2">
        <div class="belief__img media" v-reveal:clip><img :src="photos.teamCelebration" alt="Three Medmatics volunteers in festive garlands during a celebration" loading="lazy" /></div>
        <div>
          <p class="eyebrow" v-reveal>What we believe</p>
          <blockquote class="belief__q" v-reveal="100">
            <span class="belief__qm">“</span>Every child deserves hope, dignity and the opportunity to build a better future — <em>regardless of the circumstances they find themselves in.</em>
          </blockquote>
          <router-link to="/about" class="btn btn--light" v-reveal="200">Read our story <Icon /></router-link>
        </div>
      </div>
    </section>

    <!-- ============ STRIP ============ -->
    <section class="section section--tight strip-sec">
      <div class="wrap head-row">
        <div>
          <p class="eyebrow" v-reveal>From the field</p>
          <h2 class="lines" v-reveal:fade><span class="ln"><span>Moments that <em>matter.</em></span></span></h2>
        </div>
        <router-link to="/gallery" class="link-arrow" v-reveal>View the gallery <Icon /></router-link>
      </div>
      <div ref="strip" class="strip" @mousedown.prevent="down" @mousemove="moveStrip" @mouseup="up" @mouseleave="up">
        <figure v-for="(s, i) in stripPhotos" :key="i" class="strip__item" v-reveal="i * 70">
          <div class="media"><img :src="s.src" :alt="s.cap" loading="lazy" draggable="false" /></div>
          <figcaption><span>0{{ i + 1 }}</span>{{ s.cap }}</figcaption>
        </figure>
      </div>
      <p class="wrap strip__hint">Drag to explore →</p>
    </section>

    <!-- ============ WAYS TO HELP ============ -->
    <section class="section ways">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow" v-reveal>Get involved</p>
            <h2 class="lines" v-reveal:fade>
              <span class="ln"><span>There is a place</span></span>
              <span class="ln"><span>for <em>you</em> in this.</span></span>
            </h2>
          </div>
        </div>
        <div class="ways__grid">
          <router-link v-for="(w, i) in ways" :key="w.id" :to="`/get-involved#${w.id}`" class="way" v-reveal="i * 120">
            <span class="way__icon"><Icon :name="w.icon" /></span>
            <h3>{{ w.title }}</h3>
            <p>{{ w.text }}</p>
            <span class="way__more">Learn more <Icon /></span>
          </router-link>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
/* ---------- shared heads ---------- */
.head-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(44px, 6vw, 80px); }
.head-row h2 { max-width: 16ch; }

/* ---------- statement ---------- */
.statement__grid { display: grid; grid-template-columns: 220px 1fr; gap: 40px; align-items: start; }
.statement__grid > .eyebrow { margin-top: 18px; }
.statement__foot { display: grid; grid-template-columns: 130px 1fr auto; align-items: center; gap: 28px; margin-top: 60px; padding-top: 34px; border-top: 1px solid var(--line); }
.statement__thumb { aspect-ratio: 1; border-radius: 50%; }
.statement__foot p { margin: 0; color: var(--ink-2); max-width: 52ch; }

/* ---------- places ---------- */
.places__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.place { cursor: default; }
.place:nth-child(2) { margin-top: 80px; }
.place__img { aspect-ratio: 4 / 5; }
.place__img img { transition: transform 1.4s var(--ease), filter .8s; filter: saturate(.85); }
.place:hover .place__img img { transform: scale(1.06); filter: saturate(1.05); }
.place__meta { display: flex; gap: 18px; padding-top: 22px; }
.place__no { font-family: var(--f-display); font-style: italic; color: var(--orange); font-size: 18px; padding-top: 4px; }
.place h3 { font-size: 24px; }
.place p { display: flex; align-items: center; gap: 6px; margin: 8px 0 0; font-size: 14px; color: var(--muted); }
.place p svg { width: 15px; height: 15px; color: var(--orange); }

/* ---------- belief ---------- */
.belief { overflow: hidden; }
@keyframes spin { to { transform: rotate(360deg); } }
.belief__mark { position: absolute; left: -200px; bottom: -220px; width: 620px; opacity: .06; animation: spin 120s linear infinite reverse; }
.belief__img { aspect-ratio: 4 / 5; max-height: 720px; }
.belief__q { margin: 0 0 44px; font-family: var(--f-display); font-size: clamp(28px, 3.2vw, 46px); line-height: 1.18; letter-spacing: -.015em; font-weight: 350; position: relative; }
.belief__q em { color: #ffb08f; }
.belief__qm { position: absolute; left: -.55em; top: -.15em; font-size: 2.2em; color: var(--orange); line-height: 1; }

/* ---------- strip ---------- */
.strip { display: flex; gap: 22px; overflow-x: auto; padding: 0 var(--gutter) 10px max(var(--gutter), calc((100vw - var(--wrap)) / 2 + var(--gutter))); scrollbar-width: none; cursor: grab; scroll-snap-type: x proximity; }
.strip::-webkit-scrollbar { display: none; }
.strip.is-drag { cursor: grabbing; scroll-snap-type: none; }
.strip__item { flex: 0 0 auto; margin: 0; scroll-snap-align: start; }
.strip__item .media { height: clamp(300px, 40vw, 480px); }
.strip__item img { width: auto; height: 100%; max-width: none; user-select: none; transition: transform 1.2s var(--ease); }
.strip__item:hover img { transform: scale(1.04); }
.strip__item figcaption { display: flex; gap: 12px; padding-top: 14px; font-size: 14px; font-weight: 500; color: var(--ink-2); }
.strip__item figcaption span { color: var(--orange); font-family: var(--f-display); font-style: italic; }
.strip__hint { margin-top: 24px; font-size: 13px; color: var(--muted); letter-spacing: .06em; }

/* ---------- ways ---------- */
.ways { background: var(--paper-2); }
.ways__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--line); border: 1px solid var(--line); }
.way { position: relative; background: var(--paper-2); padding: 48px 40px 44px; min-height: 380px; display: flex; flex-direction: column; overflow: hidden; isolation: isolate; transition: color .6s var(--ease); }
.way::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--navy); clip-path: circle(0 at 40px 40px); transition: clip-path .9s var(--ease-in-out); }
.way:hover { color: #fff; }
.way:hover::before { clip-path: circle(150% at 40px 40px); }
.way__icon { width: 56px; height: 56px; border-radius: 50%; background: var(--orange); color: #fff; display: grid; place-items: center; margin-bottom: auto; }
.way__icon svg { width: 24px; height: 24px; }
.way h3 { font-size: 40px; margin: 60px 0 16px; }
.way p { color: var(--ink-2); font-size: 16px; transition: color .6s; }
.way:hover p { color: rgba(255,255,255,.78); }
.way__more { display: inline-flex; gap: 10px; align-items: center; font-weight: 600; font-size: 14px; margin-top: 10px; }
.way__more svg { width: 16px; height: 16px; transition: transform .5s var(--ease); }
.way:hover .way__more svg { transform: translateX(6px); }

@media (max-width: 1000px) {
  .statement__grid { grid-template-columns: 1fr; gap: 0; }
  .places__grid, .ways__grid { grid-template-columns: 1fr; }
  .place:nth-child(2) { margin-top: 0; }
  .place__img { aspect-ratio: 16 / 11; }
}
@media (max-width: 600px) {
  .statement__foot { grid-template-columns: 80px 1fr; }
  .statement__foot .link-arrow { grid-column: 1 / -1; justify-self: start; }
  .way { min-height: 320px; padding: 36px 28px; }
}
@media (prefers-reduced-motion: reduce) { .belief__mark { animation: none; } }
</style>
