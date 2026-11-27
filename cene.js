/* =====================================================================
   CENE – KALKULATOR KUHINJE I ORMARA
   Jedino mesto gde se menjaju cene. Sve cene su u RSD.
   Menjajte samo brojeve (i nazive ako treba); ne brišite navodnike i zareze.
   Sve posle "window.CENE =" je čist JSON – isti format kasnije može da vrati
   API iz baze (vidi dokument "Kalkulator – kako se računa cena").
   ===================================================================== */
window.CENE = {
  "valuta": "RSD",
  "kuhinja": {
    "frontovi": [
      { "naziv": "Univer", "cena": 42400, "swatch": "univer", "boja": "#c8955e", "hrapavost": 0.7 },
      { "naziv": "Medijapan MAT", "cena": 54600, "swatch": "mat", "boja": "#8fa39a", "hrapavost": 0.85 },
      { "naziv": "Medijapan SJAJ", "cena": 57800, "swatch": "sjaj", "boja": "#eceeed", "hrapavost": 0.12 },
      { "naziv": "Medijapan RUSTIK", "cena": 70600, "swatch": "rustik", "boja": "#e9e0cf", "hrapavost": 0.75 }
    ],
    "radnePloce": [
      { "naziv": "Univer", "cena": 7600, "swatch": "rp-univer", "boja": "#d6b086", "hrapavost": 0.7 },
      { "naziv": "Kompakt osnovni", "cena": 13900, "swatch": "rp-kompakt", "boja": "#4b5057", "hrapavost": 0.6 },
      { "naziv": "Kompakt premium", "cena": 20500, "swatch": "rp-kompakt-p", "boja": "#2b2d31", "hrapavost": 0.45 },
      { "naziv": "Granit", "cena": 25900, "swatch": "rp-granit", "boja": "#3e3e40", "hrapavost": 0.35 },
      { "naziv": "Kvarc", "cena": 32300, "swatch": "rp-kvarc", "boja": "#f1f0ec", "hrapavost": 0.25 }
    ],
    "klizaci": [
      { "naziv": "Običan klizač - Soft roll", "cena": 550 },
      { "naziv": "Teleskopski klizač", "cena": 1200 },
      { "naziv": "Teleskopski klizač sa usporivačem", "cena": 1200 },
      { "naziv": "Gras Nova pro", "cena": 7200 }
    ],
    "cenaFiokeBezKlizaca": 2400,
    "gornji": {
      "cenaPolice": 1200,
      "vodoravnaDoplata": 6500,
      "frontovi": [
        { "id": "puni", "naziv": "Puni front", "cenaPoKrilu": 0 },
        { "id": "staklo", "naziv": "Al. ram sa staklom", "cenaPoKrilu": 4500 },
        { "id": "ram", "naziv": "Al. ram bez stakla", "cenaPoKrilu": 3200 }
      ],
      "unutrasnjost": [
        { "naziv": "Bela", "boja": "#f4f4f2", "cena": 0 },
        { "naziv": "Svetlo siva", "boja": "#c9cbcd", "cena": 1500 },
        { "naziv": "Antracit", "boja": "#3d4045", "cena": 2000 },
        { "naziv": "Hrast dekor", "boja": "#c49a6c", "cena": 2500 }
      ]
    },
    "donji": {
      "cenaPolice": 1200,
      "sudopere": [
        { "naziv": "60 cm – jedno korito", "sirina": 60, "cena": 9500, "ocednik": false },
        { "naziv": "80 cm – sa ocednikom", "sirina": 80, "cena": 12500, "ocednik": true },
        { "naziv": "90 cm – sa ocednikom", "sirina": 90, "cena": 14500, "ocednik": true },
        { "naziv": "100 cm – sa ocednikom", "sirina": 100, "cena": 16500, "ocednik": true }
      ],
      "masine": [
        { "naziv": "45 cm", "sirina": 45, "cena": 3500 },
        { "naziv": "60 cm", "sirina": 60, "cena": 4000 }
      ],
      "zicani": [
        { "naziv": "Korpa za flaše 15 cm", "sirina": 15, "cena": 4500 },
        { "naziv": "Korpa za flaše 20 cm", "sirina": 20, "cena": 5200 },
        { "naziv": "Cargo korpa 30 cm", "sirina": 30, "cena": 6800 }
      ]
    },
    "usluge": [
      { "naziv": "Usluge električara", "cena": 6000, "ikona": "struja" },
      { "naziv": "Usluge vodoinstalatera", "cena": 6000, "ikona": "voda" }
    ],
    "skriveneStavke": [
      { "naziv": "Prevoz", "cena": 8000 },
      { "naziv": "Silikon", "cena": 1000 },
      { "naziv": "Otvor", "cena": 600 },
      { "naziv": "Sitan okov", "cena": 3300 }
    ],
    "popust": {
      "ukljuceno": false,
      "procenat": 10,
      "do": "",
      "natpis": ""
    }
  },
  "ormar": {
    "korpusPoM2": 9500,
    "frontovi": [
      { "naziv": "Univer", "cenaPoM2": 6500, "swatch": "univer", "boja": "#c8955e", "hrapavost": 0.7 },
      { "naziv": "Univer bela", "cenaPoM2": 6000, "swatch": "bela", "boja": "#f3f2ef", "hrapavost": 0.6 },
      { "naziv": "Medijapan MAT", "cenaPoM2": 11500, "swatch": "mat", "boja": "#8fa39a", "hrapavost": 0.85 },
      { "naziv": "Medijapan SJAJ", "cenaPoM2": 13500, "swatch": "sjaj", "boja": "#e8ecea", "hrapavost": 0.12 },
      { "naziv": "Medijapan RUSTIK", "cenaPoM2": 15500, "swatch": "rustik", "boja": "#e9e0cf", "hrapavost": 0.75 }
    ],
    "ogledaloPoM2": 9000,
    "tipoviVrata": [
      { "id": "krilna", "naziv": "Krilna vrata", "opis": "šarke po krilu", "cenaSarkePoKrilu": 1400 },
      { "id": "klizna", "naziv": "Klizna vrata", "opis": "sistem po metru", "sistemPoMetru": 9000, "sirinaKrila": 100 }
    ],
    "nadgradnja": {
      "cenaPoDelu": 2500
    },
    "rucke": [
      { "naziv": "Bez ručke (tip-on)", "cena": 900, "tip": "bez" },
      { "naziv": "Štangla alu 128 mm", "cena": 450, "tip": "stangla", "boja": "#b9bdc3", "duzina": 12.8 },
      { "naziv": "Štangla crna 192 mm", "cena": 650, "tip": "stangla", "boja": "#1d1f22", "duzina": 19.2 },
      { "naziv": "Dugme", "cena": 350, "tip": "dugme", "boja": "#9aa0a6" },
      { "naziv": "Profil cela visina", "cena": 1800, "tip": "profil", "boja": "#b9bdc3" }
    ],
    "unutrasnjost": [
      { "naziv": "Bela", "boja": "#f4f4f2", "cenaPoM2": 0 },
      { "naziv": "Svetlo siva", "boja": "#c9cbcd", "cenaPoM2": 600 },
      { "naziv": "Antracit", "boja": "#3d4045", "cenaPoM2": 900 },
      { "naziv": "Hrast dekor", "boja": "#c49a6c", "cenaPoM2": 1200 }
    ],
    "policaPoMetru": 2200,
    "cenaSipke": 1500,
    "fiokaKutija": 3200,
    "klizaci": [
      { "naziv": "Soft roll", "cena": 550 },
      { "naziv": "Teleskopski", "cena": 1200 },
      { "naziv": "Teleskopski sa usporivačem", "cena": 1900 },
      { "naziv": "Gras Nova pro", "cena": 7200 }
    ],
    "usluge": [
      { "naziv": "Montaža", "cena": 15000, "ikona": "montaza" },
      { "naziv": "Demontaža starog ormara", "cena": 6000, "ikona": "demontaza" }
    ],
    "skriveneStavke": [
      { "naziv": "Prevoz", "cena": 8000 },
      { "naziv": "Sitan okov", "cena": 2500 }
    ],
    "popust": {
      "ukljuceno": false,
      "procenat": 10,
      "do": "",
      "natpis": ""
    }
  }
};
