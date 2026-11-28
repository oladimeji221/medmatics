<script setup>
import PageHero from '../components/PageHero.vue'
import Icon from '../components/Icon.vue'
import WhatsAppForm from '../components/WhatsAppForm.vue'
import BankCard from '../components/BankCard.vue'
import { contact } from '../data'
</script>

<template>
  <div>
    <PageHero
      crumb="Contact"
      eyebrow="Contact"
      :lines="['Let’s talk about', 'what we can do', '<em>together.</em>']"
      lead="Questions, ideas, offers of help or partnership enquiries — we would love to hear from you."
    />
    <section class="section section--tight" style="padding-top: 0">
      <div class="wrap contact">
        <aside class="contact__side">
          <a :href="`tel:${contact.tel}`" class="cc" v-reveal>
            <span class="cc__i"><Icon name="phone" /></span>
            <span><small>Call us</small><strong>{{ contact.phone }}</strong></span>
            <Icon name="arrow-up-right" class="cc__go" />
          </a>
          <a :href="contact.whatsapp" target="_blank" rel="noopener" class="cc" v-reveal="80">
            <span class="cc__i"><Icon name="whatsapp" /></span>
            <span><small>Message us</small><strong>WhatsApp</strong></span>
            <Icon name="arrow-up-right" class="cc__go" />
          </a>
          <div class="cc cc--static" v-reveal="160">
            <span class="cc__i"><Icon name="pin" /></span>
            <span><small>Where we work</small><strong>Correctional facilities across Nigeria</strong></span>
          </div>
          <div v-reveal="220"><BankCard compact /></div>
        </aside>
        <div class="contact__form" v-reveal="120">
          <h2 class="h3">Send us a message</h2>
          <WhatsAppForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact { display: grid; grid-template-columns: 1fr 1.5fr; gap: clamp(40px, 6vw, 100px); align-items: start; }
.contact__side { display: grid; gap: 14px; position: sticky; top: 110px; }
.cc { display: flex; align-items: center; gap: 20px; padding: 26px; background: #fff; border-radius: 4px; transition: transform .5s var(--ease), background .5s, color .5s; }
.cc:not(.cc--static):hover { background: var(--navy); color: #fff; transform: translateX(8px); }
.cc__i { width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%; background: var(--paper); color: var(--orange); display: grid; place-items: center; }
.cc__i svg { width: 22px; height: 22px; }
.cc small { display: block; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); font-weight: 700; transition: color .5s; }
.cc:hover small { color: inherit; opacity: .7; }
.cc strong { font-family: var(--f-display); font-weight: 700; font-size: 18px; letter-spacing: -.01em; }
.cc__go { width: 20px; height: 20px; margin-left: auto; flex-shrink: 0; }
.contact__form { background: #fff; padding: clamp(30px, 5vw, 60px); border-radius: 4px; }
.contact__form h2 { margin-bottom: 36px; }
@media (max-width: 900px) { .contact { grid-template-columns: 1fr; } .contact__side { position: static; } }
</style>
