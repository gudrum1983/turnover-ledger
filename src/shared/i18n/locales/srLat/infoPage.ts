import { PEOPLE } from '@/shared/constants/people.ts'

export const srLatInfoPage = {
  title: 'O aplikaciji',
  introText: 'KPO knjiga (paušal) pomaže preduzetnicima paušalcima da vode evidenciju o prihodima.',
  introNote:
    'Aplikacija olakšava popunjavanje KPO knjige, posebno kada prihode ostvarujete u stranoj valuti i treba da ih preračunate u srpske dinare.',
  introFeatures:
    'U aplikaciji možete unositi prihode, izračunavati iznose u RSD, pregledati gotov izveštaj, štampati ga ili sačuvati kao PDF, kao i praviti rezervne kopije podataka iz izveštaja i vraćati podatke iz tih kopija.',
  introLanguages:
    'Izveštaj možete pripremiti na srpskom jeziku, latinicom ili ćirilicom. Interfejs je dostupan na ruskom, engleskom i srpskom jeziku.',
  introGuideBeforeLink:
    'Aplikacija je pokrenuta 1. maja 2026. godine. Prilikom njene izrade oslanjala sam se na otvorene materijale o vođenju KPO knjige, uključujući i vodič sa sajta ',
  guideLinkText: 'srb.guide',
  introGuideAfterLink: '.',
  backToApp: 'Na početnu',
  storageTitle: 'Kako se čuvaju podaci',
  storageText:
    'Podaci iz izveštaja, podešavanja jezika i prikaza izveštaja, kao i keširani podaci o valutama, čuvaju se lokalno u vašem pregledaču.',
  storageNote: 'Izveštaji korisnika ne čuvaju se na serveru.',
  storageStatsNote:
    'Da bismo procenili koliko se koriste aplikacija i njene funkcije, beležimo broj poseta, pregleda izveštaja, klikova na dugme „Štampa / PDF“ i konverzija valuta. Iz istog pregledača dnevno beležimo najviše jednu posetu i jedan pregled izveštaja. Prikupljamo i statistiku o korišćenju jezika interfejsa i pisma izveštaja. Čuvamo samo zbirne podatke, bez identifikatora korisnika, ličnih ili finansijskih podataka.',
  storageBackupNote:
    'Podatke iz izveštaja možete izvesti u JSON datoteku i kasnije ih vratiti uvozom te datoteke. Tako možete praviti rezervne kopije i prenositi podatke između pregledača i uređaja. Uvoz je namenjen datotekama koje ste prethodno izvezli iz aplikacije.',
  conversionTitle: 'Kako radi konverzija valuta',
  conversionTextBeforeLink: 'Za preuzimanje liste valuta i preračunavanje iznosa u srpske dinare aplikacija koristi ',
  apiLinkText: 'eksterni API',
  conversionTextAfterLink: '.',
  conversionNote:
    'Pri konverziji se šalju samo podaci potrebni za obračun: valuta, iznos i datum transakcije. Ostali podaci iz izveštaja ne šalju se eksternom API-ju.',
  disclaimerTitle: 'Ograničenje odgovornosti',
  disclaimerText:
    'Aplikacija pomaže u pripremi KPO knjige i ne zamenjuje zvanične izvore, konsultacije sa računovođom ni samostalnu proveru podataka.',
  disclaimerNote:
    'Autor aplikacije ne garantuje neprekidnu dostupnost, tačnost i ažurnost podataka dobijenih iz eksternog API-ja.',
  disclaimerRecommendationBeforeLink:
    'Pre korišćenja obračuna u izveštavanju preporučuje se da kurseve i konačne iznose proverite prema zvaničnim izvorima, na primer prema podacima ',
  bankLinkText: 'Narodne banke Srbije',
  disclaimerRecommendationAfterLink: '.',
  statsTitle: 'Statistika',
  statsNote:
    'Prikupljamo samo zbirne podatke o korišćenju aplikacije. Više informacija potražite u odeljku „Kako se čuvaju podaci“.',
  statsVisits: 'Poseta',
  statsPrints: 'Izveštaja',
  statsConversions: 'Konverzija',
  statsSince: 'Podaci od',
  statsCyrillicShort: 'Ћир {share}',
  statsLatinShort: 'Lat {share}',
  contactTitle: 'Povratne informacije',
  contactText: 'Ako pronađete grešku, uočite netačnost ili želite da predložite poboljšanje, pišite nam na:',
  teamTitle: 'Projektni tim',
  devText: 'Razvoj - ',
  designText: 'Dizajn - ',
  devName: PEOPLE.developer.name.latin,
  designerName: PEOPLE.designer.name.latin,
  github: 'GitHub',
  behance: 'Behance',
  separator: ' ·',
} as const
