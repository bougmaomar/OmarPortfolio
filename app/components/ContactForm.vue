<script setup>
// Short contact form for visitors who'd rather not open WhatsApp.
// The site is static, so submissions go straight to Web3Forms, which emails
// them to the inbox tied to the access key (NUXT_PUBLIC_WEB3FORMS_KEY).
// The form also works as a plain HTML POST before hydration.
const { t, locale } = useI18n()
const config = useRuntimeConfig()

const ENDPOINT = 'https://api.web3forms.com/submit'
const accessKey = String(config.public.web3formsKey || '')

const form = reactive({ name: '', contact: '', message: '', botcheck: false })
const errors = reactive({ name: '', contact: '', message: '' })
// idle | sending | sent | failed
const status = ref('idle')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const isPhone = (v) => /^[+\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, '').length >= 8

function validate() {
  errors.name = form.name.trim() ? '' : t('contactForm.errors.name')
  const c = form.contact.trim()
  errors.contact = EMAIL_RE.test(c) || isPhone(c) ? '' : t('contactForm.errors.contact')
  errors.message = form.message.trim() ? '' : t('contactForm.errors.message')
  return !errors.name && !errors.contact && !errors.message
}

async function onSubmit(e) {
  if (status.value === 'sending') return
  if (!validate()) {
    const first = ['name', 'contact', 'message'].find(k => errors[k])
    e.target.querySelector(`[name="${first}"]`)?.focus()
    return
  }

  // Honeypot ticked: a bot. Pretend it worked and send nothing.
  if (form.botcheck) {
    status.value = 'sent'
    return
  }

  if (!accessKey) {
    console.warn('[ContactForm] NUXT_PUBLIC_WEB3FORMS_KEY is not set; message not sent.')
    status.value = 'failed'
    return
  }

  status.value = 'sending'
  const contact = form.contact.trim()
  const payload = {
    access_key: accessKey,
    subject: `omarbougma.com — ${form.name.trim()}`,
    from_name: 'omarbougma.com',
    name: form.name.trim(),
    contact,
    message: form.message.trim(),
    language: locale.value,
    botcheck: false,
  }
  // Web3Forms uses `email` as the reply-to address.
  if (EMAIL_RE.test(contact)) payload.email = contact

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.success === false) throw new Error(data.message || `HTTP ${res.status}`)
    status.value = 'sent'
    form.name = ''
    form.contact = ''
    form.message = ''
  } catch (err) {
    console.warn('[ContactForm] send failed:', err)
    status.value = 'failed'
  }
}

function clearError(field) {
  if (errors[field]) errors[field] = ''
  if (status.value === 'failed') status.value = 'idle'
}
</script>

<template>
  <div class="cf">
    <div v-if="status === 'sent'" class="cf__done" role="status">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <div>
        <p class="cf__done-title">{{ t('contactForm.sentTitle') }}</p>
        <p class="cf__done-sub">{{ t('contactForm.sentSub') }}</p>
      </div>
    </div>

    <form
      v-else
      class="cf__form"
      :action="ENDPOINT"
      method="POST"
      novalidate
      @submit.prevent="onSubmit"
    >
      <input type="hidden" name="access_key" :value="accessKey">
      <input type="hidden" name="subject" value="omarbougma.com">
      <!-- Honeypot: hidden from people and assistive tech; bots tick it. -->
      <input
        v-model="form.botcheck"
        type="checkbox"
        name="botcheck"
        class="cf__hp"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      >

      <div class="cf__row">
        <div class="cf__field">
          <label for="cf-name" class="cf__label">{{ t('contactForm.name') }}</label>
          <input
            id="cf-name"
            v-model="form.name"
            name="name"
            type="text"
            autocomplete="name"
            required
            class="cf__input"
            :aria-invalid="errors.name ? 'true' : undefined"
            :aria-describedby="errors.name ? 'cf-name-err' : undefined"
            @input="clearError('name')"
          >
          <p v-if="errors.name" id="cf-name-err" class="cf__err">{{ errors.name }}</p>
        </div>

        <div class="cf__field">
          <label for="cf-contact" class="cf__label">{{ t('contactForm.contact') }}</label>
          <input
            id="cf-contact"
            v-model="form.contact"
            name="contact"
            type="text"
            inputmode="email"
            autocomplete="email"
            required
            dir="ltr"
            class="cf__input"
            :aria-invalid="errors.contact ? 'true' : undefined"
            :aria-describedby="errors.contact ? 'cf-contact-err' : undefined"
            @input="clearError('contact')"
          >
          <p v-if="errors.contact" id="cf-contact-err" class="cf__err">{{ errors.contact }}</p>
        </div>
      </div>

      <div class="cf__field">
        <label for="cf-message" class="cf__label">{{ t('contactForm.message') }}</label>
        <textarea
          id="cf-message"
          v-model="form.message"
          name="message"
          rows="4"
          required
          class="cf__input cf__textarea"
          :placeholder="t('contactForm.placeholder')"
          :aria-invalid="errors.message ? 'true' : undefined"
          :aria-describedby="errors.message ? 'cf-message-err' : undefined"
          @input="clearError('message')"
        ></textarea>
        <p v-if="errors.message" id="cf-message-err" class="cf__err">{{ errors.message }}</p>
      </div>

      <div class="cf__actions">
        <button type="submit" class="btn btn-outline" :disabled="status === 'sending'">
          {{ status === 'sending' ? t('contactForm.sending') : t('contactForm.submit') }}
        </button>
        <p class="cf__status" role="status" aria-live="polite">
          <span v-if="status === 'failed'" class="cf__failed">{{ t('contactForm.failed') }}</span>
        </p>
      </div>
    </form>
  </div>
</template>

<style scoped>
.cf__form { display: flex; flex-direction: column; gap: 16px; }
.cf__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.cf__field { display: flex; flex-direction: column; min-width: 0; }
.cf__label {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--paper-dim);
  margin-bottom: 6px;
}
.cf__input {
  width: 100%;
  font: inherit;
  font-size: 0.95rem;
  color: var(--paper);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 6px;
  padding: 11px 13px;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}
.cf__input::placeholder { color: var(--pine-faint); }
.cf__input:hover { border-color: rgba(255, 255, 255, 0.28); }
.cf__input:focus {
  outline: none;
  border-color: var(--honey-soft);
  background: rgba(255, 255, 255, 0.08);
}
.cf__input[aria-invalid="true"] { border-color: #E8A28A; }
[dir="rtl"] .cf__input#cf-contact { text-align: right; }
.cf__textarea { resize: vertical; min-height: 110px; line-height: 1.55; }
.cf__err { margin-top: 6px; font-size: 0.82rem; color: #F0B9A6; }
.cf__hp {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
  left: -9999px;
}

.cf__actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px 20px; }
.cf__actions .btn:disabled { opacity: 0.6; cursor: progress; transform: none; }
.cf__status { font-size: 0.88rem; line-height: 1.5; }
.cf__failed { color: #F0B9A6; }

.cf__done {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 20px 22px;
  border-inline-start: 3px solid var(--honey-soft);
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  color: var(--honey-soft);
}
.cf__done svg { flex-shrink: 0; margin-top: 2px; }
.cf__done-title { font-size: 1rem; font-weight: 600; color: var(--paper); }
.cf__done-sub { margin-top: 4px; font-size: 0.92rem; color: var(--pine-muted); line-height: 1.6; }

@media (max-width: 560px) {
  .cf__row { grid-template-columns: 1fr; }
}
</style>
