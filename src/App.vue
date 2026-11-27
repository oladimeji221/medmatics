<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import Preloader from './components/Preloader.vue'
import PageTransition from './components/PageTransition.vue'
</script>

<template>
  <Preloader />
  <PageTransition />
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <router-view v-slot="{ Component, route }">
      <component :is="Component" :key="route.path" />
    </router-view>
  </main>
  <SiteFooter />
</template>

<style>
.skip { position: fixed; left: 16px; top: -60px; z-index: 10000; background: var(--orange); color: #fff; padding: 10px 16px; border-radius: 4px; transition: top .3s; }
.skip:focus { top: 16px; }
</style>
