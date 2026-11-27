# Kalkulator kuhinje i ormara – statički sajt za Vercel

- index.html   – kalkulator (tekstovi i mere: CONFIG_KUHINJA i CONFIG_ORMAR)
- cene.js      – SVE CENE (jedino mesto za menjanje cena)
- three.min.js – lokalna kopija 3D biblioteke (ako CDN nije dostupan)
- vercel.json  – podešavanje za statički sajt

Vercel: Framework Preset **Other**, Build/Install Command prazno, Output Directory prazno.
Fajlovi moraju biti u korenu repoa. Linkovi: `/`, `/#kuhinja`, `/#ormar`.

Promena cene: izmenite broj u cene.js, commit + push – Vercel sam objavi novu verziju.
