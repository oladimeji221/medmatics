<script setup>
import LogoMark from './LogoMark.vue'
defineProps({ crumb: String, eyebrow: String, lines: Array, lead: String })
</script>

<template>
  <section class="page-hero">
    <div class="page-hero__mark"><LogoMark draw :stroke="8" /></div>
    <div class="wrap">
      <div class="crumbs" v-reveal:fade><router-link to="/">Home</router-link> &nbsp;/&nbsp; {{ crumb }}</div>
      <p class="eyebrow" v-reveal:fade="100">{{ eyebrow }}</p>
      <h1 class="lines" v-reveal:fade>
        <span v-for="(l, i) in lines" :key="i" class="ln"><span v-html="l" /></span>
      </h1>
      <p v-if="lead" class="lead" v-reveal="300">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
