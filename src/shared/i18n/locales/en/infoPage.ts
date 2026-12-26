import { PEOPLE } from '@/shared/constants/people.ts'

export const enInfoPage = {
  title: 'About the app',
  introText: 'KPO Book (Paušal) helps entrepreneurs who pay lump-sum tax keep a record of their income.',
  introNote:
    'The app makes it easier to fill in the KPO book, especially when you receive income in a foreign currency and need to convert it to Serbian dinars.',
  introFeatures:
    'You can add income entries, calculate amounts in RSD, preview the completed report, print it or save it as a PDF, and back up and restore your report data.',
  introLanguages:
    'You can generate the report in Serbian using either the Latin or Cyrillic script. The interface is available in Russian, English and Serbian.',
  introGuideBeforeLink:
    'The app was launched on 1 May 2026. When creating it, I relied on open materials about keeping the KPO book, including the guide from ',
  guideLinkText: 'srb.guide',
  introGuideAfterLink: '.',
  backToApp: 'Home',
  storageTitle: 'How data is stored',
  storageText:
    'Your browser stores report data, language and report display settings, and cached currency data locally.',
  storageNote: 'User reports are not stored on the server.',
  storageStatsNote:
    'To measure how often people use the app and its features, we count visits, report views, clicks on the “Print / PDF” button and currency conversions. We count at most one visit and one report view per browser per day. We also track which interface languages and report scripts people use. We store only aggregate statistics, without user IDs, personal information or financial data.',
  storageBackupNote:
    'You can export report data to a JSON file and restore it later by importing the file. This lets you back up your data and transfer it between browsers and devices. Only files previously exported from the app are intended for import.',
  conversionTitle: 'How currency conversion works',
  conversionTextBeforeLink: 'To get the list of currencies and convert amounts to Serbian dinars, the app uses an ',
  apiLinkText: 'external API',
  conversionTextAfterLink: '.',
  conversionNote:
    'For each conversion, the app sends only the currency, amount and transaction date needed for the calculation. No other report data is sent to the external API.',
  disclaimerTitle: 'Disclaimer',
  disclaimerText:
    'The app helps you prepare the KPO book. It does not replace consulting official sources, seeking advice from an accountant or checking the data yourself.',
  disclaimerNote:
    'The author of the app does not guarantee uninterrupted availability, accuracy, or timeliness of data obtained from the external API.',
  disclaimerRecommendationBeforeLink:
    'Before using the calculations in reporting, it is recommended to verify exchange rates and final amounts against official sources, for example the data of the ',
  bankLinkText: 'National Bank of Serbia',
  disclaimerRecommendationAfterLink: '.',
  statsTitle: 'Statistics',
  statsNote: 'We collect only aggregate statistics on app usage. For details, see “How data is stored”.',
  statsVisits: 'Visits',
  statsPrints: 'Reports',
  statsConversions: 'Conversions',
  statsSince: 'Data since',
  statsCyrillicShort: 'Ћир {share}',
  statsLatinShort: 'Lat {share}',
  contactTitle: 'Feedback',
  contactText: 'If you find a bug, spot an inaccuracy or have a suggestion for improvement, email us at:',
  teamTitle: 'Project team',
  devText: 'Development - ',
  designText: 'Design - ',
  devName: PEOPLE.developer.name.latin,
  designerName: PEOPLE.designer.name.latin,
  github: 'GitHub',
  behance: 'Behance',
  separator: ' ·',
} as const
