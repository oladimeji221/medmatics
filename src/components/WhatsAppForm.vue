<script setup>
// A real, working enquiry form without a server: it composes the message and opens WhatsApp
// (falls back to a phone call link). Swap `send()` for an API/email endpoint later if needed.
import { reactive, ref } from 'vue'
import Icon from './Icon.vue'
import { contact } from '../data'

const props = defineProps({
  topics: { type: Array, default: () => ['General enquiry', 'Giving / donation', 'Volunteering', 'Partnership', 'Media'] },
  topic: { type: String, default: '' },
  intro: { type: String, default: 'Hello Medmatics Prisons Initiative,' },
  submitLabel: { type: String, default: 'Send via WhatsApp' },
})

const f = reactive({ name: '', email: '', topic: props.topic || props.topics[0], message: '' })
const errors = reactive({})
const sent = ref(false)

const validate = () => {
  errors.name = f.name.trim() ? '' : 'Please tell us your name.'
  errors.message = f.message.trim().length > 4 ? '' : 'Please write a short message.'
  errors.email = !f.email || /^\S+@\S+\.\S+$/.test(f.email) ? '' : 'That email doesn’t look right.'
  return !errors.name && !errors.message && !errors.email
}

const send = () => {
  if (!validate()) return
  const text = [props.intro, '', `Name: ${f.name.trim()}`, ...(f.email ? [`Email: ${f.email.trim()}`] : []), `Subject: ${f.topic}`, '', f.message.trim()].join('\n')
  window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  sent.value = true
}
</script>

<template>
  <form class="wf" novalidate @submit.prevent="send">
    <div class="wf__row">
      <label class="wf__f" :class="{ err: errors.name }">
        <span>Your name *</span>
        <input v-model="f.name" type="text" autocomplete="name" placeholder="Full name" />
        <small v-if="errors.name">{{ errors.name }}</small>
      </label>
      <label class="wf__f" :class="{ err: errors.email }">
        <span>Email (optional)</span>
        <input v-model="f.email" type="email" autocomplete="email" placeholder="you@example.com" />
        <small v-if="errors.email">{{ errors.email }}</small>
      </label>
    </div>
    <fieldset class="wf__topics">
      <legend>I'm getting in touch about</legend>
      <label v-for="t in topics" :key="t" class="wf__chip" :class="{ on: f.topic === t }">
        <input v-model="f.topic" type="radio" name="topic" :value="t" class="sr-only" />{{ t }}
      </label>
    </fieldset>
    <label class="wf__f" :class="{ err: errors.message }">
      <span>Message *</span>
      <textarea v-model="f.message" rows="5" placeholder="Tell us a little about how you'd like to help or what you'd like to know." />
      <small v-if="errors.message">{{ errors.message }}</small>
    </label>
    <div class="wf__foot">
      <button type="submit" class="btn btn--orange"><Icon name="whatsapp" /> {{ submitLabel }}</button>
      <p v-if="sent" class="wf__ok" role="status">Thank you — WhatsApp has opened with your message. Just press send.</p>
      <p v-else class="wf__note">Prefer to call? <a :href="`tel:${contact.tel}`">{{ contact.phone }}</a></p>
    </div>
  </form>
</template>

<style scoped>
.wf { display: grid; gap: 26px; }
.wf__row { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
.wf__f { display: grid; gap: 8px; }
.wf__f > span, .wf__topics legend { font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-2); }
.wf input[type=text], .wf input[type=email], .wf textarea { width: 100%; font: inherit; font-size: 17px; color: var(--ink); background: transparent; border: 0; border-bottom: 1.5px solid var(--line); padding: 12px 0; border-radius: 0; transition: border-color .3s; resize: vertical; }
.wf input:focus, .wf textarea:focus { outline: none; border-color: var(--navy); }
.wf__f.err input, .wf__f.err textarea { border-color: var(--orange); }
.wf small { color: var(--orange-600); font-size: 13px; }
.wf__topics { border: 0; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.wf__topics legend { margin-bottom: 14px; padding: 0; }
.wf__chip { padding: 10px 18px; border-radius: 100px; border: 1.5px solid var(--line); font-size: 14px; font-weight: 500; cursor: pointer; transition: all .3s var(--ease); }
.wf__chip:hover { border-color: var(--navy); }
.wf__chip.on { background: var(--navy); border-color: var(--navy); color: #fff; }
.wf__chip:focus-within { outline: 2px solid var(--orange); outline-offset: 2px; }
.wf__foot { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; margin-top: 8px; }
.wf__note, .wf__ok { margin: 0; font-size: 14px; color: var(--muted); }
.wf__note a { color: var(--navy); font-weight: 600; }
.wf__ok { color: var(--navy); font-weight: 600; }
@media (max-width: 640px) { .wf__row { grid-template-columns: 1fr; } }
</style>
