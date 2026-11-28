<script setup>
import PageHero from '../components/PageHero.vue'
import VolunteerForm from '../components/VolunteerForm.vue'
import Icon from '../components/Icon.vue'
import { contact } from '../data'

const expect = [
  { t: 'Apply', d: 'Fill in this short application — it takes about 3 minutes.' },
  { t: 'We get in touch', d: 'A member of our team will contact you to talk about your interests and availability.' },
  { t: 'Checks & orientation', d: 'Because we work with children, we ask for references and take you through our safeguarding code of conduct.' },
  { t: 'Join a visit', d: 'You’ll be paired with experienced volunteers on your first outreach or programme day.' },
]
</script>

<template>
  <div>
    <PageHero
      crumb="Volunteer"
      eyebrow="Volunteer application"
      :lines="['Give your time.', 'Change a <em>story.</em>']"
      lead="Join the volunteers who visit, teach, mentor and stand up for children and young people in correctional facilities across Nigeria."
    />

    <section class="section section--tight" style="padding-top: 0">
      <div class="wrap vol">
        <aside class="vol__side">
          <h2 class="h3" v-reveal>What happens next</h2>
          <ol class="vol__steps">
            <li v-for="(e, i) in expect" :key="e.t" v-reveal="i * 70">
              <span>{{ i + 1 }}</span>
              <div><b>{{ e.t }}</b><p>{{ e.d }}</p></div>
            </li>
          </ol>
          <div class="vol__help" v-reveal>
            <p>Questions before you apply?</p>
            <a :href="contact.whatsapp" target="_blank" rel="noopener"><Icon name="whatsapp" /> Chat with us on WhatsApp</a>
            <a :href="`tel:${contact.tel}`"><Icon name="phone" /> {{ contact.phone }}</a>
          </div>
        </aside>
        <div class="vol__main" v-reveal="100">
          <VolunteerForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vol { display: grid; grid-template-columns: 340px 1fr; gap: clamp(36px, 5vw, 80px); align-items: start; }
.vol__side { position: sticky; top: 110px; }
.vol__steps { list-style: none; margin: 24px 0 0; padding: 0; display: grid; gap: 0; }
.vol__steps li { position: relative; display: grid; grid-template-columns: 34px 1fr; gap: 16px; padding-bottom: 24px; }
.vol__steps li:not(:last-child)::before { content: ''; position: absolute; left: 16px; top: 36px; bottom: 4px; width: 2px; background: var(--paper-2); }
.vol__steps li > span { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: var(--navy); color: #fff; font-size: 14px; font-weight: 800; }
.vol__steps b { display: block; font-size: 16px; margin: 5px 0 4px; }
.vol__steps p { margin: 0; font-size: 14px; color: var(--ink-2); line-height: 1.55; }
.vol__help { margin-top: 10px; padding: 24px; border-radius: 8px; background: var(--paper-2); display: grid; gap: 10px; font-size: 14px; }
.vol__help p { margin: 0; font-weight: 700; }
.vol__help a { display: inline-flex; align-items: center; gap: 10px; font-weight: 600; color: var(--navy); }
.vol__help svg { width: 18px; height: 18px; color: var(--orange); }
@media (max-width: 1000px) {
  .vol { grid-template-columns: 1fr; }
  .vol__side { position: static; order: 2; }
}
</style>
