import type { Meta, StoryObj } from '@storybook/vue3-vite'
import colors from './tokens/_colors.scss?raw'

const labels: Record<string, string> = {
  neutral: 'Нейтральные',
  yellow: 'Жёлтые',
  blue: 'Синие',
  green: 'Зелёные',
  red: 'Красные',
  orange: 'Оранжевые',
}

const groups = new Map<string, { name: string; value: string }[]>()
for (const match of colors.matchAll(/^\s*(--([\w-]+)):\s*([^;]+);/gm)) {
  const [, name = '', key = '', value = ''] = match
  const scale = key.replace(/-\d+$/, '')
  const group = scale === key ? 'Базовые' : (labels[scale] ?? scale)
  const tokens = groups.get(group) ?? []
  tokens.push({ name, value: value.trim() })
  groups.set(group, tokens)
}

const meta = {
  title: 'UI-V2-Утилиты/Colors',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Цветовые токены из `src/app/styles/tokens/_colors.scss`. Образцы используют CSS-переменные приложения.',
      },
    },
  },
  render: () => ({
    setup: () => ({ groups: Array.from(groups, ([title, tokens]) => ({ title, tokens })) }),
    template: `
      <div style="display: grid; gap: 32px; color: var(--neutral-900);">
        <section v-for="group in groups" :key="group.title" style="display: grid; gap: 16px;">
          <h2 class="u-typo-title">{{ group.title }}</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr)); gap: 16px;">
            <div v-for="token in group.tokens" :key="token.name"
              style="overflow: hidden; border: 1px solid var(--neutral-200); border-radius: 8px; background: var(--white);">
              <div :style="{ backgroundColor: 'var(' + token.name + ')' }"
                style="height: 80px; border-bottom: 1px solid var(--neutral-200);" />
              <div style="display: grid; gap: 4px; padding: 12px;">
                <code>{{ token.name }}</code>
                <code style="color: var(--neutral-700);">{{ token.value }}</code>
              </div>
            </div>
          </div>
        </section>
      </div>
    `,
  }),
} satisfies Meta

export default meta
export const Default: StoryObj<typeof meta> = { name: 'Палитра' }
