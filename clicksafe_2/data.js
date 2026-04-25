/*export const characters = [
  { id: 1, name: "gyerekek (5-11)", questionIds: [0, 1, 2,3,5,6,7,8,9] },
  { id: 2, name: "kamaszok (12-18)", questionIds: [0, 1, 2, 3, 4] },
  { id: 3, name: "fiatal felnőttek (19-25)", questionIds: [] },
  { id: 4, name: "felnőttek (25-60)", questionIds: [] },
  { id: 5, name: "idősek (61-)", questionIds: [] },
];*/
export const characters = [
  {
	id: 1,
    name: "gyerekek (5-11)",
    age: 5,
    color: "kék",
    image: "./assets/picture_5_11.PNG",
    altImage: "./assets/picture_5_11.PNG",
    description: "Játszótéren játszik.",
	questionIds: [0, 1, 2,3,4,5,6,7,8,9] 
  },
  {
	id: 2,
    name: "kamaszok (12-18)",
    age: 12,
    color: "szürke",
    image: "./assets/picture_12_18.PNG",
    altImage: "./assets/picture_12_18.PNG",
    description: "Sokat kerékpározik",
	questionIds: [10, 11, 12,13,14,15,16,17,18,19] 
  },
  {
	id: 3,
    name: "fiatal felnőttek (19-25)",
    age: 19,
    color: "piros",
    image: "./assets/picture_19_25.PNG",
    altImage: "./assets/picture_19_25.PNG",
    description: "Állandóan kirándul",
	questionIds: [20, 21, 22,23,24,25,26,27,28,29] 
  },
  {
	id: 4,
    name: "felnőttek (25-60)",
    age: 25,
    color: "fehér",
    image: "./assets/picture_25_60.PNG",
    altImage: "./assets/picture_25_60.PNG",
    description: "Színházba jár",
	questionIds: [30, 31, 32,33,34,35,36,37,38,39] 
  },
  {
	id: 5,
    name: "Zsuzsi néni",
    age: 76,
    color: "zöld",
    image: "./assets/picture_5.PNG",
    altImage: "./assets/picture_6.PNG",
    description: "Imád kertészkedni és horgolni, de amint a modern világ kütyüiről van szó, sokszor még bizonytalan.",
	questionIds: [40, 41, 42,43,44,45,46,47,48,49] 
  }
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
  
  // =========================
// KAMASZOK (12-18)
// =========================

  {
    id: 10,
    characterId: 2,
    question: "Ádám bántó kommenteket kap a profilján. Nóri szerint miért fontos reagálni rá tudatosan?",
    options: [
      {
        text: "Mert a zaklatás online is ugyanolyan káros, mint offline.",
        next: {
          question: "Mit tanácsol Nóri Ádámnak?",
          options: [
            { text: "Készítsen bizonyítékot és jelentse.", correct: true },
            { text: "Töröljön mindenkit.", correct: false },
            { text: "Írjon vissza dühösen.", correct: false }
          ]
        }
      },
      {
        text: "Mert minden kommentet vissza kell írni.",
        next: {
          question: "Miért nem jó visszaírni?",
          options: [
            { text: "Tovább gerjeszti a helyzetet.", correct: true },
            { text: "A kommentek törlődnek.", correct: false },
            { text: "A zaklatók nem olvassák.", correct: false }
          ]
        }
      },
      {
        text: "Mert a zaklatók csak viccelnek.",
        next: {
          question: "Mit mond Nóri?",
          options: [
            { text: "A „vicc” néha bántalmazás.", correct: true },
            { text: "A viccek mindig ártalmatlanok.", correct: false },
            { text: "A zaklatás nem létezik online.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 11,
    characterId: 2,
    question: "Nórának egy új online „barát” intim témákról akar beszélni. Ádám szerint ez miért gyanús?",
    options: [
      {
        text: "A grooming egyik jele a lassú, személyes irányba terelés.",
        next: {
          question: "Mit kell tennie Nórának?",
          options: [
            { text: "Azonnal hagyja abba a beszélgetést és kérjen segítséget.", correct: true },
            { text: "Tovább beszélgessen.", correct: false },
            { text: "Küldjön magáról képet.", correct: false }
          ]
        }
      },
      {
        text: "Mert unalmas.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "Nem az unalom a jel, hanem a manipuláció.", correct: true },
            { text: "Az unalom = veszély.", correct: false },
            { text: "Unalom = biztonság.", correct: false }
          ]
        }
      },
      {
        text: "Mert minden barát így kezd.",
        next: {
          question: "Nóri szerint miért nem igaz ez?",
          options: [
            { text: "Nem minden barátság indul titkolózással.", correct: true },
            { text: "A titkok normálisak.", correct: false },
            { text: "A barátság mindig intim.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 12,
    characterId: 2,
    question: "Az új srác, akivel Ádám beszél, csak túl tökéletes fotókat használ. Nóri mit gondol?",
    options: [
      {
        text: "Tipikus catfishing jel.",
        next: {
          question: "Mit csináljon Ádám?",
          options: [
            { text: "Ellenőrizze képkereséssel a profilfotót.", correct: true },
            { text: "Adja meg a számát.", correct: false },
            { text: "Találkozzon vele egyből.", correct: false }
          ]
        }
      },
      {
        text: "Biztos fotózásra jár.",
        next: {
          question: "Nóri szerint helyes ez?",
          options: [
            { text: "Nem, a tökéletesség manipuláció is lehet.", correct: true },
            { text: "Igen, a profik így néznek ki.", correct: false },
            { text: "Csak a rossz minőség gyanús.", correct: false }
          ]
        }
      },
      {
        text: "A tökéletes profilok mindig valósak.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "Sok tökéletes profil valójában hamis.", correct: true },
            { text: "Mindenki retusál.", correct: false },
            { text: "A tökéletesség bizonyíték.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 13,
    characterId: 2,
    question: "Nóri kap egy „banki” e-mailt, amiben linkre kell kattintani. Ádám szerint miért gyanús?",
    options: [
      {
        text: "A bank sosem kér adatot linkben.",
        next: {
          question: "Mit kell tennie Nórinak?",
          options: [
            { text: "Belépni a hivatalos weboldalon keresztül.", correct: true },
            { text: "Rákattintani.", correct: false },
            { text: "Továbbküldeni mindenkinek.", correct: false }
          ]
        }
      },
      {
        text: "A levél túl rövid.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "A hossz nem számít, a tartalom a lényeg.", correct: true },
            { text: "A rövid = biztos csalás.", correct: false },
            { text: "A hosszú = csalás.", correct: false }
          ]
        }
      },
      {
        text: "Szép a logó.",
        next: {
          question: "Mit tanácsol Nóri?",
          options: [
            { text: "A logó bárki által másolható.", correct: true },
            { text: "A szép logó hiteles.", correct: false },
            { text: "A ronda logó biztonságos.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 14,
    characterId: 2,
    question: "Ádám barátja mindig irányítani akarja, és bűntudatot kelt. Nóri szerint ez mi?",
    options: [
      {
        text: "Toxikus manipuláció.",
        next: {
          question: "Mit tehet Ádám?",
          options: [
            { text: "Húzza meg a határokat és beszéljen róla valakivel.", correct: true },
            { text: "Hallgasson el mindent.", correct: false },
            { text: "Engedelmeskedjen.", correct: false }
          ]
        }
      },
      {
        text: "Túl sok törődés.",
        next: {
          question: "Miért hibás ez a gondolat?",
          options: [
            { text: "A bűntudatkeltés nem törődés.", correct: true },
            { text: "A törődés mindig manipuláció.", correct: false },
            { text: "A humor = törődés.", correct: false }
          ]
        }
      },
      {
        text: "Csak humor.",
        next: {
          question: "Nóri szerint:",
          options: [
            { text: "A humor nem fájdalmat okoz.", correct: true },
            { text: "Ha fáj, akkor is vicc.", correct: false },
            { text: "A humor mindig durva.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 15,
    characterId: 2,
    question: "Nóri frusztrált, mert úgy érzi, mindenki más izgalmasabb életet él. Ádám szerint ez micsoda?",
    options: [
      {
        text: "FOMO – kimaradástól való félelem.",
        next: {
          question: "Mit tehet Nóri?",
          options: [
            { text: "Tudatos offline programokkal enyhítheti.", correct: true },
            { text: "Folyton frissítse a feedet.", correct: false },
            { text: "Kövesse az összes influencert.", correct: false }
          ]
        }
      },
      {
        text: "Motiváció.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "A FOMO nem motivációs eszköz.", correct: true },
            { text: "Ez erősebbé tesz.", correct: false },
            { text: "Ezt használják a sportolók.", correct: false }
          ]
        }
      },
      {
        text: "Tök normális dolog.",
        next: {
          question: "Mit mond Nóri?",
          options: [
            { text: "A „mindenki jobban él” érzés torzítás.", correct: true },
            { text: "Teljesen igaz minden poszt.", correct: false },
            { text: "A posztok 100% őszinték.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 16,
    characterId: 2,
    question: "Ádámtól privát képet kér valaki. Nóri szerint miért nagyon veszélyes?",
    options: [
      {
        text: "Zsaroláshoz vezethet.",
        next: {
          question: "Mit tegyen Ádám?",
          options: [
            { text: "Utasítsa vissza és beszéljen egy felnőttel.", correct: true },
            { text: "Küldjön egy részletet.", correct: false },
            { text: "Csak később küldje el.", correct: false }
          ]
        }
      },
      {
        text: "Mert nagy helyet foglal.",
        next: {
          question: "Mit mond Nóri?",
          options: [
            { text: "Nem a méret, hanem a veszély számít.", correct: true },
            { text: "A nagy fájl a veszély.", correct: false },
            { text: "A kis kép nem baj.", correct: false }
          ]
        }
      },
      {
        text: "Mert nem elég éles a kép.",
        next: {
          question: "Mi a lényeg?",
          options: [
            { text: "A kép bármikor visszaélhető.", correct: true },
            { text: "Csak az éles képet veszélyes.", correct: false },
            { text: "Homályos kép biztonságos.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 17,
    characterId: 2,
    question: "Ádám rájön, hogy régi posztjai kínosak. Nóri szerint miért fontos ez?",
    options: [
      {
        text: "Mert ezek később befolyásolhatják az életét.",
        next: {
          question: "Mit tegyen?",
          options: [
            { text: "Átnézni és törölni a felesleges posztokat.", correct: true },
            { text: "Minden posztot meghagyni.", correct: false },
            { text: "Mindent privátba tenni gondolkodás nélkül.", correct: false }
          ]
        }
      },
      {
        text: "Mert sok lájkot kap.",
        next: {
          question: "Mit mond Nóri?",
          options: [
            { text: "A lájkok nem számítanak a jövődben.", correct: true },
            { text: "A lájk = érték.", correct: false },
            { text: "A lájk biztonság.", correct: false }
          ]
        }
      },
      {
        text: "Mert senki sem nézi őket.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "A net sok mindent megőriz.", correct: true },
            { text: "A régi posztok eltűnnek.", correct: false },
            { text: "Az internet törli magát.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 18,
    characterId: 2,
    question: "Nóri fejfájást kap a sok görgetéstől. Ádám szerint mi lehet az ok?",
    options: [
      {
        text: "Érzelmi és mentális túlterhelés.",
        next: {
          question: "Mit tehet Nóri?",
          options: [
            { text: "Tartson digitális szüneteket.", correct: true },
            { text: "Még többet nézze.", correct: false },
            { text: "Kapcsolja ki az internetet örökre.", correct: false }
          ]
        }
      },
      {
        text: "A telefon színe.",
        next: {
          question: "Mit mond Ádám?",
          options: [
            { text: "A szín nem okoz ilyen terhelést.", correct: true },
            { text: "A színek mindent irányítanak.", correct: false },
            { text: "A piros veszélyesebb.", correct: false }
          ]
        }
      },
      {
        text: "A wifijel.",
        next: {
          question: "Nóri mit mond?",
          options: [
            { text: "A wifi nem okoz lelki kimerülést.", correct: true },
            { text: "A wifi túl erős.", correct: false },
            { text: "A wifi túl gyenge.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 19,
    characterId: 2,
    question: "Ádám marketplace-en árul. Egy vevő furcsa linket küld „futár” címszóval. Nóri szerint miért gyanús?",
    options: [
      {
        text: "Klasszikus futáros csalás.",
        next: {
          question: "Mit tegyen Ádám?",
          options: [
            { text: "Ne kattintson, csak a platformon belül kommunikáljon.", correct: true },
            { text: "Kattintson, hátha jó.", correct: false },
            { text: "Adja meg a bankkártyát.", correct: false }
          ]
        }
      },
      {
        text: "Mert hosszú a link.",
        next: {
          question: "Mit mond Nóri?",
          options: [
            { text: "A link hossza nem számít, a forrás igen.", correct: true },
            { text: "A rövid link biztonságos.", correct: false },
            { text: "A hosszú link mindig vírus.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl udvarias.",
        next: {
          question: "Miért nem számít az udvariasság?",
          options: [
            { text: "A csalók gyakran túl kedvesek.", correct: true },
            { text: "A kedves emberek nem csalnak.", correct: false },
            { text: "A kedvesség veszélytelen.", correct: false }
          ]
        }
      }
    ]
  },

  // =========================
// FIATAL FELNŐTTEK (19-25)
// =========================

  {
    id: 20,
    characterId: 3,
    question: "Luca értesítést kap: „Gyanús tranzakció, kattints a hitelesítéshez!” Márk szerint miért gyanús?",
    options: [
      {
        text: "A bank soha nem küld hitelesítési linket üzenetben.",
        next: {
          question: "Mit tegyen Luca?",
          options: [
            { text: "Lépjen be a hivatalos appon vagy weboldalon keresztül.", correct: true },
            { text: "Kattintson a linkre, mert sürgős.", correct: false },
            { text: "Küldje tovább másoknak is.", correct: false }
          ]
        }
      },
      {
        text: "Mert hosszú az SMS.",
        next: {
          question: "Miért nem a hossz a lényeg?",
          options: [
            { text: "A tartalom számít, nem a terjedelem.", correct: true },
            { text: "A rövid üzenet mindig hiteles.", correct: false },
            { text: "A hosszú üzenet mindig csaló.", correct: false }
          ]
        }
      },
      {
        text: "Mert este érkezett.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A csalók bármikor küldenek üzenetet – időponttól függetlenül.", correct: true },
            { text: "Csak éjjel veszélyes.", correct: false },
            { text: "A nappali üzenet mindig igaz.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 21,
    characterId: 3,
    question: "Márk online ismerkedik, de a másik fél állandóan halogatja a videóhívást. Luca szerint miért gyanús?",
    options: [
      {
        text: "Mert a csalók kerülik a valódi vizuális megerősítést.",
        next: {
          question: "Mit tegyen Márk?",
          options: [
            { text: "Ne küldjön pénzt vagy adatot, és állítson fel határokat.", correct: true },
            { text: "Küldjön pénzt bizalomépítésként.", correct: false },
            { text: "Adja meg a lakcímét.", correct: false }
          ]
        }
      },
      {
        text: "Mert félénk.",
        next: {
          question: "Mit mond Luca?",
          options: [
            { text: "A félénkség nem magyarázat a teljes elzárkózásra.", correct: true },
            { text: "A félénk emberek biztos valósak.", correct: false },
            { text: "Félénk = hiteles.", correct: false }
          ]
        }
      },
      {
        text: "Mert rossz a kamerája.",
        next: {
          question: "Mi a valódi probléma?",
          options: [
            { text: "A kifogások sorozata veszélyes mintázat.", correct: true },
            { text: "A kamerák mindig rosszak.", correct: false },
            { text: "Videóhívás felesleges.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 22,
    characterId: 3,
    question: "Luca főnökének nevében e-mail érkezik: „Sürgős utalás szükséges.” Márk szerint miért veszélyes?",
    options: [
      {
        text: "Klasszikus Business Email Compromise (BEC) technika.",
        next: {
          question: "Mit tegyen Luca?",
          options: [
            { text: "Hívja fel közvetlenül a főnökét igazolásért.", correct: true },
            { text: "Utalja el gyorsan.", correct: false },
            { text: "Válaszoljon a küldőnek.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl udvarias.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A csalók gyakran túl kedvesek, hogy visszaéljenek a bizalommal.", correct: true },
            { text: "A túl udvariasság biztos ártatlan.", correct: false },
            { text: "A bunkó e-mail mindig csaló.", correct: false }
          ]
        }
      },
      {
        text: "Mert csupa nagybetű.",
        next: {
          question: "Mit tanácsol Luca?",
          options: [
            { text: "A nagybetűzés nem jelzi a hitelességet.", correct: true },
            { text: "A nagybetű hiteles.", correct: false },
            { text: "Csupa kisbetű a veszély.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 23,
    characterId: 3,
    question: "Márk gyanús „videóhívást” kap egy ismerőséről. Luca szerint miért kell óvatosnak lenni?",
    options: [
      {
        text: "Deepfake technológiával könnyen manipulálhatják a képet/hangot.",
        next: {
          question: "Mit tehet Márk?",
          options: [
            { text: "Kérjen egyedi mozdulatot vagy kódolt jelzést.", correct: true },
            { text: "Bízzon vakon a videóban.", correct: false },
            { text: "Osszon meg személyes adatot.", correct: false }
          ]
        }
      },
      {
        text: "A videó mindig valós.",
        next: {
          question: "Mit mond Luca?",
          options: [
            { text: "A videó nem bizonyíték – manipulálható.", correct: true },
            { text: "Ha látod, valós.", correct: false },
            { text: "A hang hamisíthatatlan.", correct: false }
          ]
        }
      },
      {
        text: "A deepfake csak filmben létezik.",
        next: {
          question: "Mi a valóság?",
          options: [
            { text: "Deepfake már közösségi médiában is jelen van.", correct: true },
            { text: "Csak Hollywood használja.", correct: false },
            { text: "Csak politikai célokra.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 24,
    characterId: 3,
    question: "Luca túl sok online meetinget tart, és kimerült. Márk szerint miért történik ez?",
    options: [
      {
        text: "Digitális túlterhelés és kognitív fáradás miatt.",
        next: {
          question: "Mit tehet Luca?",
          options: [
            { text: "Időblokkok, képernyőszünetek bevezetése.", correct: true },
            { text: "Még több multitasking.", correct: false },
            { text: "Csak éjjel dolgozzon.", correct: false }
          ]
        }
      },
      {
        text: "Mert rossz a szék.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A szék nem oldja meg a mentális terhelést.", correct: true },
            { text: "A szék mindent megold.", correct: false },
            { text: "A színek okozzák a fáradást.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl gyors a wifi.",
        next: {
          question: "Mi a valós magyarázat?",
          options: [
            { text: "A wifi sebessége nem okoz kiégést.", correct: true },
            { text: "A gyorsabb wifi veszélyes.", correct: false },
            { text: "A lassú wifi relaxál.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 25,
    characterId: 3,
    question: "Márk „zseniális befektetést” ajánló üzenetet kap. Luca szerint miért kell óvatosnak lenni?",
    options: [
      {
        text: "A gyors meggazdagodást ígérő ajánlatok többsége átverés.",
        next: {
          question: "Mit tegyen Márk?",
          options: [
            { text: "Ellenőrizze a céget, licencet, weboldalt több forrásból.", correct: true },
            { text: "Utaljon gyorsan, nehogy lemaradjon.", correct: false },
            { text: "Megadja a privát kulcsot.", correct: false }
          ]
        }
      },
      {
        text: "Mert a kripto mindig rossz.",
        next: {
          question: "Mit mond Luca?",
          options: [
            { text: "Nem a technológia rossz, hanem a csalók használják ki.", correct: true },
            { text: "A kriptó tiltott.", correct: false },
            { text: "Csak vesztesek használják.", correct: false }
          ]
        }
      },
      {
        text: "Mert NFT-t írnak benne.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "Az NFT említése nem teszi valódivá az ajánlatot.", correct: true },
            { text: "NFT = biztos befektetés.", correct: false },
            { text: "NFT = állami garancia.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 26,
    characterId: 3,
    question: "Luca nyilvános kávézó Wi-Fi-jén akar bankolni. Márk szerint miért rossz ötlet?",
    options: [
      {
        text: "Lehallgatható, ellophatják a bejelentkezési adatokat.",
        next: {
          question: "Mit tegyen inkább?",
          options: [
            { text: "Mobilnetet használjon vagy VPN-t.", correct: true },
            { text: "Jelentkezzen be gyorsan, mielőtt megfigyelik.", correct: false },
            { text: "Kérdezze meg a pincért, hogy biztonságos-e.", correct: false }
          ]
        }
      },
      {
        text: "Mert lassú.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A sebességnek semmi köze a biztonsághoz.", correct: true },
            { text: "Lassú = biztonságos.", correct: false },
            { text: "Gyors = veszélyes.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl sok ember van ott.",
        next: {
          question: "Mi a helyzet a tömeggel?",
          options: [
            { text: "A lényeg a hálózat titkosítása.", correct: true },
            { text: "Ha kevesen vannak, biztonságosabb.", correct: false },
            { text: "Ha sokan vannak, garantáltan jó.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 27,
    characterId: 3,
    question: "Márk állásra jelentkezik, és Luca szerint fontos ellenőriznie a netes jelenlétét. Miért?",
    options: [
      {
        text: "A HR gyakran átnézi a jelöltek online aktivitását.",
        next: {
          question: "Mit tehet Márk?",
          options: [
            { text: "Tisztítsa át a régi posztokat és állítsa privátra, ami nem releváns.", correct: true },
            { text: "Mindent töröljön.", correct: false },
            { text: "Semmit ne csináljon.", correct: false }
          ]
        }
      },
      {
        text: "Mert kevés a tárhelye.",
        next: {
          question: "Miért tévedés ez?",
          options: [
            { text: "A tárhelynek nincs köze a reputációhoz.", correct: true },
            { text: "A tárhely a legfontosabb.", correct: false },
            { text: "Az online jelenlét tárhelyfüggő.", correct: false }
          ]
        }
      },
      {
        text: "Mert a social media kötelező.",
        next: {
          question: "Mit mond Luca?",
          options: [
            { text: "A social media nem kötelező része a karriernek.", correct: true },
            { text: "Profil nélkül nem lehet karriert építeni.", correct: false },
            { text: "A social media nélkül láthatatlan leszel.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 28,
    characterId: 3,
    question: "Luca párja mindenbe beleszól: kivel beszéljen, mit posztoljon. Márk szerint ez mi?",
    options: [
      {
        text: "Abúzus és kontroll, nem törődés.",
        next: {
          question: "Mit lépjen Luca?",
          options: [
            { text: "Húzza meg a határokat és kérjen támogatást.", correct: true },
            { text: "Engedelmeskedjen.", correct: false },
            { text: "Rejtse el a problémát.", correct: false }
          ]
        }
      },
      {
        text: "Normális párkapcsolat.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A kontroll nem szeretet.", correct: true },
            { text: "A normális így néz ki.", correct: false },
            { text: "A féltékenység romantikus.", correct: false }
          ]
        }
      },
      {
        text: "Bizonyíték az igaz szerelemre.",
        next: {
          question: "Mi az igazság?",
          options: [
            { text: "A szerelem nem kontrollt jelent.", correct: true },
            { text: "A kontroll = biztonság.", correct: false },
            { text: "A szerelem = figyelés.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 29,
    characterId: 3,
    question: "Márk új okosotthon-rendszert telepít, de Luca aggódik. Miért?",
    options: [
      {
        text: "Az IoT-eszközök gyakran alapértelmezett jelszóval érkeznek.",
        next: {
          question: "Mit kell elsőként megtenni?",
          options: [
            { text: "Jelszócsere és firmware-frissítés.", correct: true },
            { text: "Meghagyni a gyári jelszót.", correct: false },
            { text: "Megosztani a wifi jelszót mindenkivel.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl modern.",
        next: {
          question: "Mit mond Luca?",
          options: [
            { text: "A modernség nem biztonsági probléma.", correct: true },
            { text: "A modern eszközök veszélyesek.", correct: false },
            { text: "A retró eszközök a legbiztonságosabbak.", correct: false }
          ]
        }
      },
      {
        text: "Mert fehér színű.",
        next: {
          question: "Mit mond Márk?",
          options: [
            { text: "A színnek semmi köze a biztonsághoz.", correct: true },
            { text: "A fehér szín jobb titkosítás.", correct: false },
            { text: "A fekete eszközök hackelhetetlenek.", correct: false }
          ]
        }
      }
    ]
  },
  
  // =========================
// FELNŐTTEK (25-60)
// =========================

  {
    id: 30,
    characterId: 4,
    question: "Kata „banki” e-mailt kap linkkel, hogy frissítse az adatait. Gergő szerint miért veszélyes?",
    options: [
      {
        text: "A bank soha nem kér adatot linkben.",
        next: {
          question: "Mit tegyen Kata?",
          options: [
            { text: "Nyissa meg a hivatalos banki weboldalt, ne a linket.", correct: true },
            { text: "Kattintson, hogy gyorsan megoldja.", correct: false },
            { text: "Továbbítsa a kollégáknak.", correct: false }
          ]
        }
      },
      {
        text: "Mert késő este jött.",
        next: {
          question: "Miért nem számít az időpont?",
          options: [
            { text: "A csalók bármikor küldhetnek üzenetet.", correct: true },
            { text: "Este minden üzenet fura.", correct: false },
            { text: "Reggel mindig biztonságos.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl rövid a levél.",
        next: {
          question: "Mi a lényeg?",
          options: [
            { text: "A tartalom, nem a terjedelem számít.", correct: true },
            { text: "Rövid = ártatlan.", correct: false },
            { text: "Hosszú = csaló.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 31,
    characterId: 4,
    question: "Gergő hihetetlenül olcsó telefont talál egy webshopban. Kata figyelmezteti: miért gyanús?",
    options: [
      {
        text: "Az irreálisan alacsony ár gyakori csalási jel.",
        next: {
          question: "Mit tegyen Gergő?",
          options: [
            { text: "Ellenőrizze a céges adatokat és az értékeléseket több helyen.", correct: true },
            { text: "Vegye meg gyorsan, mielőtt elfogy.", correct: false },
            { text: "Írjon bankkártyaadatot e-mailben.", correct: false }
          ]
        }
      },
      {
        text: "Mert nincs fekete színben.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "A színválaszték nem biztonsági tényező.", correct: true },
            { text: "A fekete a veszélyesebb.", correct: false },
            { text: "A színtelen a biztos.", correct: false }
          ]
        }
      },
      {
        text: "Mert új.",
        next: {
          question: "Miért hibás ez?",
          options: [
            { text: "Új termék is lehet csalás.", correct: true },
            { text: "Csak használt lehet átverés.", correct: false },
            { text: "Az új termék soha nem gyanús.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 32,
    characterId: 4,
    question: "Kata új csoportba kerül Facebookon, és admin privát számot kér tőle. Gergő szerint?",
    options: [
      {
        text: "Gyanús, mert az adminnak nincs szüksége privát számra.",
        next: {
          question: "Mit tegyen Kata?",
          options: [
            { text: "Ne adja meg, inkább lépjen ki a csoportból.", correct: true },
            { text: "Küldje el, hátha fontos.", correct: false },
            { text: "Küldje el a lakcímmel együtt.", correct: false }
          ]
        }
      },
      {
        text: "Talán szeretne kedves lenni.",
        next: {
          question: "Mit mond Gergő?",
          options: [
            { text: "A kedvesség nem ok adatgyűjtésre.", correct: true },
            { text: "A kedves adminnál nincs gond.", correct: false },
            { text: "Minél kedvesebb, annál megbízhatóbb.", correct: false }
          ]
        }
      },
      {
        text: "Lehet, hogy véletlen kérte.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "Nincs „véletlen” adatbekérés.", correct: true },
            { text: "A véletlen mindig igaz.", correct: false },
            { text: "A véletlen kérés normális.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 33,
    characterId: 4,
    question: "Gergő állásra pályázik, Kata szerint miért kell megnéznie a régi posztjait?",
    options: [
      {
        text: "A HR gyakran ellenőrzi az online jelenlétet.",
        next: {
          question: "Mit tegyen?",
          options: [
            { text: "Tegye privátra a személyes posztokat és törölje a kompromittálókat.", correct: true },
            { text: "Töröljön mindent.", correct: false },
            { text: "Semmit ne csináljon.", correct: false }
          ]
        }
      },
      {
        text: "Mert kevés a tárhelye.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "A tárhely nem számít a karrierben.", correct: true },
            { text: "A tárhely dönti el az állást.", correct: false },
            { text: "A tárhely = reputáció.", correct: false }
          ]
        }
      },
      {
        text: "Mert ciki a profilképe.",
        next: {
          question: "Mi a lényeg?",
          options: [
            { text: "A HR nem a profilképet értékeli, hanem a viselkedést.", correct: true },
            { text: "Csak a profilkép számít.", correct: false },
            { text: "A kép dönti el a fizetést.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 34,
    characterId: 4,
    question: "Kata céges e-mailt kap „IT rendszergazdától”, hogy frissítse a jelszavát linkkel. Gergő szerint?",
    options: [
      {
        text: "Belső phishing lehet.",
        next: {
          question: "Mit tegyen?",
          options: [
            { text: "Kérdezze meg közvetlenül az IT-t.", correct: true },
            { text: "Kattintson rá, mert belső.", correct: false },
            { text: "Küldje vissza a jelszót.", correct: false }
          ]
        }
      },
      {
        text: "A rendszergazdák mindig írnak így.",
        next: {
          question: "Mit mond Gergő?",
          options: [
            { text: "A rendszergazdák nem kérnek jelszót soha.", correct: true },
            { text: "Mindig kérnek jelszót.", correct: false },
            { text: "Ritkán kérnek jelszót, de akkor kattintani kell.", correct: false }
          ]
        }
      },
      {
        text: "Ez biztos frissítés.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "A „biztos” szó a csalók kedvenc trükkje.", correct: true },
            { text: "Ha frissítés, mindig kattints.", correct: false },
            { text: "A frissítés adathalászat.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 35,
    characterId: 4,
    question: "Gergőt telefonon keresik: „garantált hozamú kriptobefektetés”. Mit mond Kata?",
    options: [
      {
        text: "A garantált hozam piros zászló, csalás jellegzetes eleme.",
        next: {
          question: "Mit tegyen?",
          options: [
            { text: "Tegye le és ellenőrizze a céget független forrásokból.", correct: true },
            { text: "Utaljon gyorsan.", correct: false },
            { text: "Adja meg a privát kulcsot.", correct: false }
          ]
        }
      },
      {
        text: "Minden befektetés garantált.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "A befektetések sosem garantáltak.", correct: true },
            { text: "A garantáltak a legbiztosabbak.", correct: false },
            { text: "A kripto mindig garantált.", correct: false }
          ]
        }
      },
      {
        text: "A telefonos ajánlat mindig hiteles.",
        next: {
          question: "Mi a gond ezzel?",
          options: [
            { text: "A telefonos megkeresés gyakran csalási technika.", correct: true },
            { text: "A telefonos ajánlat = állami ajánlat.", correct: false },
            { text: "A telefonos ajánlat 100% valós.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 36,
    characterId: 4,
    question: "Kata SMS-t kap: „Kártyája zárolva, kattintson az újraaktiváláshoz”. Gergő szerint miért veszélyes?",
    options: [
      {
        text: "Smishing – SMS alapú adathalászat.",
        next: {
          question: "Mit tegyen Kata?",
          options: [
            { text: "Ellenőrizze a bankját a hivatalos appban.", correct: true },
            { text: "Kattintson gyorsan.", correct: false },
            { text: "Válaszoljon az SMS-re.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl hosszú az SMS.",
        next: {
          question: "Mit mond Gergő?",
          options: [
            { text: "A hossz nem számít.", correct: true },
            { text: "A rövid SMS biztonságos.", correct: false },
            { text: "A hosszú garantáltan kamu.", correct: false }
          ]
        }
      },
      {
        text: "Mert hétvégén jött.",
        next: {
          question: "Miért nem számít az időpont?",
          options: [
            { text: "A csalók 0–24-ben küldenek üzeneteket.", correct: true },
            { text: "Hétköznap nincs csalás.", correct: false },
            { text: "Hétvégén minden link hamis.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 37,
    characterId: 4,
    question: "Gergő új ismerőse mindent tudni akar Katáról, gyors érzelmi nyomást gyakorol. Miért gyanús?",
    options: [
      {
        text: "A túl gyors intimitás manipuláció jele lehet.",
        next: {
          question: "Mit tegyen Kata?",
          options: [
            { text: "Tartsd meg a határokat, ne ossz meg privát infót.", correct: true },
            { text: "Mondjon el mindent.", correct: false },
            { text: "Menjen át személyesen is.", correct: false }
          ]
        }
      },
      {
        text: "Csak barátkozni akar.",
        next: {
          question: "Mit mond Gergő?",
          options: [
            { text: "A barátkozás nem jár sürgetéssel.", correct: true },
            { text: "A barátkozás mindig intenzív.", correct: false },
            { text: "A nyomás jó jel.", correct: false }
          ]
        }
      },
      {
        text: "Ez normális.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "Nem normális, ha valaki túl gyorsan túl sokat akar.", correct: true },
            { text: "Ez a modern világ.", correct: false },
            { text: "Ez a romantika része.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 38,
    characterId: 4,
    question: "Gergő új kamerát vesz a házhoz, de Kata aggódik. Miért?",
    options: [
      {
        text: "A kamerák alapértelmezett jelszóval érkezhetnek.",
        next: {
          question: "Mit kell tenni először?",
          options: [
            { text: "Jelszót változtatni és firmware-t frissíteni.", correct: true },
            { text: "Meghagyni a gyári jelszót.", correct: false },
            { text: "Megosztani a wifi jelszót.", correct: false }
          ]
        }
      },
      {
        text: "Mert fekete a színe.",
        next: {
          question: "Mit mond Kata?",
          options: [
            { text: "A színnek semmi köze a biztonsághoz.", correct: true },
            { text: "A fekete jobb titkosítás.", correct: false },
            { text: "A fehér hackelhetetlen.", correct: false }
          ]
        }
      },
      {
        text: "Mert kicsi.",
        next: {
          question: "Miért mindegy a méret?",
          options: [
            { text: "A biztonság beállítástól függ.", correct: true },
            { text: "A nagy kamera biztonságosabb.", correct: false },
            { text: "A kicsi kamera veszélyes.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 39,
    characterId: 4,
    question: "Kata úgy érzi, kiég az állandó online munkától. Gergő szerint miért?",
    options: [
      {
        text: "A folyamatos értesítések és multitasking mentális túlterhelést okoznak.",
        next: {
          question: "Mit tehet Kata?",
          options: [
            { text: "Értesítés-diéta, időkeretek, offline szünetek.", correct: true },
            { text: "Több multitasking.", correct: false },
            { text: "Éjjel is dolgozzon.", correct: false }
          ]
        }
      },
      {
        text: "Mert régi a monitor.",
        next: {
          question: "Miért tévedés?",
          options: [
            { text: "A kiégés nem az eszköz korától függ.", correct: true },
            { text: "A régi monitor okozza a stresszt.", correct: false },
            { text: "Az új monitor megold mindent.", correct: false }
          ]
        }
      },
      {
        text: "Mert kevés a fényerő.",
        next: {
          question: "Mi a valós ok?",
          options: [
            { text: "A fényerő nem mentális probléma.", correct: true },
            { text: "A magas fényerő égeti az agyat.", correct: false },
            { text: "A sötét mód okozza.", correct: false }
          ]
        }
      }
    ]
  },
// =========================
// IDŐSEK (61-)
// =========================


  {
    id: 40,
    characterId: 5,
    question: "Lilla néni azt mondja, ha valaki bántó üzeneteket ír, az online zaklatás lehet. Mit kell ilyenkor tenni?",
    options: [
      {
        text: "Nem válaszolni, blokkolni és bizonyítékot menteni.",
        next: {
          question: "Mit kér Marci bácsi, hogy még nagyobb biztonságban legyél?",
          options: [
            { text: "Beszélj egy megbízható felnőttel is.", correct: true },
            { text: "Soha többé ne használd a netet.", correct: false },
            { text: "Küldd el neki az összes jelszavadat.", correct: false }
          ]
        }
      },
      {
        text: "Visszaírni, hogy hagyja abba.",
        next: {
          question: "Lilla néni szerint miért nem jó visszaírni?",
          options: [
            { text: "Tovább fokozhatja a zaklatást.", correct: true },
            { text: "Mert lassabban tölt a chat.", correct: false },
            { text: "Mert minden üzenet törlődik.", correct: false }
          ]
        }
      },
      {
        text: "Törölni az egész telefont.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "Az eszköz törlése nem oldja meg a zaklatót.", correct: true },
            { text: "A telefon újraindítása csodát tesz.", correct: false },
            { text: "A zaklató ilyenkor elfelejt téged.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 41,
    characterId: 5,
    question: "Marci bácsi elmagyarázza: a grooming lassú, barátságnak álcázott manipuláció. Mi az egyik jele?",
    options: [
      {
        text: "Ha valaki titkolózásra kér.",
        next: {
          question: "Mit javasol Lilla néni ilyenkor?",
          options: [
            { text: "Azonnal mondd el egy felnőttnek.", correct: true },
            { text: "Tartsd titokban.", correct: false },
            { text: "Kérj még több titkot.", correct: false }
          ]
        }
      },
      {
        text: "Ha valaki matricát küld.",
        next: {
          question: "Mit mond Marci bácsi a matricákról?",
          options: [
            { text: "Az ártatlan üzenetek még nem grooming.", correct: true },
            { text: "Minden matrica veszély.", correct: false },
            { text: "Tiltsd le az összes képet.", correct: false }
          ]
        }
      },
      {
        text: "Ha valaki megdicséri a rajzodat.",
        next: {
          question: "Lilla néni szerint mitől lesz gyanús egy dicséret?",
          options: [
            { text: "Ha túl gyakori és személyes.", correct: true },
            { text: "Ha túl rövid.", correct: false },
            { text: "Ha nincs benne emoji.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 42,
    characterId: 5,
    question: "Lilla néni figyelmeztet: egy hamis profil mögött bárki lehet. Mi az egyik árulkodó jel?",
    options: [
      {
        text: "Lenyúlt vagy stockfotó-szerű profilkép.",
        next: {
          question: "Mit tanácsol Marci bácsi?",
          options: [
            { text: "Fordított képkeresés és óvatosság.", correct: true },
            { text: "Írj neki gyorsan.", correct: false },
            { text: "Add meg a címedet.", correct: false }
          ]
        }
      },
      {
        text: "Sok követő.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "Sok követő nem bizonyít valós személyt.", correct: true },
            { text: "Sok követő = megbízható ember.", correct: false },
            { text: "A követők száma mindig igaz.", correct: false }
          ]
        }
      },
      {
        text: "Mindig kedves hangnem.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "A kedvesség lehet manipuláció is.", correct: true },
            { text: "A kedves emberek mindig valósak.", correct: false },
            { text: "A túl kedves ember biztos rokon.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 43,
    characterId: 5,
    question: "Marci bácsi kapott egy „banki” SMS-t linkkel. Miért gyanús?",
    options: [
      {
        text: "A bank nem kér adatot üzenetben.",
        next: {
          question: "Mit javasol Lilla néni?",
          options: [
            { text: "Mindig a hivatalos oldalon jelentkezz be.", correct: true },
            { text: "Kattints gyorsan.", correct: false },
            { text: "Küldd vissza nekik a jelszót.", correct: false }
          ]
        }
      },
      {
        text: "A színe sárga.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "A szín semmit nem jelent, a tartalom számít.", correct: true },
            { text: "A sárga veszélyes.", correct: false },
            { text: "Csak a piros linkek jók.", correct: false }
          ]
        }
      },
      {
        text: "Rövid az üzenet.",
        next: {
          question: "Mit mond Lilla néni?",
          options: [
            { text: "A rövid üzenet is lehet csalás.", correct: true },
            { text: "A hosszú üzenet mindig igaz.", correct: false },
            { text: "A rövidség garantált biztonság.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 44,
    characterId: 5,
    question: "Lilla néni szerint a doxxing az, amikor valaki közzéteszi a személyes adatodat. Miért veszélyes?",
    options: [
      {
        text: "Biztonsági és lelki kárt okozhat.",
        next: {
          question: "Marci bácsi tanácsa:",
          options: [
            { text: "Ne ossz meg helyadatot, lakcímet online.", correct: true },
            { text: "Ossz meg mindent.", correct: false },
            { text: "Írd ki a címedet a bio-ba.", correct: false }
          ]
        }
      },
      {
        text: "Mert mindenki látja a hobbidat.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "A hobbik nyilvánosak lehetnek, ha nem személyesek.", correct: true },
            { text: "A hobbik mindig titkosak.", correct: false },
            { text: "A doxxing csak hobbi.", correct: false }
          ]
        }
      },
      {
        text: "Mert a betűk nagyok.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "A betűméret irreleváns a veszélyben.", correct: true },
            { text: "A betűk mérete dönt mindent.", correct: false },
            { text: "A nagy betű = biztonság.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 45,
    characterId: 5,
    question: "Lilla néni szerint a FOMO azt jelenti, hogy félsz kimaradni dolgokból. Miért lehet káros?",
    options: [
      {
        text: "Szorongást és túlzott online jelenlétet okozhat.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "Próbáld átfordítani JOMO-ba: örülni a kimaradásnak.", correct: true },
            { text: "Mindig nézd a feedet.", correct: false },
            { text: "Ne aludj.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl sok csokit eszel.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "A csoki nem okoz FOMO-t.", correct: true },
            { text: "A csoki mindent okoz.", correct: false },
            { text: "Csoki = veszély.", correct: false }
          ]
        }
      },
      {
        text: "Mert mindenki híres lesz.",
        next: {
          question: "Marci bácsi tanácsa:",
          options: [
            { text: "A hírnév nem cél, hanem mellékes.", correct: true },
            { text: "Mindenki híres lesz.", correct: false },
            { text: "Ha nem leszel híres, baj van.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 46,
    characterId: 5,
    question: "Marci bácsi szerint minden, amit megosztasz, nyomot hagy. Miért fontos erre figyelni?",
    options: [
      {
        text: "Később visszakerülhet és kellemetlenséget okozhat.",
        next: {
          question: "Lilla néni tanácsa:",
          options: [
            { text: "Gondold át: „Igaz? Tiszteletteljes? Szükséges?”", correct: true },
            { text: "Mindent posztolj.", correct: false },
            { text: "Csak vicces dolgokat posztolj.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl sok helyet foglal.",
        next: {
          question: "Marci bácsi szerint:",
          options: [
            { text: "A digitális tartalom nem foglal helyet fizikailag.", correct: true },
            { text: "Ki kell törölni az egész netet.", correct: false },
            { text: "A tartalom súlya számít.", correct: false }
          ]
        }
      },
      {
        text: "Mert eltűnik örökre.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "Semmi nem tűnik el végleg a netről.", correct: true },
            { text: "Minden törlődik 24 óra után.", correct: false },
            { text: "A törlés örök.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 47,
    characterId: 5,
    question: "Lilla néni aggódik: az okoseszközökben van sérülékenység. Mi az egyik hiba?",
    options: [
      {
        text: "Alapértelmezett jelszók használata.",
        next: {
          question: "Mit javasol Marci bácsi?",
          options: [
            { text: "Azonnal változtasd meg egyedi jelszóra.", correct: true },
            { text: "Hagyd úgy.", correct: false },
            { text: "Írd ki az ajtóra.", correct: false }
          ]
        }
      },
      {
        text: "A túl szép dizájn.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "A dizájn nem jelent veszélyt.", correct: true },
            { text: "A színek miatt hackelnek.", correct: false },
            { text: "Szürke = biztonság.", correct: false }
          ]
        }
      },
      {
        text: "A hangos ébresztő.",
        next: {
          question: "Mit mond Marci bácsi?",
          options: [
            { text: "Az ébresztő nem biztonsági kockázat.", correct: true },
            { text: "A hangerő = veszély.", correct: false },
            { text: "Halk = biztonság.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 48,
    characterId: 5,
    question: "Marci bácsi kapott egy „futárszolgálatos” linket. Miért lehet csapda?",
    options: [
      {
        text: "Banki adatokat kérhet.",
        next: {
          question: "Mit mond Lilla néni?",
          options: [
            { text: "Soha ne add meg banki adatot linkből.", correct: true },
            { text: "Küldd vissza nekik a számod.", correct: false },
            { text: "Próbálj többet fizetni.", correct: false }
          ]
        }
      },
      {
        text: "Mert hosszú az URL.",
        next: {
          question: "Marci bácsi szerint:",
          options: [
            { text: "A hossz nem számít, a forrás számít.", correct: true },
            { text: "A hossz mindig gyanús.", correct: false },
            { text: "Rövid link = biztonság.", correct: false }
          ]
        }
      },
      {
        text: "Mert este érkezett.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "Az időpont nem jelzi a csalást.", correct: true },
            { text: "Csak reggel becsapható.", correct: false },
            { text: "Éjjel minden igaz.", correct: false }
          ]
        }
      }
    ]
  },

  {
    id: 49,
    characterId: 5,
    question: "Lilla néni szerint a sok online inger érzelmi túlterhelést okozhat. Miért?",
    options: [
      {
        text: "Túl gyorsan váltakoznak a tartalmak.",
        next: {
          question: "Mit tanácsol Marci bácsi?",
          options: [
            { text: "„Értesítés-diéta”: csak fontos appok jelezzenek.", correct: true },
            { text: "Kapcsold be minden app értesítését.", correct: false },
            { text: "Ne nézd meg soha a telefonod.", correct: false }
          ]
        }
      },
      {
        text: "Mert túl kicsik a betűk.",
        next: {
          question: "Lilla néni szerint:",
          options: [
            { text: "A betűméret nem hat a mentális terhelésre.", correct: true },
            { text: "A nagy betű biztonságosabb.", correct: false },
            { text: "A kicsi betű okoz szorongást.", correct: false }
          ]
        }
      },
      {
        text: "Mert mindenki sokat posztol.",
        next: {
          question: "Marci bácsi tanácsa:",
          options: [
            { text: "A posztolási mennyiség kevésbé fontos, mint a tartalom.", correct: true },
            { text: "Minél több a poszt, annál jobb.", correct: false },
            { text: "A posztok miatt lesz betegség.", correct: false }
          ]
        }
      }
    ]
  }

  
  
  
];