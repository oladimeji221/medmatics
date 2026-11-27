<script setup>
import { transition } from '../composables/transition'
import LogoMark from './LogoMark.vue'
const { state } = transition
</script>

<template>
  <div class="pt" :class="`pt--${state}`" aria-hidden="true">
    <div class="pt__p pt__p--o" />
    <div class="pt__p pt__p--n"><div class="pt__mark"><LogoMark mono="#fff" :stroke="22" /></div></div>
  </div>
</template>

<style scoped>
.pt { position: fixed; inset: 0; z-index: 9400; pointer-events: none; }
.pt--idle { visibility: hidden; }
.pt__p { position: absolute; inset: 0; transform: translateY(100%); }
.pt__p--o { background: var(--orange); }
.pt__p--n { background: var(--navy-900); display: grid; place-items: center; }
.pt__mark { width: 64px; opacity: 0; transform: scale(.8) rotate(-30deg); transition: all .6s var(--ease); }
.pt--in { pointer-events: all; }
.pt--in .pt__p { transform: translateY(0); transition: transform .6s var(--ease-in-out); }
.pt--in .pt__p--n { transition-delay: .08s; }
.pt--in .pt__mark { opacity: 1; transform: none; transition-delay: .3s; }
.pt--out .pt__p { transform: translateY(-100%); transition: transform .7s var(--ease-in-out); }
.pt--out .pt__p--o { transition-delay: .1s; }
.pt--out .pt__mark { opacity: 0; transition-duration: .2s; }
</style>
