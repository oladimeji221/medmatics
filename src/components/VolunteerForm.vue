<script setup>
// Three-step volunteer application.
// Submission: composes a formatted application and opens WhatsApp to the Medmatics number.
// To send to email / a database later, replace `deliver()` only — the form stays the same.
import { reactive, ref, computed, nextTick } from 'vue'
import Icon from './Icon.vue'
import { contact } from '../data'

const steps = ['About you', 'How you’d like to help', 'Commitment']
const step = ref(0)
const done = ref(false)
const formEl = ref(null)

const areas = [
  'Outreach visits', 'Mentoring & teaching', 'Health & wellbeing', 'Counselling & emotional support',
  'Creative & media', 'Logistics & supplies', 'Fundraising & events', 'Admin & research',
]
const availabilityOpts = ['Weekdays', 'Weekends', 'Evenings', 'Remote / online only']
const frequencyOpts = ['Monthly', 'Every few months', 'For occasional events']
const ageOpts = ['18–24', '25–34', '35–44', '45–54', '55+']
const heardOpts = ['A friend or volunteer', 'Social media', 'Church / mosque / community group', 'School or university', 'An event', 'Other']

const f = reactive({
  name: '', email: '', phone: '', location: '', age: '', occupation: '',
  areas: [], skills: '', availability: [], frequency: '',
  motivation: '', heard: '', over18: false, checks: false, privacy: false,
})
const errors = reactive({})

const rules = [
  () => ({
    name: f.name.trim().length > 1 ? '' : 'Please enter your full name.',
    email: /^\S+@\S+\.\S+$/.test(f.email.trim()) ? '' : 'Please enter a valid email address.',
    phone: f.phone.replace(/[^\d]/g, '').length >= 7 ? '' : 'Please enter a phone or WhatsApp number.',
    location: f.location.trim() ? '' : 'Which city or state are you in?',
    age: f.age ? '' : 'Please choose your age group.',
  }),
  () => ({
    areas: f.areas.length ? '' : 'Choose at least one area.',
    availability: f.availability.length ? '' : 'Tell us when you’re usually available.',
    frequency: f.frequency ? '' : 'How often could you volunteer?',
  }),
  () => ({
    motivation: f.motivation.trim().length >= 20 ? '' : 'Please tell us a little more (a sentence or two).',
    over18: f.over18 ? '' : 'Volunteers must be 18 or older.',
    checks: f.checks ? '' : 'Please confirm you understand our safeguarding checks.',
    privacy: f.privacy ? '' : 'We need your consent to process your application.',
  }),
]

function validate(i) {
  const res = rules[i]()
  Object.assign(errors, res)
  const firstBad = Object.keys(res).find((k) => res[k])
  if (firstBad) {
    nextTick(() => formEl.value?.querySelector(`[data-field="${firstBad}"] input, [data-field="${firstBad}"] textarea, [data-field="${firstBad}"] select, [data-field="${firstBad}"] button`)?.focus())
  }
  return !firstBad
}

function next() {
  if (!validate(step.value)) return
  step.value++
  scrollTop()
}
function back() { step.value--; scrollTop() }
function scrollTop() {
  nextTick(() => {
    const y = formEl.value.getBoundingClientRect().top + window.scrollY - 110
    window.scrollTo({ top: y, behavior: 'smooth' })
  })
}

const toggle = (list, v) => {
  const i = f[list].indexOf(v)
  i >= 0 ? f[list].splice(i, 1) : f[list].push(v)
  errors[list] = ''
}

const message = computed(() =>
  [
    '*Volunteer application — Medmatics Prisons Initiative*',
    '',
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    `Phone: ${f.phone.trim()}`,
    `Location: ${f.location.trim()}`,
    `Age group: ${f.age}`,
    f.occupation.trim() && `Occupation / study: ${f.occupation.trim()}`,
    '',
    `Areas of interest: ${f.areas.join(', ')}`,
    `Availability: ${f.availability.join(', ')}`,
    `Frequency: ${f.frequency}`,
    f.skills.trim() && `Skills & experience: ${f.skills.trim()}`,
    '',
    `Why I want to volunteer: ${f.motivation.trim()}`,
    f.heard && `Heard about Medmatics via: ${f.heard}`,
    '',
    'Confirmed: 18 or older ✓ · Understands safeguarding checks ✓ · Consents to data use ✓',
  ]
    .filter((l) => typeof l === 'string') // drops skipped optional lines, keeps blank spacers
    .join('\n')
)

function deliver() {
  window.open(`${contact.whatsapp}?text=${encodeURIComponent(message.value)}`, '_blank', 'noopener')
}

function submit() {
  if (!validate(2)) return
  deliver()
  done.value = true
  scrollTop()
}

const copied = ref(false)
async function copyApp() {
  try { await navigator.clipboard.writeText(message.value); copied.value = true; setTimeout(() => (copied.value = false), 2200) } catch {}
}
function restart() {
  Object.assign(f, { name: '', email: '', phone: '', location: '', age: '', occupation: '', areas: [], skills: '', availability: [], frequency: '', motivation: '', heard: '', over18: false, checks: false, privacy: false })
  step.value = 0
  done.value = false
}
</script>

<template>
  <div ref="formEl" class="vf">
    <!-- progress -->
    <div v-if="!done" class="vf__progress" aria-hidden="true">
      <div v-for="(s, i) in steps" :key="s" class="vf__pstep" :class="{ on: i === step, past: i < step }">
        <span class="vf__pnum">{{ i < step ? '✓' : i + 1 }}</span>
        <span class="vf__plabel">{{ s }}</span>
      </div>
    </div>
    <p v-if="!done" class="sr-only" aria-live="polite">Step {{ step + 1 }} of 3: {{ steps[step] }}</p>

    <form v-if="!done" novalidate @submit.prevent="step < 2 ? next() : submit()">
      <Transition name="vf-step" mode="out-in">
        <!-- STEP 1 -->
        <fieldset v-if="step === 0" key="s0" class="vf__step">
          <legend class="vf__legend">About you</legend>
          <div class="vf__grid">
            <label class="vf__f vf__f--full" data-field="name" :class="{ err: errors.name }">
              <span>Full name *</span>
              <input v-model="f.name" type="text" autocomplete="name" @input="errors.name = ''" />
              <small v-if="errors.name">{{ errors.name }}</small>
            </label>
            <label class="vf__f" data-field="email" :class="{ err: errors.email }">
              <span>Email address *</span>
              <input v-model="f.email" type="email" autocomplete="email" @input="errors.email = ''" />
              <small v-if="errors.email">{{ errors.email }}</small>
            </label>
            <label class="vf__f" data-field="phone" :class="{ err: errors.phone }">
              <span>Phone / WhatsApp *</span>
              <input v-model="f.phone" type="tel" autocomplete="tel" placeholder="+234 …" @input="errors.phone = ''" />
              <small v-if="errors.phone">{{ errors.phone }}</small>
            </label>
            <label class="vf__f" data-field="location" :class="{ err: errors.location }">
              <span>City / State *</span>
              <input v-model="f.location" type="text" autocomplete="address-level2" placeholder="e.g. Ikeja, Lagos" @input="errors.location = ''" />
              <small v-if="errors.location">{{ errors.location }}</small>
            </label>
            <label class="vf__f" data-field="occupation">
              <span>Occupation or field of study</span>
              <input v-model="f.occupation" type="text" autocomplete="organization-title" placeholder="e.g. Nurse, Teacher, Law student" />
            </label>
            <div class="vf__f vf__f--full" data-field="age" :class="{ err: errors.age }">
              <span id="age-l">Age group *</span>
              <div class="vf__chips" role="radiogroup" aria-labelledby="age-l">
                <button v-for="a in ageOpts" :key="a" type="button" role="radio" :aria-checked="f.age === a" class="vf__chip" :class="{ on: f.age === a }" @click="f.age = a; errors.age = ''">{{ a }}</button>
              </div>
              <small v-if="errors.age">{{ errors.age }}</small>
            </div>
          </div>
        </fieldset>

        <!-- STEP 2 -->
        <fieldset v-else-if="step === 1" key="s1" class="vf__step">
          <legend class="vf__legend">How you’d like to help</legend>
          <div class="vf__f" data-field="areas" :class="{ err: errors.areas }">
            <span id="areas-l">Areas you’re interested in * <em>— choose any</em></span>
            <div class="vf__tiles" role="group" aria-labelledby="areas-l">
              <button v-for="a in areas" :key="a" type="button" role="checkbox" :aria-checked="f.areas.includes(a)" class="vf__tile" :class="{ on: f.areas.includes(a) }" @click="toggle('areas', a)">
                <i>{{ f.areas.includes(a) ? '✓' : '+' }}</i>{{ a }}
              </button>
            </div>
            <small v-if="errors.areas">{{ errors.areas }}</small>
          </div>
          <div class="vf__grid">
            <div class="vf__f" data-field="availability" :class="{ err: errors.availability }">
              <span id="av-l">When are you usually available? *</span>
              <div class="vf__chips" role="group" aria-labelledby="av-l">
                <button v-for="a in availabilityOpts" :key="a" type="button" role="checkbox" :aria-checked="f.availability.includes(a)" class="vf__chip" :class="{ on: f.availability.includes(a) }" @click="toggle('availability', a)">{{ a }}</button>
              </div>
              <small v-if="errors.availability">{{ errors.availability }}</small>
            </div>
            <div class="vf__f" data-field="frequency" :class="{ err: errors.frequency }">
              <span id="fr-l">How often could you volunteer? *</span>
              <div class="vf__chips" role="radiogroup" aria-labelledby="fr-l">
                <button v-for="a in frequencyOpts" :key="a" type="button" role="radio" :aria-checked="f.frequency === a" class="vf__chip" :class="{ on: f.frequency === a }" @click="f.frequency = a; errors.frequency = ''">{{ a }}</button>
              </div>
              <small v-if="errors.frequency">{{ errors.frequency }}</small>
            </div>
          </div>
          <label class="vf__f" data-field="skills">
            <span>Skills, qualifications or experience <em>— optional</em></span>
            <textarea v-model="f.skills" rows="4" placeholder="e.g. teaching, counselling, first aid, photography, previous volunteering…" />
          </label>
        </fieldset>

        <!-- STEP 3 -->
        <fieldset v-else key="s2" class="vf__step">
          <legend class="vf__legend">Commitment</legend>
          <label class="vf__f" data-field="motivation" :class="{ err: errors.motivation }">
            <span>Why would you like to volunteer with Medmatics? *</span>
            <textarea v-model="f.motivation" rows="5" @input="errors.motivation = ''" />
            <small v-if="errors.motivation">{{ errors.motivation }}</small>
          </label>
          <label class="vf__f" data-field="heard">
            <span>How did you hear about us?</span>
            <select v-model="f.heard">
              <option value="">Select an option</option>
              <option v-for="h in heardOpts" :key="h">{{ h }}</option>
            </select>
          </label>
          <div class="vf__checks">
            <label class="vf__check" data-field="over18" :class="{ err: errors.over18 }">
              <input v-model="f.over18" type="checkbox" @change="errors.over18 = ''" />
              <span class="vf__box" /><span>I confirm I am <b>18 years or older</b>.</span>
            </label>
            <small v-if="errors.over18">{{ errors.over18 }}</small>
            <label class="vf__check" data-field="checks" :class="{ err: errors.checks }">
              <input v-model="f.checks" type="checkbox" @change="errors.checks = ''" />
              <span class="vf__box" /><span>I understand that, because volunteers work with children and young people, I may be asked for <b>references and a background check</b>, and to follow Medmatics’ safeguarding code of conduct.</span>
            </label>
            <small v-if="errors.checks">{{ errors.checks }}</small>
            <label class="vf__check" data-field="privacy" :class="{ err: errors.privacy }">
              <input v-model="f.privacy" type="checkbox" @change="errors.privacy = ''" />
              <span class="vf__box" /><span>I agree to Medmatics Prisons Initiative using these details to process my application and contact me about volunteering.</span>
            </label>
            <small v-if="errors.privacy">{{ errors.privacy }}</small>
          </div>
        </fieldset>
      </Transition>

      <div class="vf__nav">
        <button v-if="step > 0" type="button" class="btn btn--ghost" @click="back"><Icon name="chevron-left" /> Back</button>
        <span v-else />
        <button v-if="step < 2" type="submit" class="btn">Continue <Icon /></button>
        <button v-else type="submit" class="btn btn--orange"><Icon name="whatsapp" /> Submit application</button>
      </div>
      <p v-if="step === 2" class="vf__hint">Submitting opens WhatsApp with your application filled in — just press <b>send</b>.</p>
    </form>

    <!-- SUCCESS -->
    <div v-else class="vf__done" role="status">
      <div class="vf__tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-15" /></svg></div>
      <h3 class="h3">Thank you, {{ f.name.split(' ')[0] }}!</h3>
      <p>Your application has opened in WhatsApp. <b>Press send</b> to deliver it to our team — we’ll be in touch about next steps, training and upcoming visits.</p>
      <div class="vf__done-btns">
        <button type="button" class="btn btn--orange" @click="deliver"><Icon name="whatsapp" /> Open WhatsApp again</button>
        <button type="button" class="btn btn--ghost" @click="copyApp">{{ copied ? 'Copied ✓' : 'Copy my application' }}</button>
      </div>
      <button type="button" class="vf__restart" @click="restart">Submit another application</button>
    </div>
  </div>
</template>

<style scoped>
.vf { background: #fff; border-radius: 8px; padding: clamp(26px, 4vw, 56px); box-shadow: 0 40px 80px -50px rgba(5,36,69,.4); scroll-margin-top: 110px; }

/* progress */
.vf__progress { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 44px; }
.vf__pstep { position: relative; display: flex; align-items: center; gap: 12px; padding-top: 16px; color: var(--muted); font-size: 14px; font-weight: 600; }
.vf__pstep::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 3px; border-radius: 3px; background: var(--paper-2); }
.vf__pstep::after { content: ''; position: absolute; left: 0; top: 0; height: 3px; border-radius: 3px; width: 0; background: var(--orange); transition: width .7s var(--ease); }
.vf__pstep.on::after { width: 50%; }
.vf__pstep.past::after { width: 100%; }
.vf__pstep.on, .vf__pstep.past { color: var(--ink); }
.vf__pnum { width: 30px; height: 30px; flex-shrink: 0; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 800; background: var(--paper); transition: all .4s; }
.vf__pstep.on .vf__pnum { background: var(--navy); color: #fff; }
.vf__pstep.past .vf__pnum { background: var(--orange); color: #fff; }

/* fields */
.vf__step { border: 0; padding: 0; margin: 0; display: grid; gap: 28px; min-width: 0; }
.vf__legend { padding: 0; margin-bottom: 4px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 800; letter-spacing: -.03em; }
.vf__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 28px; }
.vf__f { display: grid; gap: 10px; align-content: start; }
.vf__f--full { grid-column: 1 / -1; }
.vf__f > span { font-size: 13px; font-weight: 700; color: var(--ink-2); }
.vf__f > span em { font-weight: 500; color: var(--muted); }
.vf input[type=text], .vf input[type=email], .vf input[type=tel], .vf textarea, .vf select {
  width: 100%; font: inherit; font-size: 16px; color: var(--ink); background: var(--paper); border: 1.5px solid transparent; border-radius: 6px; padding: 14px 16px; transition: border-color .3s, background .3s; resize: vertical;
}
.vf select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b4a88' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; background-size: 18px; padding-right: 44px; }
.vf input:focus, .vf textarea:focus, .vf select:focus { outline: none; border-color: var(--navy); background: #fff; }
.vf__f.err input, .vf__f.err textarea { border-color: var(--orange); background: #fff; }
.vf small { color: var(--orange-600); font-size: 13px; font-weight: 600; }

.vf__chips { display: flex; flex-wrap: wrap; gap: 8px; }
.vf__chip { padding: 10px 16px; border-radius: 100px; font-size: 14px; font-weight: 600; box-shadow: inset 0 0 0 1.5px var(--line); transition: all .3s var(--ease); }
.vf__chip:hover { box-shadow: inset 0 0 0 1.5px var(--navy); }
.vf__chip.on { background: var(--navy); color: #fff; box-shadow: none; }
.vf__tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 10px; }
.vf__tile { display: flex; align-items: center; gap: 12px; text-align: left; padding: 16px; border-radius: 8px; font-size: 14px; font-weight: 600; background: var(--paper); transition: all .3s var(--ease); }
.vf__tile i { width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 800; background: #fff; color: var(--navy); transition: all .3s; }
.vf__tile:hover { background: var(--paper-2); }
.vf__tile.on { background: var(--navy); color: #fff; }
.vf__tile.on i { background: var(--orange); color: #fff; }

.vf__checks { display: grid; gap: 10px; }
.vf__check { position: relative; display: flex; gap: 14px; align-items: flex-start; padding: 14px 16px; border-radius: 8px; background: var(--paper); font-size: 14px; line-height: 1.55; color: var(--ink-2); cursor: pointer; }
.vf__check input { position: absolute; opacity: 0; width: 22px; height: 22px; margin: 0; cursor: pointer; }
.vf__box { width: 22px; height: 22px; flex-shrink: 0; border-radius: 5px; border: 2px solid var(--line); background: #fff; margin-top: 1px; display: grid; place-items: center; transition: all .25s; }
.vf__check input:checked + .vf__box { background: var(--orange); border-color: var(--orange); }
.vf__check input:checked + .vf__box::after { content: '✓'; color: #fff; font-size: 13px; font-weight: 800; }
.vf__check input:focus-visible + .vf__box { outline: 2px solid var(--navy); outline-offset: 2px; }
.vf__check.err { box-shadow: inset 0 0 0 1.5px var(--orange); }
.vf__check b { color: var(--ink); }

.vf__nav { display: flex; justify-content: space-between; gap: 12px; margin-top: 40px; padding-top: 28px; border-top: 1px solid var(--line); }
.vf__nav .btn svg { width: 16px; height: 16px; }
.vf__hint { margin: 16px 0 0; text-align: right; font-size: 13px; color: var(--muted); }

.vf-step-enter-active, .vf-step-leave-active { transition: opacity .35s, transform .45s var(--ease); }
.vf-step-enter-from { opacity: 0; transform: translateX(30px); }
.vf-step-leave-to { opacity: 0; transform: translateX(-30px); }

/* success */
.vf__done { text-align: center; padding: 20px 0; }
.vf__tick { width: 84px; margin: 0 auto 26px; }
.vf__tick svg { fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.vf__tick circle { stroke: var(--orange); stroke-dasharray: 160; stroke-dashoffset: 160; animation: tk .8s var(--ease) forwards; }
.vf__tick path { stroke: var(--navy); stroke-dasharray: 40; stroke-dashoffset: 40; animation: tk .5s var(--ease) .6s forwards; }
@keyframes tk { to { stroke-dashoffset: 0; } }
.vf__done p { max-width: 48ch; margin: 16px auto 0; color: var(--ink-2); }
.vf__done-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 30px; }
.vf__restart { margin-top: 22px; font-size: 14px; font-weight: 600; color: var(--muted); text-decoration: underline; text-underline-offset: 3px; }

@media (max-width: 700px) {
  .vf__grid { grid-template-columns: 1fr; }
  .vf__plabel { display: none; }
  .vf__progress { margin-bottom: 30px; }
  .vf__hint { text-align: left; }
}
</style>
