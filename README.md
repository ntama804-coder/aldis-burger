# 🍔 Aldi's Burger — Website Toko Burger

Website toko burger modern dengan Node.js + EJS. Tampilan bold hitam-kuning, responsif, dan siap pakai.

---

## 📁 Struktur Proyek

```
aldis-burger/
├── app.js                    # Entry point Express
├── package.json
├── data/
│   └── menuData.js           # Data menu & testimoni
├── controllers/
│   ├── homeController.js
│   ├── menuController.js
│   └── orderController.js
├── routes/
│   ├── homeRoutes.js
│   ├── menuRoutes.js
│   └── orderRoutes.js
├── views/
│   ├── partials/
│   │   ├── header.ejs        # Navbar (shared)
│   │   └── footer.ejs        # Footer (shared)
│   ├── home.ejs              # Halaman Home
│   ├── menu.ejs              # Halaman Menu
│   ├── order.ejs             # Halaman Order/Cart
│   ├── order-success.ejs     # Konfirmasi pesanan
│   └── 404.ejs               # Halaman 404
└── public/
    ├── css/
    │   └── style.css         # Styling lengkap
    └── js/
        └── main.js           # Cart, interaksi, animasi
```

---

## 🚀 Cara Menjalankan

### 1. Pastikan Node.js sudah terinstall
```bash
node -v   # minimal v14+
```

### 2. Install dependencies
```bash
npm install
```

### 3. Jalankan server
```bash
# Mode production
npm start

# Mode development (auto-reload)
npm run dev
```

### 4. Buka di browser
```
http://localhost:3000
```

---

## 📄 Halaman yang Tersedia

| Route        | Deskripsi                                      |
|--------------|------------------------------------------------|
| `/`          | Home — hero, menu unggulan, testimoni, CTA     |
| `/menu`      | Semua menu dengan filter kategori              |
| `/menu?category=Spicy` | Filter menu per kategori              |
| `/order`     | Halaman pemesanan + ringkasan cart             |
| `/order/place` | POST endpoint submit pesanan               |

---

## 🎨 Desain & Teknologi

- **Backend**: Node.js + Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Styling**: Pure CSS dengan CSS Variables
- **Font**: Bebas Neue (display) + Barlow Condensed (heading) + Barlow (body)
- **Warna**: Kuning `#FFD600` + Hitam `#0A0A0A`
- **Responsif**: Mobile-first, breakpoint di 480px, 768px, 1024px

---

## 🛒 Fitur

- ✅ Navbar sticky dengan mobile hamburger menu
- ✅ Hero section animasi dengan stats
- ✅ Kartu menu interaktif (tambah ke cart via toast notification)
- ✅ Filter menu per kategori
- ✅ Halaman order dengan quantity control
- ✅ Cart tersimpan di localStorage antar halaman
- ✅ Ringkasan pesanan real-time
- ✅ Form validasi sebelum submit
- ✅ Halaman konfirmasi pesanan dengan order ID
- ✅ Scroll animations
- ✅ Custom scrollbar
- ✅ Halaman 404 custom

---

## ✏️ Kustomisasi

### Tambah/ubah menu
Edit file `data/menuData.js`:
```js
{
  id: 7,
  name: "Nama Burger",
  price: 55000,
  description: "Deskripsi...",
  category: "Premium",
  tag: "Baru",
  emoji: "🍔",
  calories: 700
}
```

### Ubah port
Ubah variabel `PORT` di `app.js` atau gunakan environment variable:
```bash
PORT=8080 npm start
```

### Integrasi database
Ganti `data/menuData.js` dengan query ke MongoDB/MySQL di controller masing-masing.

---

## 📞 Kontak & Konfigurasi Toko

Edit informasi toko di `views/partials/footer.ejs`:
- Alamat toko
- Nomor WhatsApp
- Jam operasional
- Username Instagram

---

*Dibuat dengan 🍔 dan semangat bold oleh Aldi's Burger Dev Team*
