# Google Flow va Kling promtlari

`scripts/klip.js` promtni o'zi yig'adi: uslub + davr + qahramon ta'rifi (so'zma-so'z) + sahnalar + qoidalar. Siz `story.json` ga inglizcha qismlarni yozasiz, chunki modellar inglizchani aniqroq tushunadi.

```json
{
 "davr": "eski",
 "klip": {"davr": "Tokyo, Japan, 1920s. Low wooden houses...", "bugun": "present day Tokyo..."},
 "qahramonlar": {
  "ueno": {"tarif": "Japanese man in his early fifties, short greying hair, round wire glasses, dark grey wool three-piece suit..."},
  "akita": {"tarif": "large Akita dog, thick cream-white fur...", "hayvon": true}
 },
 "kadrlar": [
  {"matn": "Xachiko uni har kuni *vokzalda* kutardi.", "klip_kim": ["ueno", "akita"],
   "klip_promt": "Evening: UENO walks out of the wooden station gate, AKITA runs to him with a wagging tail."}
 ]
}
```

- `klip.davr`: `voqealar.md` da tayyor. Joy, yil, uylar, buyumlar, transport va **oddiy odamlarning kiyimi**. Qancha aniq bo'lsa, model shuncha kam zamonaviy narsa qo'shadi. Bugungi kunga o'tadigan kadrga `"davr": "bugun"` yozing, u alohida klip bo'ladi va `klip.bugun` ishlatiladi.
- `tarif`: yosh, millat, soch va soqol, kiyim (mato, rang, davrga mos bichim), bosh kiyim, poyabzal, bitta esda qoladigan buyum. Portreti yo'q tarixiy odamda ko'rinish taxminiy, buni bilib turing.
- `klip_promt`: bitta plan, bitta harakat, joy va yorug'lik. Qahramon nomini KATTA harfda yozing (UENO). Tartib: "Low angle: UENO opens the old gate, dust in the sunlight."
- `klip_kim`: shu kadrdagi qahramonlar. Odamsiz yoki notanish odamlar bo'lsa `[]`.
- `"yangi_klip": true`: shu kadrdan yangi klip boshlansin. Odatda 1-3 kadr bitta klipga sig'adi.
- `klip.uslub`: umumiy uslubni almashtirish (masalan, eski oq-qora kino).

Yozmang: qon, jarohat, jasad, jang; brend va logotip; ekrandagi yozuv (modellar harfni buzadi, yozuvni skript qo'yadi); tirik odamning ismi.

## Google Flow

1. Qahramon suratlarini Flow'ning rasm bo'limida yarating, eng yaxshisini tanlang.
2. Ingredients to video: shu suratlarni biriktiring, 9:16, klip promtini tashlang.
3. Model uzunligi tarifga qarab har xil (odatda 8-10 soniya). Boshqacha bo'lsa: `klip.js loyiha --soniya 8`.

## Kling

1. Qahramon suratlaridan Element yarating va promtda biriktiring.
2. Multi-Shot ni yoqing: promtdagi "Shot 1 (4s)" qatorlari kadrlar vaqti. 3-15 soniya.

Kredit tejash: avval 1-klipni yarating, qahramon va davr to'g'ri chiqsa, qolganini davom ettiring.
