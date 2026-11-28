<script setup>
import PageHero from '../components/PageHero.vue'
import Icon from '../components/Icon.vue'
import BankCard from '../components/BankCard.vue'
import { photos, contact } from '../data'

const giveMsg = encodeURIComponent('Hello Medmatics Prisons Initiative, I would like to support your work. Can we talk about giving?')
const partnerMsg = encodeURIComponent('Hello Medmatics Prisons Initiative, I represent an organisation and would like to explore a partnership.')

const supports = [
  { t: 'Essential supplies', d: 'Food, toiletries, clothing and other items facilities request for the young people in their care.' },
  { t: 'Learning materials', d: 'Books, stationery and resources that help young people keep learning while in custody.' },
  { t: 'Outreach visits', d: 'Transport and logistics that get our volunteers through the gate, visit after visit.' },
  { t: 'Special-day programmes', d: 'Celebrations and events that tell young people they are seen and valued.' },
]

const roles = [
  { t: 'Outreach volunteer', d: 'Join visits, help run sessions and support the team on the ground.' },
  { t: 'Mentor or educator', d: 'Share your knowledge, career story or teaching skills with young people.' },
  { t: 'Creative & media', d: 'Photography, writing, design and social media that tell this story well.' },
  { t: 'Logistics & fundraising', d: 'Organise supplies, plan events and help raise the resources we need.' },
]
</script>

<template>
  <div>
    <PageHero
      crumb="Get involved"
      eyebrow="Get involved"
      :lines="['Every hand', 'opens the gate', '<em>a little wider.</em>']"
      lead="Give, volunteer or partner with us. Whatever you bring, it helps a young person in custody hold on to hope."
    >
      <div class="jump" v-reveal="400">
        <a href="#give" class="btn">Give <Icon /></a>
        <a href="#volunteer" class="btn btn--ghost">Volunteer</a>
        <a href="#partner" class="btn btn--ghost">Partner</a>
      </div>
    </PageHero>

    <!-- GIVE -->
    <section id="give" class="section navy give">
      <div class="wrap give__grid">
        <div class="give__intro">
          <p class="eyebrow" v-reveal>01 — Give</p>
          <h2 class="lines" v-reveal:fade><span class="ln"><span>Your gift goes</span></span><span class="ln"><span><em>through the gate.</em></span></span></h2>
          <p class="lead" v-reveal="100" style="margin-top: 28px">Every donation is put to work for children and young people in correctional facilities. Give directly by bank transfer — any amount makes a difference.</p>
        </div>
        <div class="give__card" v-reveal="150">
          <BankCard />
          <p class="give__alt">Prefer to talk first, or give in kind (food, toiletries, books)? <a :href="`${contact.whatsapp}?text=${giveMsg}`" target="_blank" rel="noopener">Message us</a> or call <a :href="`tel:${contact.tel}`">{{ contact.phone }}</a>.</p>
        </div>
        <div class="give__uses">
          <p class="give__uses-h" v-reveal>What your gift supports</p>
          <ul class="give__list">
            <li v-for="(s, i) in supports" :key="s.t" v-reveal="i * 80">
              <span>0{{ i + 1 }}</span>
              <div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- VOLUNTEER -->
    <section id="volunteer" class="section vol">
      <div class="wrap">
        <div class="vol__head">
          <div>
            <p class="eyebrow" v-reveal>02 — Volunteer</p>
            <h2 class="lines" v-reveal:fade><span class="ln"><span>Bring your time.</span></span><span class="ln"><span>Bring <em>yourself.</em></span></span></h2>
          </div>
          <div class="media vol__img" v-reveal:clip><img :src="photos.juvenileTeam" alt="Medmatics volunteers outside a Juvenile Correctional Institution" loading="lazy" /></div>
        </div>
        <div class="roles">
          <article v-for="(r, i) in roles" :key="r.t" class="role" v-reveal="i * 80">
            <span class="role__n">0{{ i + 1 }}</span>
            <h3>{{ r.t }}</h3>
            <p>{{ r.d }}</p>
          </article>
        </div>
        <div class="vol__cta" v-reveal>
          <div>
            <h3 class="h3">Ready to join us?</h3>
            <p>Complete our short volunteer application — about 3 minutes. We’ll be in touch about next steps, training and upcoming visits.</p>
          </div>
          <router-link to="/volunteer" class="btn btn--orange">Apply to volunteer <Icon /></router-link>
        </div>
      </div>
    </section>

    <!-- PARTNER -->
    <section id="partner" class="section dark partner">
      <div class="wrap grid-2">
        <div class="media partner__img" v-reveal:clip><img :src="photos.stakeholderMeeting" alt="Medmatics team meeting with an official in an office" loading="lazy" /></div>
        <div>
          <p class="eyebrow" v-reveal>03 — Partner</p>
          <h2 class="lines" v-reveal:fade><span class="ln"><span>Multiply the</span></span><span class="ln"><span><em>impact.</em></span></span></h2>
          <p class="lead" v-reveal="100" style="margin-top: 28px">We welcome partnerships with NGOs, faith communities, schools, businesses and public institutions that share our commitment to young people in custody — through funding, in-kind support, expertise or joint programmes.</p>
          <a :href="`${contact.whatsapp}?text=${partnerMsg}`" target="_blank" rel="noopener" class="btn btn--orange" v-reveal="160" style="margin-top: 40px">Start a conversation <Icon /></a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.jump { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 44px; }
section[id] { scroll-margin-top: 0; }
.give__grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-areas: "intro card" "uses card"; gap: 0 clamp(40px, 6vw, 100px); align-items: start; }
.give__intro { grid-area: intro; }
.give__card { grid-area: card; }
.give__uses { grid-area: uses; }
.give__uses-h { margin: 44px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #ffb08f; }
.give__card { position: sticky; top: 110px; }
.give__alt { margin: 20px 4px 0; font-size: 14px; color: rgba(255,255,255,.75); }
.give__alt a { color: #fff; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.give__list { list-style: none; margin: 18px 0 0; padding: 0; border-top: 1px solid var(--line-light); }
.give__list li { display: grid; grid-template-columns: 48px 1fr; gap: 14px; padding: 22px 0; border-bottom: 1px solid var(--line-light); }
.give__list li > span { font-family: var(--f-display); font-weight: 700; color: #ffb08f; font-size: 15px; padding-top: 3px; }
.give__list h3 { font-size: 20px; margin-bottom: 6px; }
.give__list p { margin: 0; color: rgba(255,255,255,.72); font-size: 15px; }

.vol__head { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: end; margin-bottom: 70px; }
.vol__img { aspect-ratio: 16 / 10; }
.roles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.role { padding: 34px 28px; background: #fff; border-radius: 4px; transition: transform .6s var(--ease), box-shadow .6s var(--ease); }
.role:hover { transform: translateY(-8px); box-shadow: 0 30px 50px -30px rgba(5,36,69,.35); }
.role__n { font-family: var(--f-display); color: var(--orange); }
.role h3 { font-size: 24px; margin: 30px 0 12px; }
.role p { margin: 0; color: var(--ink-2); font-size: 15px; }
.vol__cta { display: flex; align-items: center; justify-content: space-between; gap: 30px; flex-wrap: wrap; margin-top: clamp(50px, 6vw, 80px); padding: clamp(28px, 4vw, 48px); border-radius: 8px; background: var(--navy); color: #fff; }
.vol__cta p { margin: 10px 0 0; color: rgba(255,255,255,.78); max-width: 56ch; }

.partner__img { aspect-ratio: 16 / 10; }

@media (max-width: 1000px) {
  .roles { grid-template-columns: 1fr 1fr; }
  .vol__head { grid-template-columns: 1fr; gap: 36px; }
  .give__grid { grid-template-columns: 1fr; grid-template-areas: "intro" "card" "uses"; }
  .give__card { position: static; margin-top: 40px; }
}
@media (max-width: 560px) { .roles { grid-template-columns: 1fr; } }
</style>
