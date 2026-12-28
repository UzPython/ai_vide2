# story.json formati: BLOKLI (Roblox) uslub, faqat "uslub": "blok" bo'lganda

Fayl: `<loyiha>/story.json`. Masofa birligi taxminan yarim qahramon bo'yi (qahramon bo'yi ~2.4). x: chap(-) ong(+), z: kameraga yaqin(+), y: balandlik. Orqa devor z = -2.3 da.

## Umumiy maydonlar

```json
{
  "nomi": "Kelajakdan kelgan SMS",
  "sarlavha": {"matn": ["KELAJAKDAN", "*SMS KELDI*"], "davomi": 2.8},
  "musiqa": "sirli",
  "manba": "https://...",
  "belgi": "@kanalim",
  "qahramonlar": {"zumrad": {"asos": "qahramon", "kofta": "#ff7a3a"}},
  "kadrlar": [ ... ]
}
```

- `musiqa`: `iliq` `sirli` `quvnoq` `gamgin` `xavotir` `tantanali`, fayl nomi (`"musiqa.mp3"`) yoki `"yoq"`.
- `ovoz` yozilmasa, `ovoz/` papkasidagi fayl kutiladi (asosiy yo'l: ElevenLabs). `"ovoz": {"nom": "uz-UZ-SardorNeural", "tezlik": "+8%"}` bepul Edge ovozi, `"ovoz": false` ovozsiz. `"subtitr": false` subtitrsiz.

## Kadr

| Maydon | Ma'nosi |
|---|---|
| `matn` | Aytiladigan gap va subtitr. `*so'z*` sariq bo'ladi |
| `aytish` | Ovoz uchun boshqa matn (ixtiyoriy) |
| `ohang` | ElevenLabs uchun inglizcha kayfiyat belgisi, faqat ohang o'zgarganda: `warm` `sad` `excited` `whispers` `nervous` `mysterious` `shouting` `relieved` |
| `davomi`, `pauza` | Soniyada. Yozmasangiz, ovozga qarab o'zi hisoblanadi |
| `joy` | `bozor` `dokon` `xona` `kocha` `tom` `maktab` `dengiz` `orman` `gor` `vokzal` `qishloq` `qorli` `osmon` `studiya` (bir rangli fon, buyumni yaqindan ko'rsatish uchun) |
| `vaqt` | `kun` `shom` `tun` |
| `joy_sozlama` | xona: `devor` `parda` `gilam` `korpa` (rang), `tashqari` (derazadagi vaqt); kocha: `qor` `kuz` `bekat` (true); studiya: `rang` `rang2`; dokon: `peshtaxta: false`; maktab: `yozuv` (doskada); gor: `suv` `kon` (shaxta) (true), `chiroq: false`; vokzal: `nomi`, `poyezd` (`keladi` `ketadi` false), `poyezd_rang`; qishloq: `quruq`; osmon: `boron` `tushish` |
| `aktyorlar` | Pastda |
| `buyumlar` | `[{"nima":"kurtka","x":0,"y":0.83,"z":0.3,"olcham":1.1,"burchak":20,"aylan":1}]` |
| `kamera` | `"yaqin"` yoki obyekt, pastda |
| `effekt` | `yurak` `qor` `yulduz` `konfetti` `tezlik` `sovuq` `savol` `undov` `porla` `qorongi` `oq` (oqarib tugash) |
| `tovush` | `pop` `ding` `sehr` `shuv` `gup` `yurak` `qadam` `yugur` `xabar` `qongiroq` `shamol` `xafa` `quvonch` `chertki` yoki `{"nima":"ding","t":1.2}` |
| `musiqa` | Shu kadrdan boshlab kuy almashadi |
| `rang` | `iliq` `sovuq` `oddiy` |
| `yozuv` | Kadr tepasidagi katta yozuv, `["2-KUN"]` |
| `rasm` / `video` | 3D o'rniga fayl; video uchun `boshlanish` (s), `tezlik` |

## Aktyor

```json
{"kim": "zumrad", "x": -0.6, "z": 0, "harakat": "berish", "kayfiyat": "quvnoq",
 "qarash": 40, "qolida": "kurtka", "gapiradi": true, "kiyim": {"sumka": null},
 "yur": [1.6, 0], "keyin": {"t": 1.2, "kayfiyat": "qorqqan"}}
```

- `kim`: tayyor qahramon `qahramon` `bola` `qiz` `dost` `bobo` `buvi` `ona` `ota` `sotuvchi` `robot` yoki `qahramonlar` dagi nom.
- `kayfiyat`: `oddiy` `quvnoq` `xursand` `kulgi` `tinch` `xafa` `yiglash` `qorqqan` `hayron` `jahl` `shubha` `jiddiy` `charchagan`.
- `harakat`: `turish` `yurish` `yugurish` `salom` `berish` `olish` `qaltirash` `otirish` `sakrash` `quvonish` `qorqish` `oylash` `korsatish` `quchoqlash` `bosh_chayqash` `telefon` `yiqilish` `raqs` `yigi`.
- `qarash`: `kamera` `chap` `ong` `orqa`, boshqa aktyor nomi yoki gradus (musbat = ekranda o'ngga).
- `yur`: kadr davomida [x, z] siljish. `yurish` yoki `yugurish` bilan birga bering, shu tomonga qarating (`"qarash":"ong"`).
- `gapiradi`: og'zi ovoz bilan qimirlaydi. `keyin`: kadr o'rtasida yuz ifodasi almashadi.
- `otirish` uchun shu joyga `{"nima":"kursi"}` yoki `divan` qo'ying.
- 1 ta aktyor markazda, 2-3 tasi yonma-yon o'zi joylashadi.

### Tashqi ko'rinish (`qahramonlar` yoki `kiyim` ichida)

`teri` `kofta` `shim` `oyoq` (ranglar), `boy` (0.7-1.2), `soch`: `tutam` `kalta` `uzun` + `sochRang`, `bosh`: `maxluq` (quloqli yashil qalpoq) `doppi` `romol` `shapka` `antenna` + `boshRang`, `sumka` (rang), `kurtka` (rang, moynali), `chopon` + `jiyak` + `belbog`, `soqol`, `moylov`, `kozoynak`, `fartuk`, `yeng` (true: uzun yeng), `yozuv` (koftadagi so'z), `koz` (ko'z rangi), `kiprik` (1). Olib tashlash uchun `null`. `soch` va `bosh` ni birga ishlatmagan ma'qul.

## Buyumlar

`kurtka` `sumka` `noutbuk` `telefon` `soat` `qolsoat` `krossovka` `yurak` `pul` `sovga` `choynak` `chiroq` `xat` `koptok` `mashina` `daraxt` `archa` `stol` (usti y=0.83) `kursi` `divan` `skameyka` `it` `chana` `poyezd` `samolyot` `qayiq` `tegirmon` `quduq` `tolqin` `kitob` `xarita` `non` `gulxan`. Ko'pchiligi `rang` oladi. `telefon`: `yozuv` ("1-qator|2-qator"), `kimdan`, `batareya`, `soat`. `noutbuk`, `xat`, `pul`, `kitob`: `yozuv`.

- `it`: `holat` (`otirish` `yurish` `yugurish`), `xafa: true`, `rang`, `rang2` (oq joylari), `boyinbogi`. Yolg'iz itni yaqindan: `{"tur":"orta","y":-0.6,"masofa":0.7}`.
- `tolqin`: `z: -9` va `"yur": [0, 7]` bilan yaqinlashadi, kamera `burchak: 0`.
- `tegirmon`: balandligi ~4.7, `keng` kamera, `"y":0.4`; `toxtagan: true` aylanmaydi. `quduq`: `quruq: true` suvsiz.
- `samolyot`: `osmon` joyida, `tushadi: true`. `kitob`: `ochiq: true`.
- Har buyumda `"yur": [x, z, y]` kadr davomida siljitadi (yugurayotgan it va chana uchun ham).

## Kamera

```json
{"tur": "yaqin", "nishon": "zumrad", "harakat": "yaqinlash", "burchak": 20, "masofa": 1.1, "x": 0, "y": 0, "xiralik": 0.5}
```

- `tur`: `yuz` `yaqin` `orta` `keng` `orqadan` `yelka` `past` `tepa` `yon`.
- `harakat`: `yaqinlash` `uzoqlash` `chapga` `ongga` `tepaga` `titra` `tinch`.
- `nishon`: aktyor nomi yoki `markaz`. Yozmasangiz, hamma aktyor kadrga tushadi.
- Buyumni yaqindan: `{"tur":"yaqin","y":-0.9,"masofa":0.85,"xiralik":0.1}`, stol ustida bo'lsa `"y":-0.35`.
- Uch kishi uchun `keng`. `xiralik`: 0 hammasi tiniq, 1 fon juda xira.

## Buyruqlar

```bash
node scripts/yasa.js <loyiha> --kadrlar
```
```bash
node scripts/yasa.js <loyiha> --kadrlar --faqat 3,7
```
```bash
node scripts/yasa.js <loyiha>
```

Boshqa bayroqlar: `--ovoz-matni` (ElevenLabs matni), `--ovoz fayl.mp3`, `--tekshir` (o'rnatishni tekshirish), `--tez` (540x960, 15 fps), `--fps 24`, `--ishchi N`, `--ovozsiz`.
