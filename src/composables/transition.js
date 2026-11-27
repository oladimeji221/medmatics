import { ref } from 'vue'

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// state: 'idle' | 'in' (panels covering) | 'out' (panels leaving)
const state = ref('idle')
const active = ref(false)

export const transition = {
  state,
  active,
  async cover() {
    if (reduce()) return
    active.value = true
    state.value = 'in'
    await wait(620)
  },
  async reveal() {
    state.value = 'out'
    await wait(700)
    state.value = 'idle'
    active.value = false
  },
}
