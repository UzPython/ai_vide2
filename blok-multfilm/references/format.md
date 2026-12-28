# story.json formati (realistik uslub, asosiy)

Birlik: **metr**. x: chap(-) ong(+), z: kameraga yaqin(+), y: balandlik. Yer y=0. Odam bo'yi ~1.75, it ~0.62. Tayyor misol: `assets/namuna-real/story.json`.

Eski blokli (Roblox) uslub: `"uslub": "blok"` yozing va `format-blok.md` ni o'qing. Ikki uslubning nomlari va o'lchamlari har xil, aralashtirmang.

## Umumiy maydonlar

```json
{"nomi": "To'qqiz yil kutgan it", "manba": "https://...",
 "sarlavha": {"matn": ["REAL VOQEA:", "*SODIQ IT*"], "davomi": 2.8},
 "musiqa": "sirli", "davr": "eski", "belgi": "@kanalim",
 "qahramonlar": {"ueno": {"asos": "professor"}},
 "kadrlar": [ ... ]}
```

- `davr`: `"eski"` = eski kino rangi (tarixiy voqealar uchun, ~1980 gacha). Bitta zamonaviy kadrda `"davr": "bugun"`.
- `musiqa`: `iliq` `sirli` `quvnoq` `gamgin` `xavotir` `tantanali`, fayl nomi yoki `"yoq"`.
- `ovoz` yozilmasa, `ovoz/` dagi fayl ishlatiladi. `"subtitr": false`, `"subtitr_y": 1455` (balandligi).

## Kadr

| Maydon | Ma'nosi |
|---|---|
| `matn`, `aytish`, `ohang` | Subtitr (`*so'z*` sariq); ovoz uchun boshqa matn; ElevenLabs kayfiyati: `warm` `sad` `excited` `whispers` `nervous` `mysterious` `shouting` `relieved` |
| `davomi`, `pauza` | Soniya. Yozmasangiz, ovozdan hisoblanadi |
| `joy`, `vaqt` | Pastdagi jadval |
| `tomon` | 0..1: joyning qaysi tomoni ko'rinadi (360 gradus). Bitta joyni bir necha kadrda ishlatsangiz, 0.08-0.15 ga o'zgartirib yangi fon oling, keyin `--kadrlar` bilan tekshiring |
| `aktyorlar`, `hayvonlar`, `buyumlar`, `kamera` | Pastda |
| `rang` | `oddiy` `iliq` `sovuq` `shom` `tun` `eski` |
| `yorqinlik`, `toyinganlik` | 1 = oddiy. Qorong'i kadrga 1.2-1.4, tungiga 0.75-0.9 |
| `effekt` | `qor` `sovuq` `porla` `qorongi` `oq` (oqarib tugash), kamroq: `yurak` `savol` `undov` `konfetti` (multfilmga o'xshatadi) |
| `tovush` | `pop` `ding` `sehr` `shuv` `gup` `yurak` `qadam` `yugur` `xabar` `qongiroq` `shamol` `xafa` `quvonch` `chertki` yoki `{"nima":"ding","t":1.2}` |
| `yozuv` | Tepadagi katta yozuv: `["21-MAY"]` |
| `rasm` / `video` | 3D o'rniga fayl |
| `klip_promt`, `klip_kim`, `yangi_klip` | Google Flow/Kling uchun, `promptlar.md` da. Kliplar kelsa 3D o'rnini oladi |

### Joylar

| Tur | Nomlar (qavsda qo'shimcha `vaqt`) |
|---|---|
| Transport | `vokzal` (tun) `perron` (tun) `metro` `temiryol` `yol` |
| Shahar | `kocha` (shom, tun) `shahar` (tun) `maydon` (tun) `tom` `osmon` (shahar tepadan) |
| Tabiat | `bog` `yapon_bog` `hovli` `orman` `kuz` `qishloq` `dala` (shom) `qor` `qorli_orman` `dengiz` (shom) `sahro` `gor` |
| Ichkari | `xona` `mehmonxona` `oqish_xonasi` `shifoxona` `ustaxona` `zal` `oshxona` |

Qavsda yo'q `vaqt` berilsa, rang bilan taqlid qilinadi.

## Aktyor

```json
{"kim": "ueno", "x": -0.42, "z": 0, "qarash": 42, "harakat": "erkalash", "kayfiyat": "xursand",
 "qolida": "portfel", "gapiradi": true, "keyin": {"t": 1.2, "kayfiyat": "xafa", "harakat": "xafa_turish"}}
```

- `kim`: `professor` `erkak` `yigit` `talaba` `ishchi` `qora_yigit` `amaki` `bobo` `dindor` `biznesmen` `rahbar` `yigit_kostyum` `shifokor` `quruvchi` | `ayol` `ona` `qiz` `oqituvchi` `romolli_ayol` `xonim` `opa` `hamshira` | `bola` `bola2` `qizcha` `qizcha2` (ro'molli).
- `qahramonlar` ichida: `asos` (yuqoridagi nom), `kiyim_rang` (kiyim tusi), `boy` (0.9-1.08).
- `harakat`: turish: `turish` `kutish` `atrofga` `asabiy` `yuzni_ushlash` `xafa_turish` `oylash`; gap: `gapirish` `hayajon` `xafa_gap` `jahl_gap` `xotirjam_gap` `tinglash` `ha` `yoq` `korsatish` `yelka_qisish` `kulish`; his: `salom` `quvonish` `sakrash` `qarsak` `raqs`; yurish: `yurish` `sekin_yurish` `tez_yurish` `sayr` `yugurish` `tez_yugurish`; past: `chokkalash` `erkalash` (itni silash) `otirish`; ish: `telefon` `xabar` `hujjat` `gazeta` `sumka` `suratga` `taqillatish` `ichish`.
- `kayfiyat`: `oddiy` `quvnoq` `xursand` `kulgi` `tinch` `xafa` `yiglash` `qorqqan` `hayron` `jahl` `shubha` `jiddiy` `charchagan`.
- `qarash`: gradus (0 = kameraga, musbat = ekranda o'ngga), `kamera` `ong` `chap` `orqa` yoki boshqa qahramon nomi.
- Yurishda `yur` yozish shart emas: qaragan tomoniga o'z tezligida yuradi. Aniq yo'l kerak bo'lsa `"yur": [2.7, 0]` (metr, tezlik ~1.2 m/s), joyida yurish uchun `"joyida": true`.
- `otirish` uchun xuddi shu x, z ga `{"nima":"stul"}` qo'ying.

## Hayvonlar

```json
"hayvonlar": [{"nima": "akita", "holat": "otirish", "kayfiyat": "xafa", "x": 0.42, "z": 0.12, "qarash": -28}]
```

- `akita` (it): `holat` `turish` `otirish` `yotish` `uxlash` `panja` `agdarilish` `yurish` `yugurish`; `kayfiyat` `tinch` `xursand` `xafa` `qorqqan` `diqqat` `charchagan`; `rang` (jun tusi), `bosh` (boshini burish, gradus), `tepa` (boshini ko'tarish), `haykal: true` (tosh taglikdagi bronza haykal), `keyin`, `ism`, `olcham`.
- `bori`: `turish` `yugurish` `hidlash` `yotish`. `ot`: `turish` `yurish`.
- Mushuk: buyum sifatida `mushuk` (o'tirgan) va `uxlagan_mushuk`.

## Buyumlar

`{"nima": "koza", "x": 0, "y": 0.70, "z": 0.1, "burchak": 20, "olcham": 1}`; `yur`, `aylan` ham bor.

`koza` `guldon` `chinni_koza` `kosa` `non` | `stol` (usti y=0.70) `stol2` `stul` `stul2` `karavot` `karavot_temir` `skameyka` | `kitob` `gazeta` `gazeta_yigma` `telefon` (eski) `fotoapparat` `eski_fotoapparat` `tanga` `fonar` `sovga` `toj` `top` `soyabon` `qilich` | `portfel` `keys` `chamadon` `chelak` `yogoch_chelak` `bochka` | `mashina` `eski_mashina` `mototsikl` `velosiped` `qayiq` `samolyot` `vertolyot` | `tosh_fonar` `qabr` `taglik` `mushuk` `uxlagan_mushuk`.

## Kamera

```json
{"tur": "orta", "nishon": "stol", "burchak": 14, "harakat": "yaqinlash", "masofa": 1, "x": 0, "y": 0, "balandlik": 1.4, "linza": 30, "xiralik": 1}
```

- `tur`: `yuz` `yaqin` `orta` `keng` `uzoq` `orqadan` `yelka` `past` `tepa` `yon`. `harakat`: `yaqinlash` `uzoqlash` `chapga` `ongga` `tepaga` `titra` `tinch`.
- Kamera qahramonni o'zi topib kadrga oladi; `masofa` 0.6-1.8 bilan sozlang. `nishon`: qahramon, hayvon (`ism` yoki `akita`) yoki buyum nomi. Fondagi o'tkinchilar kadrni kengaytirmasin desangiz, `nishon` bering.
- `burchak`: -40..40, ketma-ket kadrlarda o'zgartiring. `balandlik`: kameraning metrda balandligi.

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

Bayroqlar: `--aralash` (klipi yo'q kadrlarni 3D qilish), `--ovoz-matni`, `--ovoz fayl.mp3`, `--tekshir`, `--tez` (540x960, 15 fps), `--fps 24`, `--ishchi N`, `--ovozsiz`. Render uzilsa, shu buyruqni qayta bering: qolgan joyidan davom etadi.
