<script setup>
defineProps({ items: Array, reverse: Boolean })
</script>

<template>
  <div class="mq" :class="{ 'mq--rev': reverse }" aria-hidden="true">
    <div class="mq__track">
      <template v-for="k in 2" :key="k">
        <span v-for="(t, i) in items" :key="`${k}-${i}`" class="mq__item">
          <span :class="{ it: i % 2 }">{{ t }}</span>
          <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="3" /></svg>
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.mq { overflow: hidden; padding: 30px 0; border-block: 1px solid var(--line); white-space: nowrap; }
.mq__track { display: inline-flex; animation: mq 42s linear infinite; }
.mq--rev .mq__track { animation-direction: reverse; }
.mq:hover .mq__track { animation-play-state: paused; }
.mq__item { display: inline-flex; align-items: center; gap: 40px; padding-right: 40px; font-family: var(--f-display); font-size: clamp(28px, 4vw, 58px); letter-spacing: -.03em; font-weight: 800; line-height: 1; }
.mq__item svg { width: 22px; height: 22px; color: var(--orange); flex-shrink: 0; }
@keyframes mq { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .mq__track { animation: none; } }
</style>
