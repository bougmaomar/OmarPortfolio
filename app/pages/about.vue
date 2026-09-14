<script setup>
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()

usePageSeo({ path: '/about', titleKey: 'journey.seoTitle', descriptionKey: 'journey.seoDescription' })

const homePath = computed(() => {
  const p = localePath('/')
  return p.endsWith('/') ? p : p + '/'
})

// ─── Key figures (animated once on first view) ───
// Numbers live here; only labels/units are translated.
const STATS = [
  { value: 3.5, decimals: 1 },
  { value: 99.5, decimals: 1, suffix: '%' },
  { value: 30, decimals: 0, prefix: '< ' },
  { value: 6, decimals: 0 },
]
const stats = computed(() =>
  STATS.map((s, i) => ({
    ...s,
    // Years (0) and minutes (2) carry a translated unit after the number.
    unit: i === 0 || i === 2 ? t(`journey.stats[${i}].unit`) : '',
    label: t(`journey.stats[${i}].label`),
  }))
)

const progress = ref(1)
const statsEl = ref(null)
const langTag = computed(() => locales.value.find(l => l.code === locale.value)?.language || 'fr-FR')

function formatStat(s) {
  const n = new Intl.NumberFormat(langTag.value, {
    minimumFractionDigits: s.decimals,
    maximumFractionDigits: s.decimals,
    numberingSystem: 'latn',
  }).format(s.value * progress.value)
  return `${s.prefix || ''}${n}${s.suffix || ''}`
}

onMounted(() => {
  if (!statsEl.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Server HTML shows the final figures; count up from zero once visible.
  progress.value = 0
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    const start = performance.now()
    const DURATION = 1400
    const tick = (now) => {
      const x = Math.min((now - start) / DURATION, 1)
      progress.value = 1 - Math.pow(1 - x, 3)
      if (x < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.3 })
  observer.observe(statsEl.value)
  onUnmounted(() => observer.disconnect())
})

// ─── Timeline ───
const list = (key, n) => Array.from({ length: n }, (_, i) => t(`${key}[${i}]`))

const internshipWins = computed(() => list('journey.internship.wins', 3))
const devWins = computed(() => list('journey.agency.dev.wins', 3))
const infraWins = computed(() => list('journey.agency.infra.wins', 5))
const ownWins = computed(() => list('journey.own.wins', 3))

const agencyTab = ref('dev')
const TABS = ['dev', 'infra']
function onTabKey(e) {
  const i = TABS.indexOf(agencyTab.value)
  const next = e.key === 'ArrowRight' || e.key === 'ArrowLeft'
    ? TABS[(i + 1) % TABS.length]
    : null
  if (!next) return
  e.preventDefault()
  agencyTab.value = next
  e.currentTarget.parentElement.querySelector(`#tab-${next}`)?.focus()
}

// Client work at the agency, in locale order. Names are brands; tag and
// description are translated. Only SiriusCV (0) and Melodia (1) have a
// documented personal contribution.
const CLIENT_NAMES = ['SiriusCV', 'Melodia', 'AMPME', 'MFI', 'ChatESG']
const clients = computed(() =>
  CLIENT_NAMES.map((name, i) => ({
    name,
    tag: t(`journey.agency.clients[${i}].tag`),
    desc: t(`journey.agency.clients[${i}].desc`),
    role: i < 2 ? t(`journey.agency.clients[${i}].role`) : '',
  }))
)

const ownProject = { name: 'MeinLedger', url: 'https://meinledger.com', domain: 'meinledger.com' }
const ownStack = ['Docker', 'Kubernetes', 'Ansible', 'Terraform', 'Monitoring']

// ─── Skills ───
const SKILL_ICONS = [
  '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 9.5H7z"/>',
  '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
]
const SKILL_TECH = [
  ['NestJS', 'Next.js', 'Nuxt.js', 'Angular', 'TypeScript', '.NET', 'Spring Boot', 'C#'],
  ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'NGINX', 'Azure', 'Linux', 'Windows Server'],
  ['GitLab CI', 'Jenkins', 'GitHub Actions', 'Bash', 'Python'],
  ['MySQL', 'PostgreSQL'],
  ['SSL / Certbot', 'Cloudflare', 'iptables', 'Prometheus', 'Grafana'],
]
const skills = computed(() =>
  SKILL_TECH.map((tech, i) => ({
    name: t(`journey.skills.groups[${i}]`),
    icon: SKILL_ICONS[i],
    tech,
  }))
)

// ─── Education & languages ───
const education = computed(() =>
  [0, 1].map(i => ({
    title: t(`journey.education.items[${i}].title`),
    school: t(`journey.education.items[${i}].school`),
    period: t(`journey.education.items[${i}].period`),
  }))
)

// Level out of 5: Arabic, French, English, German.
const LANG_LEVELS = [5, 4, 4, 2]
const languages = computed(() =>
  LANG_LEVELS.map((level, i) => ({
    name: t(`journey.languages.items[${i}].name`),
    level: t(`journey.languages.items[${i}].level`),
    dots: level,
  }))
)
</script>

<template>
  <div>
    <AppNav />
    <main>
      <!-- ─── A. Intro + key figures ─── -->
      <header class="j-hero">
        <div class="wrap">
          <p class="eyebrow j-hero__eyebrow">{{ t('journey.eyebrow') }}</p>
          <h1 class="j-hero__title serif">
            {{ t('journey.title1') }} <em>{{ t('journey.titleEm') }}</em> {{ t('journey.title2') }}
          </h1>
          <p class="j-hero__sub">{{ t('journey.sub') }}</p>

          <ul ref="statsEl" class="j-stats" role="list">
            <li v-for="(s, i) in stats" :key="i" class="j-stat" :style="{ animationDelay: `${0.35 + i * 0.1}s` }">
              <p class="j-stat__value serif">
                <span dir="ltr">{{ formatStat(s) }}</span>
                <span v-if="s.unit" class="j-stat__unit">{{ s.unit }}</span>
              </p>
              <p class="j-stat__label">{{ s.label }}</p>
            </li>
          </ul>
        </div>
      </header>

      <nav class="j-subnav" :aria-label="t('journey.jump.aria')">
        <div class="wrap j-subnav__inner">
          <div class="j-subnav__links">
            <a href="#experience">{{ t('journey.jump.experience') }}</a>
            <a href="#skills">{{ t('journey.jump.skills') }}</a>
            <a href="#education">{{ t('journey.jump.education') }}</a>
            <a href="#languages">{{ t('journey.jump.languages') }}</a>
          </div>
          <a :href="`${homePath}#contact`" class="j-subnav__cta">{{ t('nav.cta') }}</a>
        </div>
      </nav>

      <!-- ─── B. Timeline ─── -->
      <section id="experience" class="j-exp">
        <div class="wrap">
          <div v-reveal class="j-head">
            <p class="eyebrow">{{ t('journey.timeline.eyebrow') }}</p>
            <h2 class="j-head__title serif">{{ t('journey.timeline.title') }}</h2>
          </div>

          <ol class="tl" role="list">
            <!-- 1. Internship -->
            <li v-reveal class="tl__step">
              <span class="tl__dot" aria-hidden="true"></span>
              <p class="tl__period">{{ t('journey.internship.period') }}</p>
              <h3 class="tl__role serif">{{ t('journey.internship.role') }}</h3>
              <p class="tl__org">{{ t('journey.internship.org') }}</p>
              <p class="tl__context">{{ t('journey.internship.context') }}</p>
              <ul class="tl__wins" role="list">
                <li v-for="(w, i) in internshipWins" :key="i">{{ w }}</li>
              </ul>
            </li>

            <!-- 2. Agency: the core of the experience -->
            <li v-reveal class="tl__step tl__step--major">
              <span class="tl__dot" aria-hidden="true"></span>
              <p class="tl__period">{{ t('journey.agency.period') }}</p>
              <h3 class="tl__role serif">{{ t('journey.agency.role') }}</h3>
              <p class="tl__org">{{ t('journey.agency.org') }}</p>
              <p class="tl__context">{{ t('journey.agency.context') }}</p>

              <div class="tl__panel">
                <div class="tabs" role="tablist" :aria-label="t('journey.agency.tabsAria')">
                  <button
                    v-for="tab in TABS"
                    :id="`tab-${tab}`"
                    :key="tab"
                    type="button"
                    role="tab"
                    class="tabs__btn"
                    :class="agencyTab === tab && 'is-active'"
                    :aria-selected="agencyTab === tab ? 'true' : 'false'"
                    :aria-controls="`panel-${tab}`"
                    :tabindex="agencyTab === tab ? 0 : -1"
                    @click="agencyTab = tab"
                    @keydown="onTabKey"
                  >
                    {{ t(`journey.agency.${tab}.tab`) }}
                  </button>
                </div>

                <div
                  id="panel-dev"
                  role="tabpanel"
                  aria-labelledby="tab-dev"
                  class="tabs__panel"
                  :hidden="agencyTab !== 'dev'"
                >
                  <p class="tabs__lead">{{ t('journey.agency.dev.lead') }}</p>
                  <ul class="tl__wins" role="list">
                    <li v-for="(w, i) in devWins" :key="i">{{ w }}</li>
                  </ul>
                </div>
                <div
                  id="panel-infra"
                  role="tabpanel"
                  aria-labelledby="tab-infra"
                  class="tabs__panel"
                  :hidden="agencyTab !== 'infra'"
                >
                  <p class="tabs__lead">{{ t('journey.agency.infra.lead') }}</p>
                  <ul class="tl__wins" role="list">
                    <li v-for="(w, i) in infraWins" :key="i">{{ w }}</li>
                  </ul>
                </div>
              </div>

              <p class="eyebrow tl__sublabel">{{ t('journey.agency.clientsLabel') }}</p>
              <ul class="clients" role="list">
                <li v-for="c in clients" :key="c.name" class="clients__row">
                  <div class="clients__id">
                    <p class="clients__name serif">{{ c.name }}</p>
                    <span class="clients__tag">{{ c.tag }}</span>
                  </div>
                  <div>
                    <p class="clients__desc">{{ c.desc }}</p>
                    <p v-if="c.role" class="clients__role">
                      <strong>{{ t('journey.agency.roleLabel') }}</strong> {{ c.role }}
                    </p>
                  </div>
                </li>
              </ul>
            </li>

            <!-- 3. Own products, self-hosted -->
            <li v-reveal class="tl__step">
              <span class="tl__dot tl__dot--now" aria-hidden="true"></span>
              <p class="tl__period">{{ t('journey.own.period') }}</p>
              <h3 class="tl__role serif">{{ t('journey.own.role') }}</h3>
              <p class="tl__context">{{ t('journey.own.context') }}</p>

              <a :href="ownProject.url" target="_blank" rel="noopener" class="own">
                <span class="own__name serif">{{ ownProject.name }}</span>
                <span class="own__desc">{{ t('journey.own.meinledger') }}</span>
                <span class="own__domain">{{ ownProject.domain }} ↗</span>
              </a>

              <ul class="tl__wins" role="list">
                <li v-for="(w, i) in ownWins" :key="i">{{ w }}</li>
              </ul>
              <ul class="chips" role="list">
                <li v-for="s in ownStack" :key="s" class="chips__chip">{{ s }}</li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <!-- ─── C. Skills ─── -->
      <section id="skills" class="j-skills">
        <div class="wrap">
          <div v-reveal class="j-head">
            <p class="eyebrow j-skills__eyebrow">{{ t('journey.skills.eyebrow') }}</p>
            <h2 class="j-head__title j-head__title--dark serif">{{ t('journey.skills.title') }}</h2>
          </div>

          <ul class="skills" role="list">
            <li
              v-for="(g, i) in skills"
              :key="i"
              v-reveal
              :class="`reveal-d${i + 1}`"
              class="skills__group"
            >
              <svg
                class="skills__icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                v-html="g.icon"
              ></svg>
              <h3 class="skills__name">{{ g.name }}</h3>
              <ul class="skills__tech" role="list">
                <li v-for="tech in g.tech" :key="tech">{{ tech }}</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <!-- ─── D + E. Education & languages ─── -->
      <section class="j-edu">
        <div class="wrap j-edu__layout">
          <div id="education" v-reveal>
            <p class="eyebrow">{{ t('journey.education.eyebrow') }}</p>
            <h2 class="j-head__title serif">{{ t('journey.education.title') }}</h2>
            <ul class="edu" role="list">
              <li v-for="(e, i) in education" :key="i" class="edu__item">
                <p class="edu__period">{{ e.period }}</p>
                <div>
                  <h3 class="edu__title">{{ e.title }}</h3>
                  <p class="edu__school">{{ e.school }}</p>
                </div>
              </li>
            </ul>
          </div>

          <div id="languages" v-reveal class="reveal-d2">
            <p class="eyebrow">{{ t('journey.languages.eyebrow') }}</p>
            <h2 class="j-head__title serif">{{ t('journey.languages.title') }}</h2>
            <ul class="langs" role="list">
              <li v-for="(l, i) in languages" :key="i" class="langs__item">
                <span class="langs__text">
                  <span class="langs__name">{{ l.name }}</span>
                  <span class="langs__level">{{ l.level }}</span>
                </span>
                <span class="langs__dots" :aria-label="l.level" role="img">
                  <span
                    v-for="n in 5"
                    :key="n"
                    class="langs__dot"
                    :class="n <= l.dots && 'is-on'"
                  ></span>
                </span>
              </li>
            </ul>
            <p class="langs__note">{{ t('journey.languages.note') }}</p>
          </div>
        </div>
      </section>

      <!-- ─── F. Interests + CTA ─── -->
      <section class="j-end">
        <div class="wrap">
          <p v-reveal class="j-end__interests">{{ t('journey.interests') }}</p>
          <div v-reveal class="j-end__cta">
            <div>
              <h2 class="j-end__title serif">{{ t('journey.ctaTitle') }}</h2>
              <p class="j-end__sub">{{ t('journey.ctaSub') }}</p>
            </div>
            <a :href="`${homePath}#contact`" class="btn btn-primary">{{ t('journey.cta') }}</a>
          </div>
        </div>
      </section>
    </main>
    <WhatsAppFab />
  </div>
</template>

<style scoped>
/* ─── Hero ─── */
.j-hero {
  background: var(--pine-deep);
  color: var(--paper);
  padding: calc(68px + clamp(48px, 8vw, 88px)) 0 clamp(48px, 8vw, 72px);
}
.j-hero__eyebrow { color: var(--honey-soft); }
.j-hero__title {
  margin-top: 16px;
  font-size: clamp(1.8rem, 4.2vw, 2.9rem);
  font-weight: 400;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--paper);
  max-width: 28ch;
}
.j-hero__title em { font-style: italic; color: var(--honey-soft); }
[dir="rtl"] .j-hero__title em { font-style: normal; }
.j-hero__sub {
  margin-top: 18px;
  max-width: 58ch;
  font-size: clamp(0.98rem, 1.6vw, 1.07rem);
  color: var(--paper-dim);
  line-height: 1.7;
}

.j-stats {
  margin-top: clamp(36px, 6vw, 56px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(12px, 2vw, 18px);
}
.j-stat {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: clamp(18px, 2.5vw, 24px);
  animation: j-fade-up 0.8s var(--ease) both;
}
.j-stat__value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 500;
  line-height: 1;
  color: var(--honey-soft);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.j-stat__value span:first-child { direction: ltr; unicode-bidi: isolate; }
.j-stat__unit {
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--paper-dim);
}
[dir="rtl"] .j-stat__unit { font-family: 'Cairo', sans-serif; }
.j-stat__label {
  margin-top: 10px;
  font-size: 0.88rem;
  color: var(--pine-muted);
  line-height: 1.5;
}
@keyframes j-fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Sticky sub-nav (same pattern as /pricing) ─── */
.j-subnav {
  position: sticky;
  top: 68px;
  z-index: 90;
  background: rgba(238, 240, 234, 0.97);
  border-bottom: 1px solid #DCE1D7;
}
.j-subnav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 52px;
}
.j-subnav__links {
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.5vw, 26px);
  overflow-x: auto;
  scrollbar-width: none;
}
.j-subnav__links::-webkit-scrollbar { display: none; }
.j-subnav__links a {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-soft);
  white-space: nowrap;
  transition: color 0.2s var(--ease);
}
.j-subnav__links a:hover { color: var(--pine); }
.j-subnav__cta {
  flex-shrink: 0;
  background: var(--honey);
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 6px;
  white-space: nowrap;
  transition: background 0.2s var(--ease);
}
.j-subnav__cta:hover { background: var(--honey-soft); }

#experience, #skills, #education, #languages { scroll-margin-top: 136px; }

/* ─── Section heads ─── */
.j-head { margin-bottom: clamp(32px, 5vw, 48px); }
.j-head__title {
  margin-top: 12px;
  font-size: clamp(1.6rem, 3.2vw, 2.2rem);
  font-weight: 400;
  line-height: 1.2;
  color: var(--pine);
  max-width: 24ch;
}
.j-head__title--dark { color: var(--paper); }

/* ─── Timeline ─── */
.j-exp {
  padding: clamp(56px, 9vw, 88px) 0;
  border-bottom: 1px solid #DCE1D7;
}
.tl {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(40px, 6vw, 60px);
  padding-inline-start: clamp(28px, 4vw, 40px);
}
.tl::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  inset-inline-start: 5px;
  width: 1px;
  background: var(--hairline);
}
.tl__step { position: relative; max-width: 780px; }
.tl__dot {
  position: absolute;
  top: 6px;
  inset-inline-start: calc(-1 * clamp(28px, 4vw, 40px));
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--paper);
  border: 2px solid var(--sage);
}
.tl__step--major .tl__dot {
  background: var(--honey);
  border-color: var(--honey);
  box-shadow: 0 0 0 4px rgba(217, 138, 54, 0.2);
}
.tl__dot--now { border-color: var(--honey); }
.tl__period {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--sage);
}
[dir="rtl"] .tl__period { letter-spacing: 0; }
.tl__role {
  margin-top: 8px;
  font-size: clamp(1.3rem, 2.4vw, 1.65rem);
  font-weight: 500;
  color: var(--pine);
  line-height: 1.25;
}
.tl__org { margin-top: 4px; font-size: 0.95rem; font-weight: 600; color: var(--ink); }
.tl__context {
  margin-top: 12px;
  font-size: 1rem;
  color: var(--ink-soft);
  line-height: 1.7;
  max-width: 62ch;
}
.tl__wins {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tl__wins li {
  font-size: 0.96rem;
  font-weight: 500;
  color: var(--ink);
  line-height: 1.5;
  padding-inline-start: 14px;
  border-inline-start: 3px solid var(--honey);
}
.tl__sublabel { margin-top: 28px; margin-bottom: 12px; }

/* Tabs: development / infrastructure */
.tl__panel {
  margin-top: 22px;
  background: #fff;
  border: 1px solid var(--hairline);
  border-radius: 14px;
  padding: clamp(18px, 3vw, 26px);
}
.tabs {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border-radius: 8px;
  background: var(--paper-2);
}
.tabs__btn {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ink-soft);
  padding: 8px 16px;
  border-radius: 6px;
  transition: background 0.2s var(--ease), color 0.2s var(--ease);
}
.tabs__btn:hover { color: var(--ink); }
.tabs__btn.is-active { background: var(--pine); color: var(--paper); }
.tabs__btn:focus-visible { outline: 2px solid var(--honey); outline-offset: 2px; }
.tabs__panel { margin-top: 18px; }
.tabs__panel .tl__wins { margin-top: 12px; }
.tabs__lead { font-size: 0.95rem; color: var(--ink-soft); line-height: 1.65; }

/* Client projects: one row per project, name + domain tag beside the description */
.clients { border-top: 1px solid var(--hairline); }
.clients__row {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 8px 24px;
  padding: 16px 0;
  border-bottom: 1px solid var(--hairline);
}
.clients__id { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.clients__name { font-size: 1.1rem; font-weight: 500; color: var(--pine); line-height: 1.2; }
.clients__tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--sage);
  background: var(--paper-2);
  padding: 3px 9px;
  border-radius: 6px;
  line-height: 1.4;
}
.clients__desc { font-size: 0.95rem; color: var(--ink); line-height: 1.6; }
.clients__role { margin-top: 4px; font-size: 0.88rem; color: var(--ink-soft); line-height: 1.55; }
.clients__role strong { font-weight: 600; color: var(--pine); }

/* Own product */
.own {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 520px;
  background: #fff;
  border: 1px solid var(--hairline);
  border-radius: 14px;
  padding: 20px 22px;
  transition: transform 0.22s var(--ease), box-shadow 0.22s var(--ease), border-color 0.22s var(--ease);
}
.own:hover {
  transform: translateY(-3px);
  border-color: #C8CFC4;
  box-shadow: 0 12px 36px rgba(23, 58, 51, 0.1);
}
.own:focus-visible { outline: 2px solid var(--honey); outline-offset: 3px; }
.own__name { font-size: 1.3rem; font-weight: 500; color: var(--pine); }
.own__desc { font-size: 0.93rem; color: var(--ink-soft); line-height: 1.55; }
.own__domain { font-size: 0.88rem; font-weight: 600; color: var(--honey); direction: ltr; unicode-bidi: isolate; }
[dir="rtl"] .own__domain { text-align: right; }

.chips { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 8px; }
.chips__chip {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--pine);
  background: var(--paper-2);
  border: 1px solid var(--hairline);
  padding: 5px 11px;
  border-radius: 20px;
}

/* ─── Skills (services-style seamed panel) ─── */
.j-skills {
  background: var(--pine);
  color: var(--paper);
  padding: clamp(56px, 9vw, 88px) 0;
}
.j-skills__eyebrow { color: var(--honey-soft); }
/* 3 across on top, 2 wider below: a 6-track grid so every row is full. */
.skills {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  overflow: hidden;
}
.skills__group {
  grid-column: span 2;
  background: var(--pine);
  padding: clamp(20px, 3vw, 28px);
}
.skills__group:nth-child(n + 4) { grid-column: span 3; }
.skills__icon { color: var(--honey); margin-bottom: 14px; }
.skills__name { font-size: 0.98rem; font-weight: 600; color: var(--paper); margin-bottom: 12px; }
.skills__tech { display: flex; flex-wrap: wrap; gap: 6px; }
.skills__tech li {
  font-size: 0.8rem;
  color: var(--paper-dim);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 10px;
  border-radius: 20px;
  line-height: 1.3;
  direction: ltr;
}

/* ─── Education & languages ─── */
.j-edu {
  background: var(--paper-2);
  padding: clamp(56px, 9vw, 88px) 0;
  border-bottom: 1px solid #D4DAD0;
}
.j-edu__layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(40px, 6vw, 80px);
  align-items: start;
}
.edu { margin-top: 24px; border-top: 1px solid #D4DAD0; }
.edu__item {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #D4DAD0;
}
.edu__period {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--sage);
  padding-top: 2px;
  direction: ltr;
  unicode-bidi: isolate;
}
[dir="rtl"] .edu__period { text-align: right; }
.edu__title { font-size: 1rem; font-weight: 600; color: var(--ink); line-height: 1.45; }
.edu__school { margin-top: 4px; font-size: 0.92rem; color: var(--ink-soft); }

.langs { margin-top: 24px; border-top: 1px solid #D4DAD0; }
/* Level sits under the name, dots pinned to the row end: long level labels
   ("Langue maternelle") can't push the dots out of line. */
.langs__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid #D4DAD0;
}
.langs__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.langs__name { font-size: 1rem; font-weight: 600; color: var(--ink); }
.langs__dots { display: inline-flex; flex-shrink: 0; gap: 5px; }
.langs__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #C4CEC6;
}
.langs__dot.is-on { background: var(--pine); }
.langs__level { font-size: 0.85rem; color: var(--ink-soft); }
.langs__note { margin-top: 16px; font-size: 0.92rem; color: var(--ink-soft); line-height: 1.65; max-width: 46ch; }

/* ─── End ─── */
.j-end { padding: clamp(48px, 8vw, 80px) 0; }
.j-end__interests {
  font-size: 0.95rem;
  color: var(--stone);
  font-style: italic;
  text-align: center;
}
[dir="rtl"] .j-end__interests { font-style: normal; }
.j-end__cta {
  margin-top: clamp(36px, 6vw, 56px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 32px;
  background: #fff;
  border: 1px solid var(--hairline);
  border-radius: 16px;
  padding: clamp(24px, 4vw, 40px);
}
.j-end__title {
  font-size: clamp(1.4rem, 2.6vw, 1.8rem);
  font-weight: 400;
  color: var(--pine);
  line-height: 1.25;
}
.j-end__sub { margin-top: 8px; font-size: 0.96rem; color: var(--ink-soft); line-height: 1.6; max-width: 48ch; }

@media (max-width: 900px) {
  .j-stats { grid-template-columns: repeat(2, 1fr); }
  /* 2 + 2 + 1 full-width */
  .skills { grid-template-columns: repeat(2, 1fr); }
  .skills__group,
  .skills__group:nth-child(n + 4) { grid-column: span 1; }
  .skills__group:last-child { grid-column: 1 / -1; }
  .j-edu__layout { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .skills { grid-template-columns: 1fr; }
  .clients__row { grid-template-columns: 1fr; }
  .clients__id { flex-direction: row; align-items: center; flex-wrap: wrap; gap: 8px; }
  .edu__item { grid-template-columns: 1fr; gap: 4px; }
}
@media (max-width: 400px) {
  .j-stats { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .j-stat { animation: none; }
}
</style>
