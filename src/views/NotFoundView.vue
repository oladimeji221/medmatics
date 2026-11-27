<script setup>
import LogoMark from '../components/LogoMark.vue'
import Icon from '../components/Icon.vue'
</script>

<template>
  <section class="nf">
    <div class="nf__mark"><LogoMark draw :stroke="16" /></div>
    <h1>This page is <em class="accent">missing.</em></h1>
    <p class="lead">But no one is beyond finding. Let’s get you back.</p>
    <router-link to="/" class="btn">Back to home <Icon /></router-link>
  </section>
</template>

<style scoped>
.nf { min-height: 90vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 160px var(--gutter) 80px; gap: 26px; }
.nf__mark { width: 120px; }
.nf h1 { font-size: clamp(36px, 5vw, 72px); }
</style>
