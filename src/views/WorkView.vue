<script setup>
import { ref, computed } from 'vue'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import Marquee from '../components/Marquee.vue'
import { pillars, photos } from '../data'
import { useScrollProgress } from '../composables/scroll'

const steps = [
  { t: 'Prepare', d: 'We plan each visit with the facility’s leadership, agree on what is needed, and brief our volunteers on safeguarding and conduct.' },
  { t: 'Arrive & connect', d: 'We start by listening. Time with young people — learning names, hearing stories — comes before any programme.' },
  { t: 'Sessions & support', d: 'Mentoring talks, interactive learning and celebrations, alongside the delivery of supplies the facility has asked for.' },
  { t: 'Follow through', d: 'We return. We keep in touch with staff, act on what we heard, and advocate for the needs we have seen.' },
]

const proc = ref(null)
const pp = useScrollProgress(proc, 'through')
const line = computed(() => Math.min(1, Math.max(0, (pp.value - 0.25) / 0.45)))
</script>

<template>
  <div>
    <PageHero
      crumb="Our work"
      eyebrow="Our work"
      :lines="['Outreach, education,', 'advocacy and', '<em>community.</em>']"
      lead="Four connected areas of work, one aim: that every young person in custody is reminded of their worth and supported towards a positive future."
    />

    <section class="section section--tight">
      <div class="wrap">
        <article v-for="(p, i) in pillars" :id="`p-${p.no}`" :key="p.no" class="pillar" :class="{ 'pillar--rev': i % 2 }">
          <div class="pillar__img media" v-reveal:clip><img :src="p.img" :alt="p.title" loading="lazy" /></div>
          <div class="pillar__body">
            <span class="pillar__no" v-reveal>{{ p.no }}</span>
            <h2 class="h2" v-reveal="60">{{ p.title }}</h2>
            <p class="lead" v-reveal="120">{{ p.long }}</p>
            <ul class="pillar__pts">
              <li v-for="(pt, j) in p.points" :key="pt" v-reveal="160 + j * 70">{{ pt }}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <Marquee :items="['Show up', 'Listen', 'Teach', 'Advocate', 'Return']" reverse />

    <section ref="proc" class="section dark proc">
      <div class="wrap">
        <p class="eyebrow" v-reveal>How a visit unfolds</p>
        <h2 class="lines proc__h" v-reveal:fade>
          <span class="ln"><span>Relationship first,</span></span>
          <span class="ln"><span><em>programme second.</em></span></span>
        </h2>
        <div class="proc__track">
          <div class="proc__line"><i :style="{ '--s': line }" /></div>
          <div class="proc__steps">
            <div v-for="(s, i) in steps" :key="s.t" class="proc__step" :class="{ on: line >= i / (steps.length - 1) - 0.02 }">
              <span class="proc__dot" />
              <span class="proc__n">Step 0{{ i + 1 }}</span>
              <h3>{{ s.t }}</h3>
              <p>{{ s.d }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap grid-2">
        <div>
          <p class="eyebrow" v-reveal>Working together</p>
          <h2 class="lines" v-reveal:fade><span class="ln"><span>We work <em>with</em></span></span><span class="ln"><span>the system, for the child.</span></span></h2>
          <p class="lead" v-reveal="100" style="margin-top:30px">Our visits are made in cooperation with correctional authorities and staff. We respect each facility’s rules, protect the privacy of the young people we meet, and bring what has been requested — so that every visit strengthens trust.</p>
        </div>
        <div class="media" style="aspect-ratio: 4/3" v-reveal:clip><img :src="photos.abeokutaHandover2" alt="Medmatics team with correctional officers and partners at the Abeokuta handover" loading="lazy" /></div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.pillar { display: grid; grid-template-columns: 1.05fr 1fr; gap: clamp(40px, 7vw, 110px); align-items: center; padding: clamp(50px, 7vw, 100px) 0; scroll-margin-top: 80px; }
.pillar + .pillar { border-top: 1px solid var(--line); }
.pillar--rev .pillar__img { order: 2; }
.pillar__img { aspect-ratio: 5 / 4; }
.pillar__no { display: block; font-family: var(--f-display); font-size: clamp(54px, 6vw, 92px); line-height: 1; font-weight: 900; letter-spacing: -.05em; color: var(--orange); margin-bottom: 20px; }
.pillar .lead { margin-top: 26px; }
.pillar__pts { list-style: none; padding: 0; margin: 34px 0 0; border-top: 1px solid var(--line); }
.pillar__pts li { position: relative; padding: 16px 0 16px 34px; border-bottom: 1px solid var(--line); font-weight: 500; }
.pillar__pts li::before { content: ''; position: absolute; left: 0; top: 50%; width: 16px; height: 16px; margin-top: -8px; border-radius: 50%; border: 3px solid var(--orange); }

.proc__h { max-width: 16ch; margin-bottom: clamp(60px, 8vw, 110px); }
.proc__track { position: relative; }
.proc__line { position: absolute; left: 0; right: 0; top: 9px; height: 2px; background: var(--line-light); }
.proc__line i { display: block; height: 100%; background: var(--orange); transform-origin: left; transform: scaleX(var(--s)); }
.proc__steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
.proc__step { position: relative; padding-top: 50px; opacity: .35; transition: opacity .6s var(--ease); }
.proc__step.on { opacity: 1; }
.proc__dot { position: absolute; top: 0; left: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--navy-900); border: 2px solid rgba(255,255,255,.4); transition: all .5s var(--ease); }
.proc__step.on .proc__dot { background: var(--orange); border-color: var(--orange); box-shadow: 0 0 0 8px rgba(241,90,36,.18); }
.proc__n { font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: #ffb08f; font-weight: 700; }
.proc__step h3 { margin: 14px 0 14px; color: #fff; }
.proc__step p { color: rgba(233,238,245,.7); font-size: 15px; margin: 0; }

@media (max-width: 900px) {
  .pillar { grid-template-columns: 1fr; }
  .pillar--rev .pillar__img { order: 0; }
  .proc__line { left: 9px; right: auto; top: 0; bottom: 0; width: 2px; height: auto; }
  .proc__line i { width: 100%; height: 100%; transform-origin: top; transform: scaleY(var(--s)); }
  .proc__steps { grid-template-columns: 1fr; gap: 50px; }
  .proc__step { padding: 0 0 0 50px; opacity: 1; }
  .proc__dot { background: var(--orange); border-color: var(--orange); }
}
</style>
