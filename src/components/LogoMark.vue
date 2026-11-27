<script setup>
// The Medmatics mark, redrawn as SVG strokes so it can be animated.
// draw: animate the strokes drawing in.  spin: slow continuous rotation of the corner arcs.
defineProps({
  draw: { type: Boolean, default: false },
  mono: { type: String, default: '' }, // e.g. '#fff' for a one-colour version
  stroke: { type: Number, default: 20 },
})
</script>

<template>
  <svg class="mark" :class="{ 'mark--draw': draw }" viewBox="-12 -12 360 360" fill="none" :stroke-width="stroke" aria-hidden="true">
    <g :stroke="mono || '#0B4A88'">
      <path pathLength="1" class="s s1" d="M168 0v336" />
      <path pathLength="1" class="s s2" d="M62 78v180" />
      <path pathLength="1" class="s s2" d="M274 78v180" />
      <circle pathLength="1" class="s s3" cx="168" cy="168" r="62" transform="rotate(-90 168 168)" />
      <path pathLength="1" class="s s4" d="M230.2 18.2A62 62 0 0 0 317.8 105.8" />
      <path pathLength="1" class="s s4" d="M18.2 230.2A62 62 0 0 1 105.8 317.8" />
    </g>
    <g :stroke="mono || '#F15A24'">
      <path pathLength="1" class="s s5" d="M105.8 18.2A62 62 0 0 1 18.2 105.8" />
      <path pathLength="1" class="s s5" d="M230.2 317.8A62 62 0 0 1 317.8 230.2" />
    </g>
  </svg>
</template>

<style scoped>
.mark { display: block; width: 100%; height: auto; overflow: visible; }
.mark--draw .s { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.1s cubic-bezier(.65, 0, .35, 1) forwards; }
.mark--draw .s1 { animation-delay: .05s; }
.mark--draw .s2 { animation-delay: .25s; }
.mark--draw .s3 { animation-delay: .45s; animation-duration: 1.3s; }
.mark--draw .s4 { animation-delay: .75s; }
.mark--draw .s5 { animation-delay: .95s; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .mark--draw .s { stroke-dashoffset: 0; animation: none; } }
</style>
