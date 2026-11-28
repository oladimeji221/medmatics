<script setup>
// Bank-transfer details with one-tap copy for each field.
import { ref } from 'vue'
import Icon from './Icon.vue'
import { bank, contact } from '../data'

defineProps({ compact: Boolean })

const copied = ref('')
let timer
async function copy(key, value) {
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    const t = document.createElement('textarea')
    t.value = value
    t.setAttribute('readonly', '')
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.appendChild(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  }
  copied.value = key
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = ''), 2200)
}

const rows = [
  { key: 'number', label: 'Account number', value: bank.accountNumber, big: true },
  { key: 'name', label: 'Account name', value: bank.accountName },
  { key: 'bank', label: 'Bank', value: bank.bankName },
]
const allText = `Account name: ${bank.accountName}\nAccount number: ${bank.accountNumber}\nBank: ${bank.bankName}`
const confirmMsg = encodeURIComponent('Hello Medmatics Prisons Initiative, I have just made a donation by bank transfer. Name: \nAmount: \nDate: ')
</script>

<template>
  <div class="bk" :class="{ 'bk--compact': compact }">
    <div class="bk__top">
      <span class="bk__chip"><Icon name="heart" /> Donate by bank transfer</span>
      <button class="bk__all" type="button" @click="copy('all', allText)">
        {{ copied === 'all' ? 'Copied ✓' : 'Copy all' }}
      </button>
    </div>

    <dl class="bk__rows">
      <div v-for="r in rows" :key="r.key" class="bk__row" :class="{ 'bk__row--big': r.big }">
        <dt>{{ r.label }}</dt>
        <dd>
          <span class="bk__val">{{ r.value }}</span>
          <button type="button" class="bk__copy" :class="{ on: copied === r.key }" :aria-label="`Copy ${r.label.toLowerCase()}`" @click="copy(r.key, r.value)">
            <span>{{ copied === r.key ? 'Copied' : 'Copy' }}</span>
          </button>
        </dd>
      </div>
    </dl>

    <p class="bk__note">
      Made a transfer? <a :href="`${contact.whatsapp}?text=${confirmMsg}`" target="_blank" rel="noopener">Let us know on WhatsApp</a> so we can thank you and confirm receipt.
    </p>
    <span class="bk__live" role="status" aria-live="polite">{{ copied ? 'Copied to clipboard' : '' }}</span>
  </div>
</template>

<style scoped>
.bk { position: relative; background: #fff; color: var(--ink); border-radius: 8px; padding: clamp(26px, 3vw, 40px); box-shadow: 0 40px 80px -40px rgba(0,0,0,.45); overflow: hidden; }
.bk::before { content: ''; position: absolute; left: 0; top: 0; right: 0; height: 5px; background: var(--orange); }
.bk__top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 22px; }
.bk__chip { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--navy); }
.bk__chip svg { width: 16px; height: 16px; color: var(--orange); }
.bk__all { white-space: nowrap; flex-shrink: 0; font-size: 13px; font-weight: 700; color: var(--navy); padding: 8px 14px; border-radius: 100px; background: var(--paper); transition: background .3s; }
.bk__all:hover { background: var(--paper-2); }
.bk__rows { margin: 0; display: grid; gap: 2px; }
.bk__row { display: grid; gap: 4px; padding: 16px 0; border-top: 1px solid var(--line); }
.bk__row dt { font-size: 12px; font-weight: 600; color: var(--muted); letter-spacing: .04em; }
.bk__row dd { margin: 0; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.bk__val { font-weight: 700; font-size: 18px; letter-spacing: -.01em; }
.bk__row--big .bk__val { font-size: clamp(28px, 3.4vw, 40px); font-weight: 800; letter-spacing: .04em; color: var(--navy); font-variant-numeric: tabular-nums; }
.bk__copy { flex-shrink: 0; min-width: 76px; padding: 9px 14px; border-radius: 100px; font-size: 13px; font-weight: 700; color: var(--navy); box-shadow: inset 0 0 0 1.5px var(--line); transition: all .3s var(--ease); }
.bk__copy:hover { box-shadow: inset 0 0 0 1.5px var(--navy); }
.bk__copy.on { background: var(--orange); color: #fff; box-shadow: none; }
.bk__note { margin: 18px 0 0; font-size: 14px; color: var(--ink-2); }
.bk__note a { color: var(--navy); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.bk__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.bk--compact { padding: 24px; box-shadow: none; }
.bk--compact .bk__row--big .bk__val { font-size: 26px; }
</style>
