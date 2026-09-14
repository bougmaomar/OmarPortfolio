<script setup>
defineProps({ id: String })
const { t } = useI18n()
const localePath = useLocalePath()

// Same source strings as the full pricing page, so prices never drift apart.
const builds = computed(() =>
  [0, 1, 2].map(i => ({
    name: t(`pricing.builds[${i}].name`),
    price: nbspPrice(t(`pricing.builds[${i}].price`)),
    desc: t(`pricing.builds[${i}].desc`),
  }))
)
</script>

<template>
  <section :id="id" class="pp">
    <div class="wrap">
      <div v-reveal class="pp__head">
        <p class="eyebrow">{{ t('pricingPreview.eyebrow') }}</p>
        <h2 class="pp__title serif">{{ t('pricingPreview.title') }}</h2>
      </div>

      <ul class="pp__grid" role="list">
        <li
          v-for="(b, i) in builds"
          :key="i"
          v-reveal
          :class="[`reveal-d${i + 1}`, i === 1 && 'pp__card--featured']"
          class="pp__card"
        >
          <span v-if="i === 1" class="pp__badge">{{ t('pricing.popular') }}</span>
          <h3 class="pp__name">{{ b.name }}</h3>
          <p class="pp__price serif">{{ b.price }}</p>
          <p class="pp__desc">{{ b.desc }}</p>
        </li>
      </ul>

      <div v-reveal class="pp__foot">
        <p class="pp__hosting">
          <PriceKindIcon kind="server" :size="16" />
          {{ t('pricingPreview.hosting') }}
        </p>
        <NuxtLink :to="localePath('/pricing')" class="btn btn-pine">{{ t('pricingPreview.cta') }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pp {
  background: var(--paper);
  padding: clamp(56px, 9vw, 88px) 0;
}
.pp__head { max-width: 56ch; }
.pp__title {
  margin-top: 12px;
  font-size: clamp(1.7rem, 3.5vw, 2.3rem);
  font-weight: 400;
  color: var(--pine);
  line-height: 1.2;
}
.pp__grid {
  margin-top: clamp(28px, 4vw, 40px);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(16px, 2.5vw, 24px);
}
.pp__card {
  position: relative;
  background: #fff;
  border: 1px solid #DCE1D7;
  border-radius: 14px;
  padding: clamp(22px, 3vw, 28px);
}
.pp__card--featured { border-color: var(--honey); }
.pp__badge {
  position: absolute;
  top: -12px;
  inset-inline-end: clamp(22px, 3vw, 28px);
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
.pp__name { font-size: 1rem; font-weight: 600; color: var(--ink); }
.pp__price {
  margin-top: 8px;
  font-size: clamp(1.4rem, 2.4vw, 1.75rem);
  font-weight: 500;
  color: var(--pine);
  line-height: 1.15;
}
.pp__desc {
  margin-top: 10px;
  font-size: 0.92rem;
  color: var(--ink-soft);
  line-height: 1.6;
}
.pp__foot {
  margin-top: clamp(24px, 4vw, 32px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px 28px;
}
.pp__hosting {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.94rem;
  color: var(--ink-soft);
  line-height: 1.5;
}
.pp__hosting svg { flex-shrink: 0; color: var(--sage); }

@media (max-width: 820px) {
  .pp__grid { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  .pp__foot .btn { white-space: normal; line-height: 1.3; }
}
</style>
