# Kalkulator kuhinje i ormara – statički sajt za Vercel

Sadržaj:
- index.html – ceo kalkulator (cene: CONFIG_KUHINJA i CONFIG_ORMAR u skripti)
- three.min.js – lokalna kopija 3D biblioteke (koristi se ako CDN nije dostupan)
- vercel.json – podešavanje za statički sajt

## Postavljanje preko GitHub-a
1. Napravite repo i ubacite ova 4 fajla u koren repoa (ne u podfolder).
2. Vercel → Add New → Project → izaberite repo.
3. Framework Preset: **Other**. Build Command: prazno. Output Directory: prazno (ili `.`). Install Command: prazno.
4. Deploy.

## Postavljanje preko CLI
    npm i -g vercel
    cd vercel-kalkulator
    vercel --prod

Linkovi: `/` (izbor), `/#kuhinja`, `/#ormar`.
