# Atölye Envanteri

Mesleki gelişim programında uygulamalı olarak öğrenilen **geleneksel** (ebru, çini, hat, tezhip, kilim...) ve **dijital** (illüstrasyon, 3D modelleme, piksel sanat, animasyon...) tekniklerle üretilen eserlerin kişisel envanterini tutan bir web uygulaması. İki dünyayı birleştiren çalışmalar **karma** tür olarak ayrıca takip edilir.

> Web Geliştirme; JavaScript Proje Yönergesi kapsamında, TODO App mantığı temel alınarak geliştirilmiştir.

**Canlı demo:** `https://atolye-envaterinetlifyapp.netlify.app/` &nbsp;·&nbsp; **GitHub:** `https://github.com/galibeyilmaz/atolye-envanteri.git`

![Ana sayfa](docs/screenshots/01-ana-sayfa.png)

## Özellikler

| İşlem | Açıklama |
|---|---|
| **Ekle** | "+ Yeni Eser" ile ad, teknik türü, teknik, malzeme, durum, süre ve not girilerek eser eklenir. Teknik listesi seçilen türe göre değişir. |
| **Listele** | Eserler kart halinde listelenir; metin araması, tür ve durum filtresi vardır. Üstte toplam eser, tamamlanan, üretimdeki eser, toplam emek (saat) ve teknik dağılımı gösterilir. |
| **Güncelle** | "Düzenle" ile tüm bilgiler değiştirilir; "İlerlet →" ile eser *Fikir → Üretimde → Tamamlandı* aşamalarında ilerletilir. |
| **Sil** | "Sil" butonu onay penceresi açar, onaylanınca eser kaldırılır. |

- Veriler **LocalStorage**'da saklanır; sayfa yenilense de kaybolmaz. İlk açılışta 6 örnek eser yüklenir.
- Mobil uyumlu (responsive) tasarım.

| Ekleme formu | Mobil görünüm |
|---|---|
| ![Form](docs/screenshots/02-eser-ekleme-formu.jpg) | <img src="docs/screenshots/03-mobil-gorunum.png" width="260"> |

## Kullanılan Teknolojiler

- **React 19** (JavaScript kütüphanesi)
- **Vite** (geliştirme sunucusu ve derleme aracı)
- **Tailwind CSS 4**
- **LocalStorage** (tarayıcıda veri saklama)
- **Netlify** (yayınlama)

## Kurulum ve Çalıştırma

Gereksinim: Node.js 18 veya üzeri.

```bash
git clone https://github.com/galibeyilmaz/atolye-envanteri.git
cd 2-web-atolye-envanteri
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

Üretim derlemesi: `npm run build` (çıktı `dist/` klasörüne yazılır), önizleme: `npm run preview`.

## Netlify ile Yayınlama

**Yol 1 — GitHub bağlantısı (önerilen):** Netlify'da *Add new site → Import an existing project → GitHub* seçip bu repoyu bağlayın. Ayarlar `netlify.toml` dosyasından otomatik okunur (build: `npm run build`, publish: `dist`).

**Yol 2 — Sürükle bırak:** `npm run build` çalıştırın, oluşan `dist` klasörünü <https://app.netlify.com/drop> sayfasına sürükleyin.

**Yol 3 — CLI:**
```bash
npx netlify-cli deploy --prod --dir=dist
```

## Klasör Yapısı

```
src/
├── components/     # Header, Footer, StatsBar, FilterBar, ItemCard, ItemForm, Modal, ConfirmDelete, Toast
├── pages/          # InventoryPage (envanter), AboutPage (hakkında)
├── interfaces/     # InventoryItem: veri yapısı (JSDoc), teknik/durum sabitleri, createItem()
├── utils/          # useInventory (CRUD hook), storage (LocalStorage), sampleData
├── App.jsx         # Sayfa geçişleri
├── main.jsx        # Giriş noktası
└── index.css       # Tailwind ve tema renkleri
```

## Proje Çıktıları

- HTML, CSS ve JavaScript temelleri; React bileşenleri, state ve custom hook kullanımı
- Tailwind CSS kurulumu ve tema özelleştirme
- Ekle / Listele / Güncelle / Sil işlemlerinin tamamı
- GitHub'a yükleme ve Netlify ile yayınlama
