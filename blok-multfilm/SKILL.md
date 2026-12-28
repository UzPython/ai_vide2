---
name: blok-multfilm
description: Real voqealardan hikoya videolari (Reels/Shorts/TikTok, 9:16) yasaydi. 10 ta tarixiy va 10 ta zamonaviy real voqea taklif qiladi, tanlangani uchun Google Flow yoki Kling promtlarini (odamlar o'z davri kiyimida) va ElevenLabs ovoz matnini beradi, kliplar va ovoz kelgach subtitr, musiqa bilan tayyor MP4 yig'adi. Bepul 3D usuli ham bor. Foydalanuvchi "real voqeadan video", "tarixiy video", "hikoya video", "google flow promt", "kling promt", "3D video yasa", "multfilm yasa", "roblox kabi video", "bu skillni o'rnat" desa yoki shu skill promti bo'yicha klip va ovoz fayllarini tashlasa, albatta shu skillni ishlating. Also use for real-story short videos and Flow/Kling prompts in any language. Oddiy Roblox o'yini yoki Roblox Studio skripti uchun ishlatmang.
---

# Real hikoya video

Real voqeadan tayyor vertikal video chiqarasiz. **Asosiy yo'l Google Flow:** siz promt yozasiz, foydalanuvchi uni Flow'ga tashlab klip oladi, skript kliplarni ovoz, subtitr va musiqa bilan yig'adi. Kling ham xuddi shunday. Bepul 3D usuli faqat so'ralsa (unda tarixiy kiyimlar deyarli yo'q).

Foydalanuvchi bilan uning tilida (odatda o'zbekcha), qisqa va sodda gaplashing. U dasturchi bo'lmasligi mumkin: buyruqlarni o'zingiz bajaring, unga tayyor matn va faylni bering. Faqat ikki joyda to'xtang: voqea tanlaganda va fayllarni yuborganda.

## Ish tartibi

### 1. O'rnatish ("skillni o'rnating")

Papkani skill joyiga qo'ying (Antigravity, OpenCode: `<loyiha>/.agents/skills/blok-multfilm/`, Claude Code: `~/.claude/skills/blok-multfilm/`), ichida `npm install` qiling va `node scripts/yasa.js --tekshir` bilan tekshiring. "Hammasi tayyor" chiqsa, **darrov 2-qadamga o'ting**. Node.js yo'q bo'lsa, nodejs.org dan o'rnatishni ayting.

### 2. Voqealar menyusi

`references/voqealar.md` boshidagi menyuni to'liq ko'rsating: 10 ta tarixiy, 10 ta zamonaviy va oxiridagi "Raqamini yozing" qatori. Voqealar haqiqiy bo'lgani uchun tomoshabin ishonadi, shuning uchun uydirma hikoyani faqat so'ralsa yozing. Foydalanuvchi o'z mavzusini aytsa, menyusiz o'shani oling va faktini ikki manbadan tekshiring.

Javobda faqat raqam bo'lsa Google Flow, `kling` bo'lsa Kling, `3d` bo'lsa pastdagi "Bepul 3D usuli".

### 3. Hikoya va promtlar

`references/hikoya.md`, `references/promptlar.md` va voqeaning faktlarini o'qing. `loyiha-nomi/story.json` yozing, namuna: `assets/namuna-real/story.json`. Kerakli maydonlar: `nomi`, `manba`, `sarlavha`, `musiqa`, `davr` (tarixiy bo'lsa `"eski"`), `klip.davr`, `qahramonlar.<nom>.tarif`, har kadrda `matn`, `klip_promt`, `klip_kim`. 12-19 kadr yozing (6-10 klip), ko'p klip ko'p kredit yeydi. Keyin:

```bash
node <skill>/scripts/klip.js loyiha-nomi
```
```bash
node <skill>/scripts/yasa.js loyiha-nomi --ovoz-matni
```

Kling uchun birinchisiga `--kling` qo'shing. Model 8 soniyadan uzun klip bermasa, `--soniya 8`.

Foydalanuvchiga `klip-promtlar.md` dagi hamma promtni shu tartibda, har birini alohida kod blokida bering, qisqartirmang:

> **1. Qahramon suratlari** (Flow'da rasm qilib yarating): [har qahramon promti]
> **2. Kliplar** (Flow → Ingredients to video, 9:16, suratlarni biriktiring): [Klip 01, Klip 02...]
> **3. Ovoz** (elevenlabs.io → Text to Speech, model **Eleven v4**, Stability **Natural**): [elevenlabs.txt matni]
> Hamma klip va mp3 ni shu chatga tashlang yoki `loyiha-nomi/klip/` ichiga 01.mp4, 02.mp4... deb, ovozni `loyiha-nomi/ovoz/` ichiga qo'ying. Videoni o'zim yig'aman.

Matndagi `[pause]`, `[warm]` kabi belgilar o'qilmaydi, o'chirilmasin: video shu pauzalarga qarab bo'linadi. Matnni oldindan puxta tekshiring, ovozdan keyin o'zgartirib bo'lmaydi.

### 4. Kliplar va ovoz keldi → darrov montaj

Fayl kelishi "boshla" degani, tasdiq so'ramang.

1. Kliplarni **ochib ko'ring** va mazmuniga qarab `klip/01.mp4`, `klip/02.mp4`... deb nomlang, chunki yuklangan nomlar chalkash bo'ladi. `node <skill>/scripts/klip.js loyiha-nomi --holat` nima yetishmasligini aytadi.
2. Ovozni `ovoz/` ichiga qo'ying (bitta umumiy fayl).
3. `node <skill>/scripts/yasa.js loyiha-nomi --kadrlar` → `kadrlar.jpg` ni ochib tekshiring. Har klip o'z kadrlariga avtomatik bo'linadi, tezligi ovozga moslanadi.
4. Klip buzuq bo'lsa (zamonaviy buyum, ortiqcha qo'l, boshqa yuz, yozuv), faqat o'sha klip promtini tuzatib qayta bering.
5. `node <skill>/scripts/yasa.js loyiha-nomi` → `natija.mp4` (1080x1920). Klip kelganidan keyin `klip.js` ni qayta ishlatmang, reja buziladi.

### 5. Topshirish

Videoni bering. Instagram izohi va heshteglar yozing, oxiriga voqea manbasini qo'ying. "AI yordamida qayta tiklangan sahnalar" deb yozing va Instagram'da AI belgisini yoqishni eslating: tomoshabin klipni haqiqiy arxiv deb o'ylamasin. Oxirida qolgan voqealarni taklif qiling.

## Bepul 3D usuli (`3d` desa)

`references/format.md` ni o'qing, kadrlarga `joy`, `aktyorlar`, `kamera` yozing (`klip_promt` shart emas). Qolgan tartib bir xil: `--kadrlar` bilan tekshirish, `--ovoz-matni`, ovoz kelgach render. Oxirida skript chiqargan `mualliflar.txt` qatorini izohga qo'shing. Blokli (Roblox) uslub: `"uslub": "blok"` va `references/format-blok.md`.

## Kadrlarni tekshirish ro'yxati (3D)

- Yuz ko'rinyaptimi? Subtitr (balandlikning ~76% joyida) yuzni yopmasin.
- Odam va hayvon oyog'i yerda turibdimi? Fonda qoya, zina yoki mebel ustida qolsa, `tomon` ni o'zgartiring.
- Kadr qorong'i bo'lsa `yorqinlik`, odam chetda qolsa `kamera.masofa`.
- Haqiqiy tarixiy odam tashqi ko'rinishini aynan takrorlay olmaysiz; yosh va kiyimi mos qahramonni tanlang. Tarixiy voqeada `"davr": "eski"`.
- Ikki qahramon bir-biriga to'liq qarab tursa, faqat yon tomoni ko'rinadi. `"qarash": 40` va `"qarash": -40` bering, shunda ikkalasining yuzi ham kameraga ochiq bo'ladi.
- Qo'l yoki buyum yuzni to'sib qo'ysa, `kamera.burchak` ni 15-30 gradusga o'zgartiring.
- Ketma-ket ikki kadr bir xil bo'lmasin: `yuz` → `keng` → `yaqin` kabi almashtiring.
- Qahramon kiyimi har kadrda bir xilmi? Doimiy o'zgarishni `qahramonlar` ichida, vaqtinchalikni aktyorning `kiyim` maydonida yozing.

## Ovozning boshqa yo'llari

- **Har kadrga alohida fayl:** `ovoz/01.mp3`, `ovoz/02.mp3`... (raqam kadr tartibi).
- **Kompyuterdagi boshqa joydan:** `--ovoz C:\yo'l\fayl.mp3`.
- **ElevenLabs'siz, bepul:** foydalanuvchi so'rasa, `story.json` ga `"ovoz": {"nom": "uz-UZ-SardorNeural"}` (ayol: `uz-UZ-MadinaNeural`) yozing. Bu Microsoft Edge ovozi, norasmiy yo'l: internet kerak, matn Microsoft serveriga ketadi, ba'zan ishlamay qolishi mumkin.
- **Ovozsiz:** `--ovozsiz`.

Ovoz kelgandan keyin gap matni o'zgarsa, ovozni ham qayta yasash kerak. Harakat, kamera, joy va ranglarni esa bemalol o'zgartirsa bo'ladi.

## Huquq va xavfsizlik

- Modellar manbasi va litsenziyasi `LITSENZIYA.md` da. Boshqa saytdan model qo'shsangiz, faqat CC0 yoki CC BY oling va `engine/real/mualliflar.json` ga yozing.
- Qahramonlar o'zimizniki: Roblox logotipini, mashhur multfilm qahramonlarini (masalan, "O'yinchoqlar tarixi" kosmik maxluqini) yoki boshqa blogerning qahramoni va hikoyasini aynan ko'chirmang. Foydalanuvchi namuna yuborsa, uslubini oling (bloklar, yorug'lik, sur'at), hikoya va kiyim yangi bo'lsin. Sababi oddiy: nusxa video shikoyat bilan o'chirilishi mumkin.
- Tirik yoki yaqinda yashagan odamning yuzini aynan takrorlatmang, promtga haqiqiy ismini yozmang: "unknown actor" bo'lib qoladi. Real odam og'ziga uydirma gap solmang.
- Videoni bolalar ko'radi. Qo'rqinchli, qonli yoki xavfli harakatga o'rgatadigan sahna yozmang.

## Muammo chiqsa

| Xabar | Yechim |
|---|---|
| `ffmpeg topilmadi` / `playwright-core topilmadi` | Skill papkasida `npm install` |
| `Brauzer topilmadi` | Chrome yoki Edge o'rnating, yoki `npx playwright-core install chromium`, yoki `BRAUZER=/yo'l/chrome` |
| `noma'lum joy / buyum / tovush` | Xabarda to'g'ri nomlar ro'yxati bor |
| `rasm yuklanmadi` / `fayl yo'q` | Zip to'liq ochilmagan, `engine/real/` papkasini qayta ko'chiring |
| Render to'xtab qoldi | Shu buyruqni qayta bering, davom etadi |
| Render sekin | 1 daqiqalik video 4 yadroli kompyuterda ~10 daqiqa. Avval `--tez`. Kuchli kompyuterda `--ishchi 6`, kuchsizida `--ishchi 1` |
| `Bu yengil versiya...` | 3D usuli uchun to'liq versiya kerak. Flow va Kling uchun yengili yetadi, kadrlarni 3D da oldindan ko'rmang |
| `Klip yetishmaydi` | O'sha kliplarni yarating yoki `--aralash` bilan o'rnini 3D qiling |
| `Tayyor kliplar bor, reja...` | Kliplar kelgan, `klip.js` kerak emas, `yasa.js` ni ishga tushiring |
| `pauzalar yetarli emas` | Matnni `[pause]` belgilari bilan qayta o'qitish kerak |
| `Ovoz yaratilmadi` | Internetni tekshiring yoki `ovoz/` ga tayyor fayl qo'ying |

Yangi buyum: `.glb` faylni `engine/real/buyum/` ga qo'yib, `engine/src/narsa.js` ro'yxatiga nomi va uzunligini (metr) yozing. Yangi joy: 2:1 panoramani `engine/real/joy/` ga (`nom.webp` va 512x256 `nom_e.webp`) qo'yib, `meta.json` va `engine/src/joylar.js` ga qo'shing. Blokli uslub fayllari: `odam.js`, `buyum.js`, `joy.js`. So'ng `npx esbuild engine/src/main.js --bundle --minify --format=iife --global-name=BM --outfile=engine/engine.js` bilan qayta yig'ing (`npm install three esbuild` kerak). Buni faqat mavjud sozlamalar yetmaganda qiling.
