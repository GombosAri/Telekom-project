export const characters = [
  { id: 1, name: "gyerekek (5-11)", questionIds: [0, 1, 2,3,5,6,7,8,9] },
  { id: 2, name: "kamaszok (12-18)", questionIds: [0, 1, 2, 3, 4] },
  { id: 3, name: "fiatal felnőttek (19-25)", questionIds: [] },
  { id: 4, name: "felnőttek (25-60)", questionIds: [] },
  { id: 5, name: "idősek (61-)", questionIds: [] },
];


export const questions = [
  // =========================
  // GYEREKEK (5-11)
  // =========================

  {
    id: 0,
    characterId: 1,
    question: "Emma kap egy sértő üzenetet játék közben. Mit tanácsol neki Dani?",
    options: [
      {
        text: "Ne válaszoljon, készítsen képernyőfotót, majd tiltsa le.",
        next: {
          question: "Emma kivel beszéljen erről?",
          options: [
            { text: "Egy megbízható felnőttel.", correct: true },
            { text: "Egy ismeretlennel a chaten.", correct: false },
            { text: "Senkivel, maradjon titok.", correct: false },
          ],
        },
      },
      {
        text: "Írja vissza, hogy hagyja abba.",
        next: {
          question: "Miért nem jó visszaírni?",
          options: [
            { text: "Mert csak jobban felbátoríthatja a zaklatót.", correct: true },
            { text: "Mert lassú lesz a játék.", correct: false },
            { text: "Mert a telefon lemerül.", correct: false },
          ],
        },
      },
      {
        text: "Törölje le gyorsan az alkalmazást.",
        next: {
          question: "Segít-e a törlés a zaklatás megszűntetésében?",
          options: [
            { text: "Nem, a zaklató újra írhat más platformon.", correct: true },
            { text: "Igen, varázslatosan eltűnik minden gond.", correct: false },
            { text: "Csak hétfőn működik.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 1,
    characterId: 1,
    question: "Dani új „barátja” online nagyon szép profilképeket használ. Emma szerint miért gyanús ez?",
    options: [
      {
        text: "Lehet, hogy stockfotó vagy ellopott kép.",
        next: {
          question: "Mit javasol Emma Daninak?",
          options: [
            { text: "Ellenőrizze visszakereséssel a profilképet.", correct: true },
            { text: "Küldjön gyorsan adatot.", correct: false },
            { text: "Fogadja el azonnal ismerősnek.", correct: false },
          ],
        },
      },
      {
        text: "Mert túl jó a kamera.",
        next: {
          question: "Mitől NEM lesz egy profil valós?",
          options: [
            { text: "Egy drága telefon nem tesz valakit valós személlyé.", correct: true },
            { text: "Ha sok képet tölt fel.", correct: false },
            { text: "Ha régi fotói vannak.", correct: false },
          ],
        },
      },
      {
        text: "Mert kedvesen ír.",
        next: {
          question: "Mit mond Emma a kedvességről?",
          options: [
            { text: "Lehet manipuláció kezdete is.", correct: true },
            { text: "A kedves emberek mindig valósak.", correct: false },
            { text: "A kedvesség bizonyíték mindenre.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 2,
    characterId: 1,
    question: "Emma új online ismerőse titokban szeretne vele beszélni. Dani szerint ez melyik jel?",
    options: [
      {
        text: "Grooming gyanúja.",
        next: {
          question: "Mit tegyen Emma?",
          options: [
            { text: "Hagyja abba a beszélgetést, majd szóljon egy felnőttnek.", correct: true },
            { text: "Titokban tartsa.", correct: false },
            { text: "Küldjön fotót neki.", correct: false },
          ],
        },
      },
      {
        text: "Csak unalom.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "Az unalomnak semmi köze a titkolózáshoz.", correct: true },
            { text: "Az unalom mindig titkot jelent.", correct: false },
            { text: "Titkolózás csak barátság.", correct: false },
          ],
        },
      },
      {
        text: "Valami játékfrissítés.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "A titkolózás nem játékfrissítés, hanem figyelmeztető jel.", correct: true },
            { text: "A frissítés mindig titkos.", correct: false },
            { text: "A titok = játék.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 3,
    characterId: 1,
    question: "Dani szeretné megadni a lakcímét egy új „barátnak”. Emma szerint ez rossz ötlet. Miért?",
    options: [
      {
        text: "Idegenek visszaélhetnek vele.",
        next: {
          question: "Mit tanácsol Emma?",
          options: [
            { text: "Soha ne adj meg lakcímet online.", correct: true },
            { text: "Adj meg mindent.", correct: false },
            { text: "A lakcím publikus.", correct: false },
          ],
        },
      },
      {
        text: "Nem fér bele a chat ablakba.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "A biztonság nem a mérettől függ.", correct: true },
            { text: "A hosszú üzenet mindig veszély.", correct: false },
            { text: "Rövid üzenet = biztonság.", correct: false },
          ],
        },
      },
      {
        text: "A cím nem fontos.",
        next: {
          question: "Miért fontos mégis?",
          options: [
            { text: "A lakcím nagyon érzékeny adat.", correct: true },
            { text: "A lakcím vicces.", correct: false },
            { text: "A lakcím mindegy.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 4,
    characterId: 1,
    question: "Emma gyanús linket kap egy ismeretlen üzenetben. Dani figyelmezteti: miért veszélyes?",
    options: [
      {
        text: "Adathalász oldalra vihet.",
        next: {
          question: "Mit tegyen Emma?",
          options: [
            { text: "Ne kattintson, inkább törölje és jelentse.", correct: true },
            { text: "Lépjen be gyorsan.", correct: false },
            { text: "Küldje tovább.", correct: false },
          ],
        },
      },
      {
        text: "Csúnya a link.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "A veszély nem a kinézettől függ.", correct: true },
            { text: "Csúnya = biztos vírus.", correct: false },
            { text: "Csak szép linkre kattints.", correct: false },
          ],
        },
      },
      {
        text: "Rövid az URL.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "A link hossza nem jelzi a veszélyt.", correct: true },
            { text: "Rövid = mindig rossz.", correct: false },
            { text: "Hosszú = mindig rossz.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 5,
    characterId: 1,
    question: "Dani fél, hogy kimarad valamiből (FOMO). Mit mond neki Emma?",
    options: [
      {
        text: "Ez szorongást okozhat, ha túl sokat nézi a netet.",
        next: {
          question: "Mit javasol Emma?",
          options: [
            { text: "Tudatos pihenőket, offline időt.", correct: true },
            { text: "Görgess még többet.", correct: false },
            { text: "Hagyd abba az alvást.", correct: false },
          ],
        },
      },
      {
        text: "Ez csak a felnőttek baja.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "A FOMO minden korosztályt érinthet.", correct: true },
            { text: "Csak a tanárokra jellemző.", correct: false },
            { text: "Csak 50 év felett van.", correct: false },
          ],
        },
      },
      {
        text: "FOMO csak hétvégén van.",
        next: {
          question: "Emma szerint:",
          options: [
            { text: "A FOMO nem napszakhoz kötött.", correct: true },
            { text: "A FOMO csak hajnalban van.", correct: false },
            { text: "A FOMO csak délután létezik.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 6,
    characterId: 1,
    question: "Emma megijed, mert rákeresett a nevére és régi képei feljöttek. Mit mond Dani?",
    options: [
      {
        text: "Minden, amit feltöltesz, megmaradhat.",
        next: {
          question: "Mit tehet Emma a jövőben?",
          options: [
            { text: "Gondolja át, mit oszt meg.", correct: true },
            { text: "Osszon meg mindent.", correct: false },
            { text: "Semmit se posztoljon soha többé.", correct: false },
          ],
        },
      },
      {
        text: "Törlődik 10 perc után.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "A törlés gyakran nem végleges.", correct: true },
            { text: "10 perc után új élet kezdődik.", correct: false },
            { text: "A net magától töröl.", correct: false },
          ],
        },
      },
      {
        text: "Csak akkor marad meg, ha híres vagy.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "Nem kell híresnek lenni ahhoz, hogy tartalmak fennmaradjanak.", correct: true },
            { text: "Csak hírességeknek van múltjuk.", correct: false },
            { text: "Ha nem vagy híres, nem számít semmi.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 7,
    characterId: 1,
    question: "Dani új alkalmazást töltene le, ami sok adatot kér. Emma szerint mit kell tenni?",
    options: [
      {
        text: "Megnézni, pontosan milyen adatokat kér.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "Ha felesleges adatot kér, ne telepítsd.", correct: true },
            { text: "Töltsd le mindenképp.", correct: false },
            { text: "Add meg a bankszámlád.", correct: false },
          ],
        },
      },
      {
        text: "Elfogadni mindent.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "Soha ne fogadj el adatkérést gondolkodás nélkül.", correct: true },
            { text: "Az adatlap nem fontos.", correct: false },
            { text: "Minél több adatot adj meg.", correct: false },
          ],
        },
      },
      {
        text: "Letiltani a telefont.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "A telefon letiltása nem megoldás.", correct: true },
            { text: "Ha lezárod, eltűnik a veszély.", correct: false },
            { text: "Egy napig ne nyisd ki.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 8,
    characterId: 1,
    question: "Valaki játékban megkéri Danit, hogy beszéljen vele privátban. Emma szerint mitől lehet ez gyanús?",
    options: [
      {
        text: "Pénzt, adatot vagy személyes infót akarhat.",
        next: {
          question: "Mit tegyen Dani?",
          options: [
            { text: "Ne menjen át privátba, és ne adjon meg semmit.", correct: true },
            { text: "Menjen át, hátha jó fej.", correct: false },
            { text: "Hívja fel videón.", correct: false },
          ],
        },
      },
      {
        text: "Jobb grafika miatt.",
        next: {
          question: "Mit mond Emma?",
          options: [
            { text: "A grafika nem jelzi a veszélyt.", correct: true },
            { text: "A grafika jelzi a szándékot.", correct: false },
            { text: "A grafika mindent tud.", correct: false },
          ],
        },
      },
      {
        text: "Frissítéshez kell.",
        next: {
          question: "Dani megérti, hogy…",
          options: [
            { text: "A frissítés nem ok privát chatre.", correct: true },
            { text: "A frissítés egy külön világ.", correct: false },
            { text: "Frissítés = biztonság.", correct: false },
          ],
        },
      },
    ],
  },

  {
    id: 9,
    characterId: 1,
    question: "Emma sok időt tölt a telefonján, Dani szerint miért baj ez?",
    options: [
      {
        text: "Érzelmi kimerültséget okozhat.",
        next: {
          question: "Mit tehet Emma?",
          options: [
            { text: "Tartson képernyőmentes időszakokat.", correct: true },
            { text: "Többet görgessen.", correct: false },
            { text: "Minden appot bekapcsoljon éjszakára.", correct: false },
          ],
        },
      },
      {
        text: "Rossz az akku.",
        next: {
          question: "Mit mond Dani?",
          options: [
            { text: "Az érzelmi túlterhelés nem az akkutól függ.", correct: true },
            { text: "Erős akku = nincs baj.", correct: false },
            { text: "Gyenge akku = biztonság.", correct: false },
          ],
        },
      },
      {
        text: "Drága az internet.",
        next: {
          question: "Emma megérti:",
          options: [
            { text: "Az internet ára nem befolyásolja a lelki terhelést.", correct: true },
            { text: "Drágább net ➝ több szorongás.", correct: false },
            { text: "Olcsó net ➝ több veszély.", correct: false },
          ],
        },
      },
    ],
  },
];