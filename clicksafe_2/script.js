import { characters, questions } from "./data.js";
const tudastarData = [
  {
    "id": "tarsas",
    "title": "Társas és kapcsolati veszélyek",
    "intro": "Az online tér ma már a társas élet egyik legfontosabb színtere, ezért a bántalmazás, manipuláció és hamis identitások is könnyebben elérik a felhasználókat.",
    "sections": [
      {
        "id": "zaklatas",
        "title": "Online zaklatás (cyberbullying)",
        "paragraphs": [
          "Az online világ ma már az egyik legfontosabb hely, ahol a fiatalok beszélgetnek és kapcsolatot építenek. Bár gyors és kényelmes, sok veszélyt is rejt. Ezek közül az egyik leggyakoribb az online zaklatás, amely megjelenhet bántó kommentek, sértő üzenetek vagy fenyegetések formájában.",
          "Az interneten a kellemetlen tartalmak nagyon gyorsan terjednek, és az érintettek sokszor már akkor is szoronganak miattuk, amikor nincsenek online. A cyberbullying azért különösen nehéz, mert állandó jelenlétet jelent, és az áldozat nehezen tud tőle elszakadni."
        ]
      },
      {
        "id": "hamis",
        "title": "Hamis identitások, grooming és catfishing",
        "paragraphs": [
          "Komoly veszélyt jelentenek azok is, akik hamis profilt használnak azért, hogy mások bizalmába férkőzzenek. A grooming során egy idegen barátkozásnak álcázva közeledik, majd lassan egyre személyesebb beszélgetésekbe vonja be az áldozatot.",
          "A kapcsolat idővel irányítóvá válhat, és akár zsarolásba vagy érzelmi kihasználásba torkollhat. A catfishing hasonló jelenség: ilyenkor valaki teljesen kitalált személyazonosságot hoz létre, így próbál megtéveszteni másokat érzelmi vagy anyagi előnyért. Ezek különösen alattomos veszélyek, mert lassan, apránként épülnek fel."
        ]
      },
      {
        "id": "atveres",
        "title": "Manipulatív üzenetek, adathalászat és doxxing",
        "paragraphs": [
          "Az online felületek teret adnak különféle adathalász csalásoknak is. A csaló gyakran ismerősnek, rokonnak vagy online ismerkedőnek adja ki magát, hogy a bizalmunkba férkőzzön.",
          "Miután elhiszszük, hogy valódi személy, megtévesztő linkekkel vagy sürgető üzenetekkel próbál pénzt vagy érzékeny adatot kicsalni. Ezzel összefügg a doxxing is, amikor valaki szándékosan hozza nyilvánosságra más privát adatait vagy képeit. Ez súlyos lelki terhet jelenthet, hiszen az áldozat fenyegetve érezheti magát."
        ]
      },
      {
        "id": "visszaeles",
        "title": "Privát tartalmak és bizalommal való visszaélés",
        "paragraphs": [
          "A személyes, bizalmas tartalmakkal való visszaélés is egyre gyakoribb. Előfordul, hogy valaki intim vagy privát képet küld másnak bizalomból, amit aztán zsarolásra használnak fel.",
          "Az ilyen helyzeteket sokszor szégyenérzet kíséri, ami miatt az érintettek nem mernek segítséget kérni. Pedig nagyon fontos, hogy ilyen esetben ne maradjunk egyedül, és mielőbb szóljunk megbízható felnőttnek vagy szakembernek."
        ]
      },
      {
        "id": "kozossegi",
        "title": "Közösségi média, önkép és digitális lábnyom",
        "paragraphs": [
          "A közösségi média további pszichés terhet jelenthet. Sokszor látunk olyan posztokat, amelyekből úgy tűnik, mások élete sokkal szebb és tökéletesebb. Ezek azonban gyakran megszerkesztett pillanatok, mégis könnyen összehasonlítjuk velük saját mindennapjainkat.",
          "Ez csökkentheti az önbizalmat, erősítheti a bizonytalanságot és akár tartós szorongást is okozhat. A digitális lábnyomunk — vagyis az, amit az interneten rólunk találni lehet — pedig hosszú évekre meghatározhatja, hogyan látnak minket mások. Egy rosszul megválasztott poszt vagy üzenet akár később, tanulás vagy munka során is gondot okozhat."
        ]
      },
      {
        "id": "osszefoglalo",
        "title": "Mit érdemes megjegyezni?",
        "paragraphs": [
          "Összességében a társas veszélyek legfőbb forrása az interneten a manipuláció, a hamis identitások, a bizalommal való visszaélés, valamint a tartalmak gyors és ellenőrizhetetlen terjedése. A tudatosság, a visszafogott adatmegosztás és a saját határaink ismerete elengedhetetlen a biztonsághoz.",
          "Emellett nagyon fontos, hogy ha baj van, időben kérjünk segítséget."
        ]
      }
    ]
  },
  {
    "id": "mentalis",
    "title": "Mentális és pszichológiai hatások",
    "intro": "Az állandó online jelenlét sokaknál stresszt, összehasonlítást, magányt és koncentrációs problémákat erősít fel.",
    "sections": [
      {
        "id": "allando-jelenlet",
        "title": "Állandó jelenlét és értesítési nyomás",
        "paragraphs": [
          "Az online tér nemcsak a társas kapcsolatainkat befolyásolja, hanem a lelki állapotunkat is. A közösségi médiában és az üzenetküldőkben sokan azt érzik, hogy mindig jelen kell lenniük. Állandóan figyelik az értesítéseket, gyorsan válaszolnak, és attól tartanak, hogy valamiről lemaradnak.",
          "Ez a folyamatos készenléti állapot könnyen vezethet stresszhez és érzelmi kimerüléshez."
        ]
      },
      {
        "id": "fomo",
        "title": "FOMO és összehasonlítás",
        "paragraphs": [
          "A FOMO, vagyis a kimaradástól való félelem, sokakra jellemző. A közösségi média azt a látszatot kelti, hogy mások folyamatosan érdekes és sikeres dolgokat csinálnak.",
          "Mivel a platformokon általában csak az élet legjobb pillanatai jelennek meg, az emberek hajlamosak azt hinni, hogy a saját életük kevésbé izgalmas vagy értékes. Ez torzíthatja a valóságérzékelést, csökkentheti az önbizalmat és növelheti a szorongást."
        ]
      },
      {
        "id": "visszajelzes",
        "title": "Lájkok, visszajelzés és önbizalom",
        "paragraphs": [
          "A lájkok és követők száma sok fiatal számára fontos megerősítés. Ha egy bejegyzés nem kap elég figyelmet, az könnyen negatív érzéseket vált ki.",
          "A bántó kommentek vagy kritikus megjegyzések tartós lelki sebeket is okozhatnak. Az ilyen tapasztalatok hatása gyakran nem múlik el gyorsan."
        ]
      },
      {
        "id": "felreertesek",
        "title": "Félreértések és érzelmi hullámzás",
        "paragraphs": [
          "Az is problémát jelent, hogy az online kommunikációból hiányoznak a személyes beszélgetésekre jellemző nonverbális jelek — például a hangsúly vagy az arckifejezés. Emiatt könnyen félreértések alakulhatnak ki.",
          "A közösségi média hírfolyama pedig gyakran egymás után mutat nagyon különböző érzelmi töltetű tartalmakat, ami érzelmi hullámzást okoz, és hosszabb távon kimeríti az embert."
        ]
      },
      {
        "id": "magany",
        "title": "Magány, függőség és alvásromlás",
        "paragraphs": [
          "Sokan arról számolnak be, hogy minél többet használják az internetet, annál magányosabbnak érzik magukat. Bár sok emberrel vannak kapcsolatban online, ezek a kapcsolatok gyakran felszínesek, és nem adnak valódi érzelmi támaszt.",
          "A digitális tér függőséget is kialakíthat. Az értesítések és az új tartalmak dopaminlöketeket adnak, ami miatt egyre nehezebb letenni a telefont. Ez ronthatja a koncentrációt, a tanulást és az alvást is — különösen, ha lefekvés előtt is sok időt töltünk a kijelző előtt."
        ]
      },
      {
        "id": "egyensuly",
        "title": "Egészséges egyensúly",
        "paragraphs": [
          "Összességében az online jelenlét mentális hatásai sokrétűek: növelhetik a szorongást, csökkenthetik az önbizalmat, torzíthatják a valóságról alkotott képet és fokozhatják a magányt.",
          "Fontos megtalálni az egészséges egyensúlyt a digitális és a való élet között."
        ]
      }
    ]
  },
  {
    "id": "adatvedelem",
    "title": "Adatvédelemmel és identitással kapcsolatos veszélyek",
    "intro": "A személyes adataink, jelszavaink és digitális lábnyomunk könnyen visszaélések célpontjává válhatnak.",
    "sections": [
      {
        "id": "adatgyujtes",
        "title": "Láthatatlan adatgyűjtés",
        "paragraphs": [
          "A digitális világban rengeteg információ gyűlik rólunk még akkor is, ha ezt nem vesszük észre. Az alkalmazások, weboldalak és különböző online szolgáltatások számos adatot tárolhatnak: személyes információkat, érdeklődési köröket, tartózkodási helyet, keresési előzményeket és sok más tevékenységet.",
          "Ezekből az adatokból nagyon pontos képet lehet kialakítani rólunk. Bár ennek célja néha ártalmatlannak tűnik, valójában ezek az adatok rendkívül érzékenyek, és rossz kezekbe kerülve könnyen visszaéléseket eredményezhetnek."
        ]
      },
      {
        "id": "jelszavak",
        "title": "Gyenge és újrahasznált jelszavak",
        "paragraphs": [
          "Az egyik leggyakoribb veszély, hogy a felhasználók gyenge vagy újrahasznált jelszavakat használnak. Ha egy ilyen jelszó valahol kiszivárog, a támadók könnyen hozzáférhetnek más fiókokhoz is.",
          "Egy feltört e-mail vagy közösségi fiók nemcsak privát üzeneteket, képeket és fontos adatokat árulhat el, hanem lehetőséget ad arra is, hogy az elkövető a nevünkben kommunikáljon."
        ]
      },
      {
        "id": "identitaslopas",
        "title": "Identitáslopás és spear phishing",
        "paragraphs": [
          "A másik jelentős veszély az identitáslopás, amikor valaki a mi személyes adatainkat használja fel új fiókok vagy szolgáltatások létrehozására. Ilyenkor a támadó a mi nevünkkel, e-mail címünkkel, telefonszámunkkal vagy más adatainkkal él vissza.",
          "Ezek a helyzetek sokszor úgy kezdődnek, hogy a támadó személyre szabott, megtévesztő üzeneteket küld. Az érintett azért hiszi el az üzenet valódiságát, mert az adathalász már rendelkezik bizonyos információkkal róla."
        ]
      },
      {
        "id": "digitalislabnyom",
        "title": "Digitális lábnyom és tartós nyomok",
        "paragraphs": [
          "A digitális lábnyom szintén komoly tényező. Minden komment, kép és bejegyzés, amit feltöltünk, nyomot hagy, és később bárki megtalálhatja. Sokszor még a törölt tartalmak is visszakerülhetnek, ha valaki korábban elmentette őket.",
          "Ezek a régi tartalmak akár évekkel később is gondot okozhatnak, például egy állásinterjún, iskolai eljárásban vagy más fontos helyzetben."
        ]
      },
      {
        "id": "lelki-hatas",
        "title": "Bizalomvesztés és lelki következmények",
        "paragraphs": [
          "Az adatvédelem megsértése nem csak technikai kockázat, hanem lelki és pszichológiai hatása is jelentős. Sokan, akiknek feltörték a fiókját vagy visszaéltek az adataikkal, hosszú időre elvesztik a bizalmukat az online szolgáltatásokban.",
          "Gyakran érzik azt, hogy már nem ők irányítják az életüket, és ez tartós szorongást okozhat. Még súlyosabb a helyzet, ha valaki személyes vagy intim tartalmakat tesz közzé a beleegyezésünk nélkül."
        ]
      },
      {
        "id": "vedekezes",
        "title": "Védekezési lépések",
        "paragraphs": [
          "A védekezéshez fontos, hogy mindenki megtanulja, hogyan kezelje biztonságosan az adatait. A legfontosabb lépések közé tartozik az erős, egyedi jelszavak használata, lehetőleg jelszókezelő segítségével. Emellett minden fontos fiókon ajánlott bekapcsolni a kétlépcsős azonosítást (2FA).",
          "Hasznos, ha rendszeresen átnézzük a fiókjaink adatvédelmi beállításait, töröljük a régi vagy felesleges alkalmazásengedélyeket, és időnként rákeresünk a saját nevünkre az interneten. Ha fiókfeltörést gyanítunk, az első lépés a jelszócsere, majd az összes aktív eszköz kijelentkeztetése, a 2FA bekapcsolása és a gyanús bejelentkezések ellenőrzése."
        ]
      }
    ]
  },
  {
    "id": "technikai",
    "title": "Technikai és kiberbiztonsági fenyegetések",
    "intro": "A vírusok, zsarolóvírusok, hálózati támadások és gyengén védett eszközök a mindennapi digitális életet is veszélyeztetik.",
    "sections": [
      {
        "id": "malware",
        "title": "Kártevők és fertőzött letöltések",
        "paragraphs": [
          "A technikai és kiberbiztonsági veszélyek azért jelentenek ma ekkora problémát, mert az életünk nagy része digitális eszközökhöz kötődik. Szinte mindent online intézünk: üzenetküldést, tanulást, bankolást, vásárlást.",
          "A rosszindulatú programok, vagyis a vírusok, trójaiak, kémprogramok és zsarolóvírusok úgy jutnak be, hogy sokszor észre sem vesszük. Elég egy fertőzött e-mail melléklet, egy megtévesztő letöltés vagy egy gyanús link, és máris megfertőződhet az eszköz."
        ]
      },
      {
        "id": "ransomware",
        "title": "Zsarolóvírusok",
        "paragraphs": [
          "A zsarolóvírusok különösen veszélyesek, mert titkosítják a fájlokat, és pénzt követelnek a visszaállításért. Sok áldozat fizet is, de gyakran még így sem kapja vissza az adatait.",
          "A támadók számára ez gyors és hatékony módszer, az áldozatok számára viszont rendkívül ijesztő és káros élmény."
        ]
      },
      {
        "id": "halozat",
        "title": "Hálózati támadások és sebezhetőségek",
        "paragraphs": [
          "A hálózati támadások egy másik gyakori forma. Ilyenkor a támadók hatalmas mennyiségű hamis forgalmat irányítanak egy szerverre, amitől az leáll vagy elérhetetlenné válik. Emellett előfordulhat adatlehárítás is, amikor titkosítatlan kapcsolat esetén mások elolvassák a kommunikációt.",
          "Sok gondot okoznak a szoftversebezhetőségek is: ha valaki elavult programot vagy rosszul beállított rendszert használ, akkor a támadók könnyen megtalálják a gyenge pontot."
        ]
      },
      {
        "id": "iot",
        "title": "Okoseszközök és otthoni hálózatok",
        "paragraphs": [
          "Külön problémát jelentenek az okoseszközök (IoT), például a kamerák, okoshangszórók vagy intelligens lámpák. Ezeket sokszor gyenge jelszóval árulják, vagy a felhasználók nem frissítik őket.",
          "Így egy támadó akár hozzáférhet a kamera képéhez, módosíthatja az eszköz működését, vagy belépési pontként használhatja az otthoni hálózatba."
        ]
      },
      {
        "id": "kontrollvesztes",
        "title": "Érzelmi hatások és kontrollvesztés",
        "paragraphs": [
          "Nem szabad elfelejteni, hogy a kiberincidenseknek érzelmi hatása is van. Ha valakinek feltörik a fiókját vagy tönkremegy a rendszere, az erős bizonytalanságot és kontrollvesztést élhet át.",
          "Ráadásul a helyreállítás sok időt, energiát és néha pénzt is igényel."
        ]
      },
      {
        "id": "gyakorlat",
        "title": "Gyakorlati védekezés",
        "paragraphs": [
          "A védekezés egyik alapja az automatikus frissítések bekapcsolása, hiszen ezek foltozzák be a szoftverhibákat. Fontos az antivírus és tűzfal használata, valamint az, hogy csak megbízható helyről töltsünk le programokat.",
          "Otthoni Wi‑Fi esetén használjunk erős jelszót és WPA2/3 titkosítást. Nyilvános Wi‑Fi‑n ne intézzünk érzékeny ügyeket, és ha muszáj, használjunk VPN‑t. Az okoseszközökön cseréljük le a gyári jelszót, kapcsoljuk ki a felesleges távoli elérést, és ha lehet, tartsuk őket külön hálózaton."
        ]
      }
    ]
  },
  {
    "id": "penzugyi",
    "title": "Pénzügyi veszélyek és csalások",
    "intro": "A banki üzenetek, hamis webáruházak, piactéri csalók és feltört fiókok mind pénzügyi veszteséghez vezethetnek.",
    "sections": [
      {
        "id": "online-penzugyek",
        "title": "Miért veszélyes az online pénzügy?",
        "paragraphs": [
          "Napjainkban egyre több pénzügyi ügyet intézünk online, és ezzel párhuzamosan a csalások is gyorsan terjednek. A digitális fizetés kényelmes, de a támadók számára is könnyű terep, mert gyakran a figyelmetlenségre, a sietségre és a bizalomra építenek."
        ]
      },
      {
        "id": "hamis-webaruhaz",
        "title": "Hamis webáruházak",
        "paragraphs": [
          "Gyakoriak a hamis webáruházak, amelyek olcsó vagy nehezen beszerezhető termékeket kínálnak. A vásárló előre fizet, de a termék soha nem érkezik meg, vagy teljesen más minőségű árut kap."
        ]
      },
      {
        "id": "piacteri",
        "title": "Piactéri és átutalásos csalások",
        "paragraphs": [
          "Az online piactereken is sok a csaló. Eladóként gyakran előreutalást kérnek egy nem létező termékért, vásárlóként pedig hamis futárszolgálatos vagy fizetési linkes üzenetekkel próbálnak adatokat vagy pénzt kicsalni."
        ]
      },
      {
        "id": "feltort-fiok",
        "title": "Feltört fiókokból érkező pénzkérések",
        "paragraphs": [
          "A közösségi médiában is gyakori a csalás, amikor egy feltört fiókból írnak, és azt állítják, hogy egy ismerős sürgősen pénzt kér. Az ilyen üzenetek sokszor érzelmi nyomást alkalmaznak."
        ]
      },
      {
        "id": "szegyen",
        "title": "Anyagi és lelki következmények",
        "paragraphs": [
          "A pénzügyi csalások nemcsak anyagi, hanem lelki terhet is okoznak. Sok áldozat szégyelli, hogy bedőlt a trükknek, emiatt későn kér segítséget vagy nem tesz feljelentést."
        ]
      },
      {
        "id": "megelozes",
        "title": "Megelőzés és ellenőrzés",
        "paragraphs": [
          "A védekezéshez elengedhetetlen, hogy soha ne kattintsunk banki üzenetben érkező linkre. Mindig a hivatalos oldalon vagy alkalmazásban lépjünk be, és ellenőrizzük a címeket, az értékeléseket, valamint a fizetési módot.",
          "Nagyobb összeg küldése előtt érdemes visszahívni az érintettet vagy más csatornán megerősíteni a kérést."
        ]
      }
    ]
  },
  {
    "id": "jogi",
    "title": "Jogi és erkölcsi következmények",
    "intro": "Az online cselekedeteknek is valós következményeik vannak: jogi, erkölcsi és reputációs szinten egyaránt.",
    "sections": [
      {
        "id": "szabalyok",
        "title": "Az interneten is vannak szabályok",
        "paragraphs": [
          "Sokan úgy gondolják, hogy az internet egy következmények nélküli hely, pedig ugyanúgy szabályok vonatkoznak rá, mint a való életre. A fenyegetés, zaklatás, rágalmazás vagy zsarolás online formában is jogsértő lehet."
        ]
      },
      {
        "id": "szerzoi-jog",
        "title": "Szerzői jog és illegális megosztás",
        "paragraphs": [
          "A szerzői jogok megsértése is gyakoribb az interneten. Filmek, zenék vagy programok illegális letöltése, mások képeinek vagy szövegeinek engedély nélküli felhasználása komoly következményekkel járhat."
        ]
      },
      {
        "id": "szemelyes-adatok",
        "title": "Mások személyes adatainak védelme",
        "paragraphs": [
          "Az adatvédelem megsértése — például mások személyes adatainak engedély nélküli gyűjtése, mentése, terjesztése vagy nyilvánosságra hozatala — nemcsak etikátlan, hanem sok esetben jogellenes is."
        ]
      },
      {
        "id": "hirnev",
        "title": "Hírnév, bizalom és digitális felelősség",
        "paragraphs": [
          "Az erkölcsi következmények is fontosak: egy rossz poszt vagy bántó komment évekkel később is előkerülhet. Ami pillanatnyi viccnek tűnik, az mások számára megalázó, bántó vagy kifejezetten káros lehet.",
          "A digitális térben hagyott nyomok hosszú távon alakítják azt, hogyan látnak minket mások."
        ]
      }
    ]
  },
  {
    "id": "munkahelyi",
    "title": "Munkahelyi és szervezeti kockázatok",
    "intro": "Egy szervezetben egyetlen rossz kattintás is adatszivárgáshoz, leálláshoz vagy reputációs károkhoz vezethet.",
    "sections": [
      {
        "id": "fuggoseg",
        "title": "Digitális rendszerektől való függés",
        "paragraphs": [
          "A munkahelyek is erősen függnek az online rendszerektől, ezért egy hibás kattintás vagy elfelejtett biztonsági lépés is komoly bajt okozhat. Egy rossz címzettnek küldött fájl, nyilvánosra hagyott mappa vagy túl széles hozzáférés könnyen bizalmas információk kiszivárgásához vezethet."
        ]
      },
      {
        "id": "tamadasok",
        "title": "Adathalászat és zsarolóvírus a szervezetekben",
        "paragraphs": [
          "A szervezetek gyakran esnek adathalász és zsarolóvírus-támadások áldozatává. Sok ilyen támadás azért sikeres, mert a támadók emberi hibára, megszokásra vagy kapkodásra építenek."
        ]
      },
      {
        "id": "etika",
        "title": "Belső etikai kockázatok",
        "paragraphs": [
          "A digitális rendszerek sérülékenysége mellett erkölcsi problémák is felmerülnek. Például ha egy dolgozó belső dokumentumokat saját célra használ fel, kollégák adatait továbbadja vagy a cég hírnevét romboló tartalmat tesz közzé, az közvetlenül hat a szervezeti bizalomra."
        ]
      },
      {
        "id": "vedelmi-rendszer",
        "title": "Tudatos biztonsági működés",
        "paragraphs": [
          "A szervezetek számára fontos a tudatos biztonsági működés: többfaktoros azonosítás, rendszeres frissítés, hozzáférés-felülvizsgálat, biztonsági mentés és incidenskezelési terv.",
          "Emellett elengedhetetlenek a tréningek, a phishing gyakorlatok és az egyszerű, gyors incidens-bejelentő csatornák."
        ]
      }
    ]
  },
  {
    "id": "specialis",
    "title": "Gyermekeket és időseket érintő speciális veszélyek",
    "intro": "A gyerekek és idősek sokszor eltérő okokból, de különösen sérülékenyek az online visszaélésekkel szemben.",
    "sections": [
      {
        "id": "gyerekek",
        "title": "Gyerekeket érintő kockázatok",
        "paragraphs": [
          "A gyerekek és az idősek különösen veszélyeztetettek az online térben. A gyerekek sokszor nem ismerik fel a manipulációt, könnyebben megbíznak idegenekben, és kevésbé látják át a személyes adatmegosztás következményeit."
        ]
      },
      {
        "id": "idosek",
        "title": "Időseket érintő csalások",
        "paragraphs": [
          "Az idősek gyakran bizonytalanabbak a technológia használatában, ezért könnyebben válnak adathalászat, banki csalások vagy telefonos átverések áldozatává. A csalók sokszor sürgetéssel, félelemkeltéssel vagy álrokoni történetekkel hatnak."
        ]
      },
      {
        "id": "lelki",
        "title": "Szégyen, félelem és hallgatás",
        "paragraphs": [
          "Mindkét korosztály esetében erős lehet a szégyenérzet és az önvád, ami miatt nem szívesen beszélnek a történtekről. Ez tovább növelheti a veszélyt, mert későn jutnak segítséghez."
        ]
      },
      {
        "id": "vedelem-csalad",
        "title": "Családi szabályok és vészterv",
        "paragraphs": [
          "A gyerekeknek fontos megtanítani a „Stop – mentés – elmondás” szabályt: ha valami rossz történik online, álljanak meg, mentsék el a bizonyítékot, és szóljanak megbízható felnőttnek.",
          "Időseknél hasznos lehet az engedélyezett hívók listája, a kettős jóváhagyás nagyobb pénzügyeknél, és a tipikus csalási jelek közös átbeszélése. Mindkét csoportnál sokat segít a szituációs gyakorlás és egy előre megbeszélt vészterv."
        ]
      }
    ]
  },
  {
    "id": "tarsadalmi",
    "title": "Társadalmi szintű digitális veszélyek",
    "intro": "A dezinformáció, a digitális egyenlőtlenség és a kritikus rendszerek elleni támadások társadalmi szinten is komoly kockázatot jelentenek.",
    "sections": [
      {
        "id": "dezinformacio",
        "title": "Dezinformáció és közvélemény-manipuláció",
        "paragraphs": [
          "A digitális világ nemcsak egyénekre vagy kisebb csoportokra, hanem egész társadalmakra is hatással van. A közösségi platformokon gyorsan terjedhetnek a félrevezető vagy hamis tartalmak, amelyek tudatosan befolyásolhatják a véleményeket és a döntéseket."
        ]
      },
      {
        "id": "egyenlotlenseg",
        "title": "Digitális egyenlőtlenség",
        "paragraphs": [
          "A digitális egyenlőtlenség egy másik nagy probléma. Azok, akiknek nincs hozzáférésük megfelelő eszközhöz, internethez vagy tudáshoz, hátrányba kerülhetnek az oktatásban, a munkában és az ügyintézésben is."
        ]
      },
      {
        "id": "kritikus",
        "title": "Kritikus infrastruktúrák védelme",
        "paragraphs": [
          "Különösen veszélyesek a kritikus infrastruktúrák elleni kibertámadások. Ha például energiahálózatok vagy egészségügyi rendszerek sérülnek, annak a mindennapi életre is közvetlen hatása lehet."
        ]
      },
      {
        "id": "kozossegi-vedelem",
        "title": "Médiaismeret és közösségi felelősség",
        "paragraphs": [
          "A védekezéshez fontos a médiaismeret, a forrásellenőrzés és a kritikus gondolkodás. Fontos kérdések: ki állítja, miből tudja, mikor készült, és mi lehet a célja.",
          "Személyes és közösségi szinten is segít a tudatos adatmegosztás, az agresszív tartalmak jelentése és a digitális alapkészségek fejlesztése."
        ]
      }
    ]
  }
];



const storyCards = [
  "Napsütéses nap",
  "Vidám kertészkedés",
  "Esti horgolás",
  "Egy nap az unokákkal",
  "Békés délután",
  "Banki látogatás"
];

let selectedCharacterIndex = 0;

let quizState = {
  questions: [],
  currentIndex: 0,
  phase: "main", // main | sub
  currentSub: null
};

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-page-link]').forEach(link => {
    if (link.dataset.pageLink === page) link.classList.add('active');
  });
}

function initNavDropdown() {
  const navGroups = document.querySelectorAll('.nav-link-group');
  if (!navGroups.length) return;

  navGroups.forEach((navGroup) => {
    const toggle = navGroup.querySelector('[data-tudastar-toggle]');
    const dropdown = navGroup.querySelector('[data-kb-dropdown-links]');
    if (!toggle || !dropdown) return;

    dropdown.innerHTML = tudastarData.map((chapter) =>
      `<a href="./tudastar.html#${chapter.id}">${chapter.title}</a>`
    ).join('');

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = navGroup.classList.contains('open');
      document.querySelectorAll('.nav-link-group.open').forEach(group => {
        if (group !== navGroup) group.classList.remove('open');
      });
      navGroup.classList.toggle('open', !isOpen);
    });
  });

  document.addEventListener('click', (e) => {
    navGroups.forEach((navGroup) => {
      if (!navGroup.contains(e.target)) navGroup.classList.remove('open');
    });
  });
}

function updateCharacterDisplay(index, root) {
  selectedCharacterIndex = index;

  const data = characters[index];

  root.querySelectorAll('[data-character-name]').forEach(el => el.textContent = data.name);
  root.querySelectorAll('[data-character-age]').forEach(el => el.textContent = data.age);
  root.querySelectorAll('[data-character-color]').forEach(el => el.textContent = data.color);
  root.querySelectorAll('[data-character-description]').forEach(el => el.textContent = data.description);

  root.querySelectorAll('[data-character-image]').forEach(el => {
	el.src = data.image;
	el.alt = data.name;
  });
}

function initCharacterSliders() {
  document.querySelectorAll('[data-character-root]').forEach(root => {
    let index = 0;
    updateCharacterDisplay(index, root);
    root.querySelectorAll('[data-char-prev]').forEach(btn => btn.addEventListener('click', () => {
      index = (index - 1 + characters.length) % characters.length;
      updateCharacterDisplay(index, root);
    }));
    root.querySelectorAll('[data-char-next]').forEach(btn => btn.addEventListener('click', () => {
      index = (index + 1) % characters.length;
      updateCharacterDisplay(index, root);
    }));
  });
}

function initStoryGrid() {
  const grid = document.querySelector('[data-story-grid]');
  if (!grid) return;
  grid.innerHTML = storyCards.map(title => `
    <article class="story-card">
      <div class="thumb"></div>
      <div class="body">
        <h3>${title}</h3>
        <div class="progress"><span></span></div>
        <div class="progress-label">78%</div>
      </div>
    </article>
  `).join('');
}

// =========================
// QUIZ LOGIKA
// =========================

function renderQuestion() {
  if (quizState.currentIndex >= quizState.questions.length) {
    renderFinish();
    return;
  }

  if (quizState.phase === "sub") {
    const q = quizState.currentSub;

    quizContainer.innerHTML = `<h3>${q.question}</h3>`;

    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt.text;

      // EZ A LÉNYEG
      btn.classList.add("button");

      btn.onclick = () => {
        if (opt.correct) {
          quizState.phase = "main";
          quizState.currentSub = null;
          quizState.currentIndex++;
          renderQuestion();
        } else {
          alert("Rossz válasz!");
        }
      };

      quizContainer.appendChild(btn);
    });

    return;
  }

  const q = quizState.questions[quizState.currentIndex];

  quizContainer.innerHTML = `<h3>${q.question}</h3>`;

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.text;

    // EZ IS KELL
    btn.classList.add("button");

    btn.onclick = () => {
      quizState.phase = "sub";
      quizState.currentSub = opt.next;
      renderQuestion();
    };

    quizContainer.appendChild(btn);
  });
}

function renderFinish() {
  quizContainer.innerHTML = `
    <h2>Gratulálok! 🎉</h2>
    <button class="button" id="restart-btn">Újrakezdés</button>
  `;

  document.getElementById("restart-btn").onclick = () => {
    quizState.currentIndex = 0;
    quizState.phase = "main";
    quizState.currentSub = null;
    quizContainer.innerHTML = "";
  };
}



let quizContainer;

function renderTudastar() {
  const titleEl = document.querySelector('[data-kb-title]');
  if (!titleEl) return;
  let chapterIndex = 0;
  let pendingSectionId = '';
  const introEl = document.querySelector('[data-kb-intro]');
  const contentEl = document.querySelector('[data-kb-content]');
  const chapterListEl = document.querySelector('[data-kb-chapter-list]');
  const sectionListEl = document.querySelector('[data-kb-section-list]');
  const prevBtn = document.querySelector('[data-kb-prev]');
  const nextBtn = document.querySelector('[data-kb-next]');
  const topTitle = document.querySelector('[data-kb-sidebar-title]');
  const sidebar = document.querySelector('.kb-sidebar');
  const sidebarToggle = document.querySelector('[data-kb-sidebar-toggle]');


  function openFromHash() {
    const hash = decodeURIComponent(window.location.hash.replace('#', '').trim());
    if (!hash) return false;

    const chapterMatch = tudastarData.findIndex(chapter => chapter.id === hash);
    if (chapterMatch !== -1) {
      chapterIndex = chapterMatch;
      pendingSectionId = '';
      return true;
    }

    for (let i = 0; i < tudastarData.length; i += 1) {
      const sectionMatch = tudastarData[i].sections.find(section => section.id === hash);
      if (sectionMatch) {
        chapterIndex = i;
        pendingSectionId = sectionMatch.id;
        return true;
      }
    }

    return false;
  }

  function scrollToPendingSection() {
    if (!pendingSectionId) return;
    const target = document.getElementById(pendingSectionId);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    pendingSectionId = '';
  }

  function renderChapterList() {
    chapterListEl.innerHTML = tudastarData.map((chapter, idx) => `
      <li><button type="button" data-chapter-index="${idx}">${idx + 1}. ${chapter.title}</button></li>
    `).join('');
    chapterListEl.querySelectorAll('[data-chapter-index]').forEach(button => {
      button.addEventListener('click', () => {
        chapterIndex = Number(button.dataset.chapterIndex);
        renderChapter();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function bindSectionSpy() {
    const links = Array.from(sectionListEl.querySelectorAll('a'));
    if (!links.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = sectionListEl.querySelector(`a[href="#${entry.target.id}"]`);
        if (link && entry.isIntersecting) {
          links.forEach(x => x.classList.remove('active'));
          link.classList.add('active');
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
    contentEl.querySelectorAll('section').forEach(section => observer.observe(section));
  }

  function renderChapter() {
    const chapter = tudastarData[chapterIndex];
    titleEl.textContent = chapter.title;
    introEl.textContent = chapter.intro;
    if (topTitle) topTitle.textContent = `${chapterIndex + 1}. ${chapter.title}`;
    prevBtn.style.visibility = chapterIndex === 0 ? 'hidden' : 'visible';
    nextBtn.style.visibility = chapterIndex === tudastarData.length - 1 ? 'hidden' : 'visible';

    contentEl.innerHTML = chapter.sections.map(section => `
      <section id="${section.id}">
        <h2>${section.title}</h2>
        ${section.paragraphs.map(p => `<p>${p}</p>`).join('')}
      </section>
    `).join('');

    if (window.location.hash !== `#${chapter.id}` && !pendingSectionId) {
      history.replaceState(null, '', `#${chapter.id}`);
    }

    sectionListEl.innerHTML = chapter.sections.map(section => `
      <li><a href="#${section.id}">${section.title}</a></li>
    `).join('');
    sectionListEl.querySelectorAll('a').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSelector = anchor.getAttribute('href');
        const target = document.querySelector(targetSelector);
        if (target) {
          history.replaceState(null, '', targetSelector);
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
    bindSectionSpy();
    renderChapterList();
    scrollToPendingSection();
  }



  prevBtn?.addEventListener('click', () => {
    if (chapterIndex > 0) {
      chapterIndex -= 1;
      renderChapter();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  nextBtn?.addEventListener('click', () => {
    if (chapterIndex < tudastarData.length - 1) {
      chapterIndex += 1;
      renderChapter();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('expanded'));
  }

  openFromHash();
  renderChapter();

  window.addEventListener('hashchange', () => {
    if (openFromHash()) renderChapter();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initNavDropdown();
  initCharacterSliders();
  initStoryGrid();
  renderTudastar();
  const startBtn = document.getElementById("start-quiz-btn");
	quizContainer = document.getElementById("quiz-container");

	if (startBtn) {
	  startBtn.addEventListener("click", () => {
		//console.log("START CLICK"); // debug

		const selectedCharacter = characters[selectedCharacterIndex];

		quizState.questions = questions.filter(
		  q => q.characterId === selectedCharacter.id
		);
		//console.log(quizState.questions);
		quizState.currentIndex = 0;
		quizState.phase = "main";
		quizState.currentSub = null;

		renderQuestion();
	  });
	}
  
});
