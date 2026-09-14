<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

const WHATSAPP = '212629071889'

usePageSeo({ path: '/pricing', titleKey: 'pricing.seoTitle', descriptionKey: 'pricing.seoDescription' })

const homePath = computed(() => {
  const p = localePath('/')
  return p.endsWith('/') ? p : p + '/'
})

const builds = computed(() =>
  [0, 1, 2].map(i => ({
    name: t(`pricing.builds[${i}].name`),
    price: nbspPrice(t(`pricing.builds[${i}].price`)),
    // First two cards carry a launch discount; the custom card a price caveat.
    oldPrice: i < 2 ? nbspPrice(t(`pricing.builds[${i}].oldPrice`)) : '',
    priceNote: i === 2 ? t(`pricing.builds[${i}].priceNote`) : '',
    desc: t(`pricing.builds[${i}].desc`),
    features: [0, 1, 2, 3].map(j => t(`pricing.builds[${i}].features[${j}]`)),
  }))
)

const plans = computed(() =>
  [0, 1, 2].map(i => ({
    name: t(`pricing.plans[${i}].name`),
    price: t(`pricing.plans[${i}].price`),
    period: t(`pricing.plans[${i}].period`),
    features: [0, 1, 2, 3].map(j => t(`pricing.plans[${i}].features[${j}]`)),
  }))
)

const payment = computed(() =>
  [0, 1, 2, 3].map(i => ({
    title: t(`pricing.payment.items[${i}].title`),
    desc: t(`pricing.payment.items[${i}].desc`),
  }))
)

const domainItems = computed(() =>
  [0, 1].map(i => ({
    title: t(`pricing.domain.items[${i}].title`),
    desc: t(`pricing.domain.items[${i}].desc`),
  }))
)

const updates = computed(() =>
  [0, 1].map(i => ({
    name: t(`pricing.updates.items[${i}].name`),
    desc: t(`pricing.updates.items[${i}].desc`),
    price: t(`pricing.updates.items[${i}].price`),
    // Only the content update carries a turnaround promise.
    time: i === 0 ? t(`pricing.updates.items[${i}].time`) : '',
  }))
)

const seoFeatures = computed(() =>
  [0, 1, 2, 3].map(i => t(`pricing.seo.ongoing.features[${i}]`))
)

const notes = computed(() => [0, 1, 2].map(i => t(`pricing.notes[${i}]`)))
</script>

<template>
  <div>
    <AppNav />
    <main>
      <header class="p-hero">
        <div class="wrap">
          <p class="eyebrow p-hero__eyebrow">{{ t('pricing.eyebrow') }}</p>
          <h1 class="p-hero__title serif">{{ t('pricing.title') }}</h1>
          <p class="p-hero__sub">{{ t('pricing.sub') }}</p>
        </div>
      </header>

      <nav class="p-subnav" :aria-label="t('pricing.jump.aria')">
        <div class="wrap p-subnav__inner">
          <div class="p-subnav__links">
            <a href="#builds">{{ t('pricing.jump.builds') }}</a>
            <a href="#plans">{{ t('pricing.jump.plans') }}</a>
            <a href="#details">{{ t('pricing.jump.details') }}</a>
          </div>
          <a :href="`${homePath}#contact`" class="p-subnav__cta">{{ t('pricing.jump.cta') }}</a>
        </div>
      </nav>

      <!-- One legend explains the split once, so the cards don't repeat it. -->
      <section class="p-legend" :aria-label="t('pricing.legend.aria')">
        <div class="wrap">
          <div v-reveal class="p-legend__grid">
            <div class="p-legend__item">
              <span class="p-legend__icon"><PriceKindIcon kind="code" :size="22" /></span>
              <div>
                <p class="p-legend__title">{{ t('pricing.legend.codeTitle') }}</p>
                <p class="p-legend__desc">{{ t('pricing.legend.codeDesc') }}</p>
              </div>
            </div>
            <div class="p-legend__item">
              <span class="p-legend__icon p-legend__icon--server"><PriceKindIcon kind="server" :size="22" /></span>
              <div>
                <p class="p-legend__title">{{ t('pricing.legend.hostTitle') }}</p>
                <p class="p-legend__desc">{{ t('pricing.legend.hostDesc') }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="builds" class="p-builds">
        <div class="wrap">
          <p v-reveal class="eyebrow">{{ t('pricing.buildsLabel') }}</p>
          <div class="p-builds__grid">
            <article
              v-for="(b, i) in builds"
              :key="i"
              v-reveal
              :class="[`reveal-d${i + 1}`, i === 1 && 'p-card--featured']"
              class="p-card"
            >
              <span v-if="i === 1" class="p-card__badge">{{ t('pricing.popular') }}</span>
              <p class="p-kind">
                <PriceKindIcon kind="code" :size="15" />
                {{ t('pricing.devOnly') }}
              </p>
              <h2 class="p-card__name">{{ b.name }}</h2>
              <p class="p-card__price serif">
                <s v-if="b.oldPrice" class="p-card__old">{{ b.oldPrice }}</s>
                {{ b.price }}
              </p>
              <p v-if="b.priceNote" class="p-card__price-note">{{ b.priceNote }}</p>
              <p class="p-card__desc">{{ b.desc }}</p>
              <ul class="p-card__features" role="list">
                <li v-for="(f, j) in b.features" :key="j">{{ f }}</li>
              </ul>
              <a :href="`${homePath}#contact`" class="btn btn-pine p-card__cta">{{ t('pricing.cardCta') }}</a>
            </article>
          </div>
          <p v-reveal class="p-strip">{{ t('pricing.customNote') }}</p>
        </div>
      </section>

      <section id="plans" class="p-plans">
        <div class="wrap">
          <p v-reveal class="eyebrow p-plans__eyebrow">{{ t('pricing.plansLabel') }}</p>
          <h2 v-reveal class="p-plans__title serif">{{ t('pricing.plansTitle') }}</h2>
          <p v-reveal class="p-plans__sub">{{ t('pricing.plansSub') }}</p>
          <div class="p-plans__grid">
            <article
              v-for="(p, i) in plans"
              :key="i"
              v-reveal
              :class="[`reveal-d${i + 1}`, i === 1 && 'p-plan--featured']"
              class="p-plan"
            >
              <span v-if="i === 1" class="p-plan__badge">{{ t('pricing.popular') }}</span>
              <p class="p-kind p-kind--dark">
                <PriceKindIcon kind="server" :size="15" />
                {{ t('pricing.hostingMonthly') }}
              </p>
              <h3 class="p-plan__name">{{ p.name }}</h3>
              <p class="p-plan__price serif">
                {{ p.price }} <span class="p-plan__period">{{ p.period }}</span>
              </p>
              <ul class="p-plan__features" role="list">
                <li v-for="(f, j) in p.features" :key="j">{{ f }}</li>
              </ul>
            </article>
          </div>
          <p v-reveal class="p-plans__note">{{ t('pricing.plansNote') }}</p>
        </div>
      </section>

      <section id="details" class="p-details">
        <div class="wrap p-details__layout">
          <div v-reveal>
            <p class="eyebrow">{{ t('pricing.detailsLabel') }}</p>
            <h2 class="p-details__title serif">{{ t('pricing.detailsTitle') }}</h2>
          </div>

          <div class="p-acc">
            <details v-reveal class="p-acc__item">
              <summary class="p-acc__q">
                <span>{{ t('pricing.payment.label') }}</span>
                <span class="p-acc__icon" aria-hidden="true"></span>
              </summary>
              <dl class="p-acc__body p-acc__defs">
                <div v-for="(item, i) in payment" :key="i">
                  <dt>{{ item.title }}</dt>
                  <dd>{{ item.desc }}</dd>
                </div>
              </dl>
            </details>

            <details v-reveal class="p-acc__item reveal-d1">
              <summary class="p-acc__q">
                <span>{{ t('pricing.domain.label') }}</span>
                <span class="p-acc__icon" aria-hidden="true"></span>
              </summary>
              <div class="p-acc__body">
                <dl class="p-acc__defs">
                  <div v-for="(item, i) in domainItems" :key="i">
                    <dt>{{ item.title }}</dt>
                    <dd>{{ item.desc }}</dd>
                  </div>
                </dl>
                <p class="p-strip">{{ t('pricing.domain.note') }}</p>
              </div>
            </details>

            <details v-reveal class="p-acc__item reveal-d2">
              <summary class="p-acc__q">
                <span>{{ t('pricing.updates.label') }}</span>
                <span class="p-acc__icon" aria-hidden="true"></span>
              </summary>
              <div class="p-acc__body">
                <p class="p-acc__lead">{{ t('pricing.updates.sub') }}</p>
                <ul class="p-rows" role="list">
                  <li v-for="(u, i) in updates" :key="i" class="p-rows__row">
                    <div>
                      <p class="p-rows__name">{{ u.name }}</p>
                      <p class="p-rows__desc">{{ u.desc }}</p>
                    </div>
                    <div class="p-rows__side">
                      <p class="p-rows__price serif">{{ u.price }}</p>
                      <p v-if="u.time" class="p-rows__time">{{ u.time }}</p>
                    </div>
                  </li>
                </ul>
                <p class="p-strip">
                  {{ t('pricing.updates.note') }}
                  <a
                    :href="`https://wa.me/${WHATSAPP}`"
                    target="_blank"
                    rel="noopener"
                    class="p-strip__link"
                  >{{ t('pricing.updates.noteCta') }}</a>
                </p>
              </div>
            </details>

            <details v-reveal class="p-acc__item reveal-d3">
              <summary class="p-acc__q">
                <span>{{ t('pricing.seo.label') }}</span>
                <span class="p-acc__icon" aria-hidden="true"></span>
              </summary>
              <div class="p-acc__body">
                <p class="p-acc__subhead">{{ t('pricing.seo.launchTitle') }}</p>
                <p class="p-acc__lead">{{ t('pricing.seo.launchDesc') }}</p>
                <div class="p-rows__row p-rows__row--boxed">
                  <div>
                    <p class="p-rows__name">{{ t('pricing.seo.ongoing.name') }}</p>
                    <ul class="p-acc__ticks" role="list">
                      <li v-for="(f, i) in seoFeatures" :key="i">{{ f }}</li>
                    </ul>
                  </div>
                  <p class="p-rows__price serif">
                    {{ t('pricing.seo.ongoing.price') }}
                    <span class="p-rows__period">{{ t('pricing.seo.ongoing.period') }}</span>
                  </p>
                </div>
                <p class="p-strip">{{ t('pricing.seo.limit') }}</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section class="p-end">
        <div class="wrap p-end__layout">
          <div v-reveal>
            <h2 class="p-end__title serif">{{ t('pricing.ctaTitle') }}</h2>
            <p class="p-end__sub">{{ t('pricing.ctaSub') }}</p>
            <p class="eyebrow p-end__notes-label">{{ t('pricing.notesLabel') }}</p>
            <ul class="p-end__notes" role="list">
              <li v-for="(n, i) in notes" :key="i">{{ n }}</li>
            </ul>
          </div>

          <div v-reveal class="p-consult reveal-d2">
            <span class="p-consult__tag">{{ t('pricing.consult.tag') }}</span>
            <h3 class="p-consult__title serif">{{ t('pricing.consult.title') }}</h3>
            <p class="p-consult__desc">{{ t('pricing.consult.desc') }}</p>
            <p class="p-consult__price serif">
              {{ t('pricing.consult.price') }}
              <span class="p-consult__duration">· {{ t('pricing.consult.duration') }}</span>
            </p>
            <a :href="`${homePath}#contact`" class="btn btn-primary">{{ t('pricing.consult.cta') }}</a>
          </div>
        </div>
      </section>
    </main>
    <WhatsAppFab />
  </div>
</template>

<style scoped>
/* ─── Header (dark, so the fixed nav stays readable) ─── */
.p-hero {
  background: var(--pine-deep);
  padding: calc(68px + clamp(48px, 8vw, 80px)) 0 clamp(48px, 8vw, 72px);
}
.p-hero__eyebrow { color: var(--honey-soft); }
.p-hero__title {
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--paper);
  margin-top: 14px;
  max-width: 22ch;
}
.p-hero__sub {
  margin-top: 16px;
  max-width: 52ch;
  font-size: clamp(0.98rem, 1.6vw, 1.07rem);
  color: var(--paper-dim);
  line-height: 1.7;
}

/* ─── Sticky in-page wayfinding (sits under the fixed main nav) ─── */
.p-subnav {
  position: sticky;
  top: 68px;
  z-index: 90;
  background: rgba(238, 240, 234, 0.97);
  border-bottom: 1px solid #DCE1D7;
}
.p-subnav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 52px;
}
.p-subnav__links {
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.5vw, 26px);
  overflow-x: auto;
  scrollbar-width: none;
}
.p-subnav__links::-webkit-scrollbar { display: none; }
.p-subnav__links a {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-soft);
  white-space: nowrap;
  transition: color 0.2s var(--ease);
}
.p-subnav__links a:hover { color: var(--pine); }
.p-subnav__cta {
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
.p-subnav__cta:hover { background: var(--honey-soft); }

/* Anchor targets clear the fixed nav (68px) + sticky sub-nav (52px). */
#builds, #plans, #details { scroll-margin-top: 128px; }

/* ─── Legend: development vs hosting ─── */
.p-legend { padding-top: clamp(36px, 6vw, 52px); }
.p-legend__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #fff;
  border: 1px solid #DCE1D7;
  border-radius: 14px;
}
.p-legend__item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: clamp(20px, 3vw, 28px);
}
.p-legend__item + .p-legend__item { border-inline-start: 1px solid #DCE1D7; }
.p-legend__icon {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--paper-2);
  color: var(--pine);
}
.p-legend__icon--server { background: var(--pine); color: var(--paper); }
.p-legend__title { font-size: 1rem; font-weight: 600; color: var(--ink); }
.p-legend__desc {
  margin-top: 4px;
  font-size: 0.92rem;
  color: var(--ink-soft);
  line-height: 1.6;
  max-width: 46ch;
}

/* ─── Kind tag (code vs server) on every priced card ─── */
.p-kind {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--sage);
  background: var(--paper-2);
  padding: 5px 10px;
  border-radius: 6px;
  line-height: 1.3;
  margin-bottom: 14px;
}
.p-kind--dark { color: var(--paper-dim); background: rgba(255, 255, 255, 0.08); }

/* ─── One-time projects ─── */
.p-builds {
  padding: clamp(44px, 7vw, 72px) 0 clamp(56px, 9vw, 88px);
}
.p-builds__grid {
  margin-top: clamp(24px, 4vw, 36px);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(16px, 2.5vw, 24px);
}
.p-card {
  position: relative;
  background: #fff;
  border: 1px solid #DCE1D7;
  border-radius: 14px;
  padding: clamp(24px, 3vw, 32px);
  display: flex;
  flex-direction: column;
}
.p-card--featured { border-color: var(--honey); }
.p-card__badge,
.p-plan__badge {
  position: absolute;
  top: -12px;
  inset-inline-end: clamp(24px, 3vw, 32px);
  background: var(--honey);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 20px;
  line-height: 1.3;
}
.p-card__name {
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--ink);
}
.p-card__price {
  margin-top: 8px;
  font-size: clamp(1.5rem, 2.5vw, 1.9rem);
  font-weight: 500;
  color: var(--pine);
  line-height: 1.15;
}
.p-card__old {
  display: block;
  width: fit-content;
  margin-bottom: 4px;
  font-size: 0.55em;
  color: #9AA69E;
  text-decoration-color: #9AA69E;
}
.p-card__price-note {
  margin-top: 8px;
  font-size: 0.8rem;
  color: var(--sage);
  line-height: 1.5;
}
.p-card__desc {
  margin-top: 12px;
  font-size: 0.93rem;
  color: var(--ink-soft);
  line-height: 1.65;
}
.p-card__features {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid #E7EBE2;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}
.p-card__features li,
.p-acc__ticks li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--ink-soft);
  line-height: 1.5;
}
.p-card__features li::before,
.p-acc__ticks li::before {
  content: '✓';
  flex-shrink: 0;
  color: var(--sage);
  font-weight: 700;
  font-size: 0.85rem;
}
.p-card__cta { margin-top: auto; justify-content: center; }

/* ─── Shared note strip ─── */
.p-strip {
  margin-top: clamp(24px, 4vw, 32px);
  padding: 16px 20px;
  border-inline-start: 3px solid var(--honey);
  background: var(--paper-2);
  border-radius: 8px;
  font-size: 0.94rem;
  color: var(--ink-soft);
  line-height: 1.65;
  max-width: 62ch;
}
.p-strip__link {
  color: var(--pine);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ─── After launch: monthly hosting & maintenance ─── */
.p-plans {
  background: var(--pine);
  color: var(--paper);
  padding: clamp(56px, 9vw, 88px) 0;
}
.p-plans__eyebrow { color: var(--honey-soft); }
.p-plans__title {
  margin-top: 12px;
  font-size: clamp(1.6rem, 3.2vw, 2.2rem);
  font-weight: 400;
  line-height: 1.2;
  color: var(--paper);
  max-width: 26ch;
}
.p-plans__sub {
  margin-top: 14px;
  max-width: 56ch;
  font-size: 0.98rem;
  color: var(--paper-dim);
  line-height: 1.7;
}
.p-plans__grid {
  margin-top: clamp(28px, 4vw, 40px);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(16px, 2.5vw, 24px);
}
.p-plan {
  position: relative;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  padding: clamp(24px, 3vw, 32px);
}
.p-plan--featured { border-color: var(--honey); }
.p-plan__name {
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--paper);
}
.p-plan__price {
  margin-top: 8px;
  font-size: clamp(1.6rem, 2.6vw, 2rem);
  font-weight: 500;
  color: var(--paper);
  line-height: 1.1;
}
.p-plan__period,
.p-rows__period {
  font-size: 0.85rem;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  color: rgba(238, 240, 234, 0.6);
}
.p-rows__period { color: var(--sage); }
[dir="rtl"] .p-plan__period,
[dir="rtl"] .p-rows__period { font-family: 'Cairo', sans-serif; }
.p-plan__features {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.p-plan__features li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.9rem;
  color: rgba(238, 240, 234, 0.85);
  line-height: 1.5;
}
.p-plan__features li::before {
  content: '✓';
  flex-shrink: 0;
  color: rgba(238, 240, 234, 0.6);
  font-weight: 700;
  font-size: 0.85rem;
}
.p-plans__note {
  margin-top: clamp(24px, 4vw, 32px);
  padding: 16px 20px;
  border-inline-start: 3px solid var(--honey-soft);
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  font-size: 0.94rem;
  color: var(--paper-dim);
  line-height: 1.6;
  max-width: 62ch;
}

/* ─── Details accordion ─── */
.p-details {
  padding: clamp(56px, 9vw, 88px) 0;
  border-bottom: 1px solid #D4DAD0;
}
.p-details__layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: clamp(32px, 6vw, 72px);
  align-items: start;
}
.p-details__title {
  margin-top: 12px;
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 400;
  color: var(--pine);
  line-height: 1.2;
}
.p-acc { display: flex; flex-direction: column; }
.p-acc__item { border-top: 1px solid #D4DAD0; padding: 6px 0; }
.p-acc__item:last-child { border-bottom: 1px solid #D4DAD0; }
.p-acc__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  font-family: 'Fraunces', serif;
  font-size: 1.08rem;
  font-weight: 500;
  color: var(--ink);
  list-style: none;
}
[dir="rtl"] .p-acc__q { font-family: 'Cairo', sans-serif; font-weight: 600; }
.p-acc__q::-webkit-details-marker { display: none; }
.p-acc__icon { position: relative; flex-shrink: 0; width: 14px; height: 14px; }
.p-acc__icon::before,
.p-acc__icon::after {
  content: '';
  position: absolute;
  background: var(--honey);
  transition: transform 0.25s var(--ease);
}
.p-acc__icon::before { top: 6px; left: 0; width: 14px; height: 2px; }
.p-acc__icon::after { top: 0; left: 6px; width: 2px; height: 14px; }
.p-acc__item[open] .p-acc__icon::after { transform: scaleY(0); }
.p-acc__body { padding: 0 0 22px; }
.p-acc__body .p-strip { margin-top: 18px; }
.p-acc__defs { display: flex; flex-direction: column; gap: 16px; }
.p-acc__defs dt { font-size: 0.96rem; font-weight: 600; color: var(--ink); }
.p-acc__defs dd {
  margin-top: 4px;
  font-size: 0.92rem;
  color: var(--ink-soft);
  line-height: 1.65;
  max-width: 60ch;
}
.p-acc__body > .p-acc__defs { margin: 0; }
.p-acc__subhead { font-size: 0.96rem; font-weight: 600; color: var(--ink); }
.p-acc__lead {
  margin-top: 4px;
  font-size: 0.94rem;
  color: var(--ink-soft);
  line-height: 1.65;
  max-width: 60ch;
}
.p-acc__ticks { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }

.p-rows { margin-top: 14px; border-top: 1px solid #DCE1D7; }
.p-rows__row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 24px;
  align-items: center;
  padding: 16px 2px;
  border-bottom: 1px solid #DCE1D7;
}
.p-rows__row--boxed {
  margin-top: 16px;
  align-items: start;
  background: #fff;
  border: 1px solid #DCE1D7;
  border-radius: 12px;
  padding: 18px 20px;
}
.p-rows__name { font-size: 0.98rem; font-weight: 600; color: var(--ink); }
.p-rows__desc {
  margin-top: 4px;
  font-size: 0.9rem;
  color: var(--ink-soft);
  line-height: 1.55;
}
.p-rows__side { text-align: end; }
.p-rows__price {
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  font-weight: 500;
  color: var(--pine);
  line-height: 1.15;
  white-space: nowrap;
}
.p-rows__time { margin-top: 4px; font-size: 0.8rem; color: var(--sage); }

/* ─── Closing: good to know + free consultation ─── */
.p-end {
  background: var(--paper-2);
  padding: clamp(56px, 9vw, 88px) 0;
}
.p-end__layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 6vw, 72px);
  align-items: start;
}
.p-end__title {
  font-size: clamp(1.5rem, 2.8vw, 1.9rem);
  font-weight: 400;
  color: var(--pine);
  line-height: 1.25;
}
.p-end__sub {
  margin-top: 12px;
  font-size: 0.96rem;
  color: var(--ink-soft);
  line-height: 1.65;
  max-width: 44ch;
}
.p-end__notes-label { margin-top: 28px; }
.p-end__notes {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.p-end__notes li {
  display: flex;
  align-items: baseline;
  gap: 12px;
  font-size: 0.95rem;
  color: var(--ink-soft);
  line-height: 1.6;
  max-width: 48ch;
}
.p-end__notes li::before {
  content: '';
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sage);
  transform: translateY(-1px);
}
.p-consult {
  background: #fff;
  border: 1px solid var(--honey);
  border-radius: 14px;
  padding: clamp(24px, 4vw, 36px);
}
.p-consult__tag {
  display: inline-block;
  color: var(--honey);
  border: 1px solid var(--honey);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 11px;
  border-radius: 20px;
  line-height: 1.3;
}
.p-consult__title {
  margin-top: 14px;
  font-size: clamp(1.2rem, 2.2vw, 1.45rem);
  font-weight: 400;
  color: var(--pine);
  line-height: 1.3;
}
.p-consult__desc {
  margin-top: 10px;
  font-size: 0.93rem;
  color: var(--ink-soft);
  line-height: 1.65;
}
.p-consult__price {
  margin-top: 16px;
  font-size: clamp(1.6rem, 3vw, 2rem);
  font-weight: 500;
  color: var(--honey);
  line-height: 1;
}
.p-consult__duration {
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--sage);
}
[dir="rtl"] .p-consult__duration { font-family: 'Cairo', sans-serif; }
.p-consult .btn { margin-top: 18px; }

@media (max-width: 860px) {
  .p-legend__grid { grid-template-columns: 1fr; }
  .p-legend__item + .p-legend__item { border-inline-start: none; border-top: 1px solid #DCE1D7; }
  .p-builds__grid { grid-template-columns: 1fr; }
  .p-plans__grid { grid-template-columns: 1fr; }
  .p-details__layout { grid-template-columns: 1fr; gap: 24px; }
  .p-end__layout { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  .p-rows__row { grid-template-columns: 1fr; }
  .p-rows__side { text-align: start; }
  .p-consult .btn { white-space: normal; line-height: 1.3; }
}
</style>
