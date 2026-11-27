<script setup>
import PageHero from '../components/PageHero.vue'
import ScrollWords from '../components/ScrollWords.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'
import { photos } from '../data'

const pillars3 = [
  { k: 'Mission', t: 'To support, empower and restore hope to children and young people in correctional facilities in Nigeria, through outreach programmes, educational support, advocacy and community engagement.' },
  { k: 'Vision', t: 'A Nigeria where every young person in custody is treated with dignity, given real opportunity, and supported towards a positive future beyond the gate.' },
  { k: 'Promise', t: 'To keep showing up. Consistently, respectfully and with open hands — reminding young people that their circumstances do not define their potential.' },
]

const values = [
  { t: 'Hope', d: 'We believe change is always possible. Hope is not naïve — it is the first thing a young person needs to imagine a different future.' },
  { t: 'Dignity', d: 'Every child is a person first. We listen, we treat young people with respect, and we protect their privacy and wellbeing.' },
  { t: 'Opportunity', d: 'Potential needs a path. We focus on education, skills and connections that open real doors.' },
  { t: 'Consistency', d: 'One visit is a kindness; a relationship is a lifeline. We return, follow through and build trust over time.' },
  { t: 'Partnership', d: 'We work alongside correctional officers, officials, families and organisations, because no one changes a system alone.' },
]
</script>

<template>
  <div>
    <PageHero
      crumb="About us"
      eyebrow="About us"
      :lines="['A second chance', 'starts with someone', '<em>showing up.</em>']"
      lead="Medmatics Prisons Initiative is a non-governmental organisation committed to supporting, empowering and restoring hope to children and young people in correctional facilities in Nigeria."
    />

    <!-- story -->
    <section class="section section--tight">
      <div class="wrap grid-2 story">
        <div class="story__imgs">
          <div class="media story__a" v-reveal:clip><img :src="photos.outreachTeam" alt="Medmatics volunteers and facility staff standing together outside a building" loading="lazy" /></div>
          <div class="media story__b" v-reveal:clip="200"><img :src="photos.teamDuo" alt="Two Medmatics volunteers" loading="lazy" /></div>
        </div>
        <div>
          <p class="eyebrow" v-reveal>Why we exist</p>
          <h2 class="h2 lines" v-reveal:fade>
            <span class="ln"><span>No child should be</span></span>
            <span class="ln"><span><em>forgotten.</em></span></span>
          </h2>
          <div class="story__text" v-reveal="100">
            <p>Behind the walls of correctional facilities are children and young people with stories, talents and futures still unwritten. Too often, they are out of sight and out of mind — cut off from learning, from encouragement, and from the belief that their lives can still go well.</p>
            <p>Medmatics Prisons Initiative exists to change that. Through outreach programmes, educational support, advocacy and community engagement, we seek to promote dignity, opportunity and positive futures for young people — reminding them that their circumstances do not define their potential.</p>
            <p>Our work is carried by volunteers who give their time to visit, teach, mentor and advocate, and by partners and supporters who make that work possible.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- mission / vision / promise -->
    <section class="section navy mvp">
      <div class="wrap">
        <div class="mvp__grid">
          <article v-for="(p, i) in pillars3" :key="p.k" class="mvp__item" v-reveal="i * 120">
            <span class="mvp__k">0{{ i + 1 }} — {{ p.k }}</span>
            <p>{{ p.t }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- values -->
    <section class="section values">
      <div class="wrap values__grid">
        <div class="values__side">
          <p class="eyebrow" v-reveal>Our values</p>
          <h2 class="lines" v-reveal:fade>
            <span class="ln"><span>What guides</span></span>
            <span class="ln"><span><em>every visit.</em></span></span>
          </h2>
          <div class="media values__img" v-reveal:clip><img :src="photos.mentoringSession" alt="A Medmatics volunteer speaking with young people during a session" loading="lazy" /></div>
        </div>
        <ol class="values__list">
          <li v-for="(v, i) in values" :key="v.t" v-reveal="i * 60">
            <span class="values__n">0{{ i + 1 }}</span>
            <div>
              <h3>{{ v.t }}</h3>
              <p>{{ v.d }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- belief -->
    <section class="section dark">
      <div class="wrap">
        <p class="eyebrow" v-reveal>Our conviction</p>
        <ScrollWords
          text="We believe that every child deserves hope, dignity and the opportunity to build a better future, regardless of the circumstances they find themselves in."
          :highlight="['hope', 'dignity', 'opportunity']"
        />
        <div class="conv__btns" v-reveal>
          <router-link to="/our-work" class="btn btn--orange">See our work <Icon /></router-link>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.story { align-items: start; }
.story__imgs { position: relative; padding-bottom: 120px; }
.story__a { aspect-ratio: 4 / 3; }
.story__b { position: absolute; right: -6%; bottom: 0; width: 42%; aspect-ratio: 3 / 4; border: 8px solid var(--paper); }
.story__text { margin-top: 36px; color: var(--ink-2); }
.story__text p:first-child::first-letter { font-family: var(--f-display); float: left; font-size: 64px; font-weight: 900; line-height: .85; padding: 8px 12px 0 0; color: var(--orange); }

.mvp__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; }
.mvp__item { padding: 10px 40px 10px 0; border-left: 1px solid var(--line-light); padding-left: 40px; }
.mvp__item:first-child { border-left: 0; padding-left: 0; }
.mvp__k { display: block; font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: #ffb08f; font-weight: 700; margin-bottom: 26px; }
.mvp__item p { font-family: var(--f-display); font-size: clamp(18px, 1.6vw, 22px); line-height: 1.45; font-weight: 600; margin: 0; }

.values__grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: clamp(40px, 7vw, 120px); align-items: start; }
.values__side { position: sticky; top: 120px; }
.values__img { aspect-ratio: 5 / 4; margin-top: 44px; }
.values__list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.values__list li { display: grid; grid-template-columns: 70px 1fr; gap: 20px; padding: 40px 0; border-bottom: 1px solid var(--line); transition: padding .6s var(--ease); }
.values__list li:hover { padding-left: 14px; }
.values__n { font-family: var(--f-display); color: var(--orange); font-size: 20px; }
.values__list h3 { font-size: clamp(24px, 2.4vw, 34px); font-weight: 800; margin-bottom: 12px; }
.values__list p { margin: 0; color: var(--ink-2); max-width: 50ch; }

.conv__btns { margin-top: 50px; }

@media (max-width: 900px) {
  .mvp__grid { grid-template-columns: 1fr; gap: 40px; }
  .mvp__item, .mvp__item:first-child { border-left: 0; padding: 0 0 40px; border-bottom: 1px solid var(--line-light); }
  .values__grid { grid-template-columns: 1fr; }
  .values__side { position: static; }
  .story__b { right: 0; }
}
</style>
