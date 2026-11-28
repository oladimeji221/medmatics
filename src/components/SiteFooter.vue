<script setup>
import logoWhite from '../assets/brand/logo-white.png'
import LogoMark from './LogoMark.vue'
import Icon from './Icon.vue'
import { contact, bank } from '../data'
const year = new Date().getFullYear()
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="ft dark">
    <div class="ft__mark"><LogoMark mono="#ffffff" :stroke="10" /></div>
    <div class="wrap">
      <div class="ft__top">
        <h2 class="ft__title" v-reveal>Every young life deserves <em class="accent">another&nbsp;chance.</em></h2>
        <div class="ft__cta" v-reveal="120">
          <router-link to="/get-involved" class="btn btn--orange">Get involved <Icon /></router-link>
          <a :href="contact.whatsapp" target="_blank" rel="noopener" class="btn btn--ghost"><Icon name="whatsapp" /> Talk to us</a>
        </div>
      </div>

      <div class="ft__grid">
        <div class="ft__brand">
          <img :src="logoWhite" alt="Medmatics Prisons Initiative" width="1050" height="336" />
          <p>A non-governmental organisation supporting, empowering and restoring hope to children and young people in correctional facilities in Nigeria.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><router-link to="/about">About us</router-link></li>
            <li><router-link to="/our-work">Our work</router-link></li>
            <li><router-link to="/gallery">Gallery</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
          </ul>
        </div>
        <div>
          <h4>Get involved</h4>
          <ul>
            <li><router-link to="/get-involved#give">Donate</router-link></li>
            <li><router-link to="/volunteer">Volunteer</router-link></li>
            <li><router-link to="/get-involved#partner">Partner with us</router-link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a :href="`tel:${contact.tel}`">{{ contact.phone }}</a></li>
            <li><a :href="contact.whatsapp" target="_blank" rel="noopener">WhatsApp</a></li>
            <li class="ft__muted">Working across Nigeria</li>
          </ul>
          <h4 class="ft__h-give">Donate</h4>
          <p class="ft__bank">{{ bank.bankName }}<br /><b>{{ bank.accountNumber }}</b><br />{{ bank.accountName }}</p>
        </div>
      </div>

      <div class="ft__bottom">
        <span>© {{ year }} Medmatics Prisons Initiative. All rights reserved.</span>
        <button class="ft__top-btn" @click="toTop">Back to top <Icon name="arrow-up-right" /></button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft { position: relative; overflow: hidden; padding: clamp(90px, 10vw, 140px) 0 40px; }
.ft__mark { position: absolute; right: -140px; top: -120px; width: 560px; opacity: .05; pointer-events: none; animation: spin 90s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.ft__top { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; flex-wrap: wrap; padding-bottom: clamp(60px, 8vw, 110px); border-bottom: 1px solid var(--line-light); }
.ft__title { font-size: clamp(32px, 5vw, 76px); max-width: 14ch; color: #fff; }
.ft__cta { display: flex; gap: 12px; flex-wrap: wrap; }
.ft__grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; padding: 70px 0; }
.ft__brand img { width: 190px; margin-bottom: 24px; }
.ft__brand p { color: rgba(233,238,245,.6); max-width: 36ch; font-size: 15px; }
.ft h4 { font-size: 12px; letter-spacing: .18em; text-transform: uppercase; color: var(--orange); margin: 0 0 20px; font-weight: 700; }
.ft ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ft ul a { color: rgba(233,238,245,.85); transition: color .3s; }
.ft ul a:hover { color: #fff; }
.ft__muted { color: rgba(233,238,245,.5); }
.ft__h-give { margin-top: 30px !important; }
.ft__bank { margin: 0; font-size: 14px; line-height: 1.6; color: rgba(233,238,245,.75); }
.ft__bank b { color: #fff; font-size: 17px; letter-spacing: .04em; }
.ft__bottom { display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; padding-top: 28px; border-top: 1px solid var(--line-light); font-size: 13px; color: rgba(233,238,245,.5); }
.ft__top-btn { display: inline-flex; align-items: center; gap: 8px; color: rgba(233,238,245,.8); }
.ft__top-btn svg { width: 14px; height: 14px; transform: rotate(-45deg); transition: transform .4s var(--ease); }
.ft__top-btn:hover svg { transform: rotate(-45deg) translateX(3px); }
@media (max-width: 900px) { .ft__grid { grid-template-columns: 1fr 1fr; } .ft__brand { grid-column: 1 / -1; } }
@media (prefers-reduced-motion: reduce) { .ft__mark { animation: none; } }
</style>
