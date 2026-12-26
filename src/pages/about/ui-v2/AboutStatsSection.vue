<script setup lang="ts">
import { computed } from 'vue'
import { INTL_LOCALES, useLocale } from '@/shared/i18n'
import { formatDateForUi, type AppStats } from '@/shared/lib'
import { IconDocuments, IconEye, IconRefresh } from '@/shared/ui-v2/icons'
import AboutStatCard from './AboutStatCard.vue'
import { getScriptShares } from './scriptShares'

const { stats } = defineProps<{
  /** Итоги анонимной статистики */
  stats: AppStats
}>()

const { t, locale } = useLocale()

const formatNumber = (value: number) => new Intl.NumberFormat(INTL_LOCALES[locale.value]).format(value)

const formatPercent = (value: number) =>
  new Intl.NumberFormat(INTL_LOCALES[locale.value], { style: 'percent', maximumFractionDigits: 0 }).format(value / 100)

// Разбивка по письму в процентах — только когда уже было что печатать.
const printBadges = computed(() => {
  const shares = getScriptShares(stats.printsByScript.srCyr ?? 0, stats.printsByScript.srLat ?? 0)
  if (!shares) return []
  return [
    t('ui.infoPage.statsCyrillicShort', { share: formatPercent(shares.cyrillic) }),
    t('ui.infoPage.statsLatinShort', { share: formatPercent(shares.latin) }),
  ]
})
</script>

<template>
  <section class="AboutStatsSection">
    <div class="AboutStatsSection-Header">
      <div class="AboutStatsSection-Title">
        <h2 class="u-typo-h2-l">{{ t('ui.infoPage.statsTitle') }}</h2>
        <span class="u-text-right u-typo-subtitle-m AboutStatsSection-Note">
          {{ t('ui.infoPage.statsSince') }} {{ formatDateForUi(stats.since || '') }}</span
        >
      </div>
      <p class="AboutStatsSection-Note u-typo-body-l">{{ t('ui.infoPage.statsNote') }}</p>
    </div>
    <div class="AboutStatsSection-Cards">
      <AboutStatCard
        v-if="stats.visits !== undefined"
        class="AboutStatsSection-Card"
        :icon="IconEye"
        :value="formatNumber(stats.visits)"
        :label="t('ui.infoPage.statsVisits')"
      />
      <AboutStatCard
        class="AboutStatsSection-Card"
        :icon="IconRefresh"
        :value="formatNumber(stats.conversions)"
        :label="t('ui.infoPage.statsConversions')"
      />
      <AboutStatCard
        class="AboutStatsSection-Card AboutStatsSection-Card_withBadges"
        :icon="IconDocuments"
        :value="formatNumber(stats.prints)"
        :label="t('ui.infoPage.statsPrints')"
        :badges="printBadges"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.AboutStatsSection {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.AboutStatsSection-Header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.AboutStatsSection-Note {
  color: var(--neutral-600);
}

.AboutStatsSection-Cards {
  display: flex;
  width: fit-content;
  flex-wrap: wrap;
  gap: 24px;
}

.AboutStatsSection-Title {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.AboutStatsSection-Card {
  flex: 1 1 0;
  min-width: 250px;
}

.AboutStatsSection-Card_withBadges {
  min-width: 300px;
}

@media (width < 768px) {
  .AboutStatsSection-Card {
    min-width: 150px;
  }

  .AboutStatsSection-Card_withBadges {
    min-width: 300px;
  }
}
</style>
