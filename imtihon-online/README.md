# ImtihonOnline — online test va imtihon tizimi

Frontend loyiha (HTML + CSS + JS), DTM formatidagi testlar bilan. Serversiz ishlaydi, maʼlumotlar localStorage’da saqlanadi.



## Ishga tushirish
`index.html` faylini brauzerda oching.

## Demo hisoblar
- Administrator: admin / admin123
- Oʻqituvchi: teacher / teacher123
- Talaba: student / student123 (yoki "Yangi hisob" orqali roʻyxatdan oʻting)

## Imkoniyatlar
- Rollar: talaba, oʻqituvchi, administrator
- Talaba: roʻyxatdan oʻtish, test topshirish (taymer, savollar navigatsiyasi), natija va xatolar tahlili, natijalar tarixi
- Oʻqituvchi: test yaratish (nom, vaqt, oʻtish bali, savollar), natijalarni koʻrish, testni oʻchirish
- Administrator: foydalanuvchilarni boshqarish, barcha natijalarni koʻrish

## Fayllar
- index.html — sahifa asosi
- css/style.css — dizayn (yorugʻ/qorongʻi rejim)
- js/data.js — maʼlumotlar qatlami (localStorage)
- js/app.js — interfeys va biznes mantiq

## Keyingi qadamlar (real tizim uchun)
- Server (Node.js/PHP) va MySQL maʼlumotlar bazasi
- Parollarni hash qilish (bcrypt), JWT/sessiya
- Savollarni aralashtirish, testni bitta qurilmada cheklash
- Excel/PDF hisobotlar

## Yangi imkoniyatlar
- Tungi/kunduzgi rejim (tanlov saqlanadi)
- Profil: foydalanuvchi parolini oʻzi oʻzgartiradi
- Administrator: istalgan foydalanuvchi parolini qoʻlda oʻzgartiradi va yangi foydalanuvchi qoʻshadi
- Reyting jadvali, javob variantlari har urinishda aralashtiriladi
