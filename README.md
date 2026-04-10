# Yardım Merkezi (Help Center)

Kullanıcıların sık sorulan sorulara göz atabileceği, kategorilere göre makalelere erişebileceği ve makale detaylarını inceleyebileceği bir **Yardım Merkezi** uygulaması.

---

## Kurulum

### Gereksinimler

- **Node.js** >= 18
- **npm** >= 9

### Adımlar

```bash
# 1. Repoyu klonlayın
git clone <repo-url>
cd helpcenter-fe-case

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev

# 4. Tarayıcıda açın
# http://localhost:3000
```

### Diğer Komutlar

| Komut           | Açıklama                       |
| --------------- | ------------------------------ |
| `npm run dev`   | Geliştirme sunucusunu başlatır |
| `npm run build` | Production build oluşturur     |
| `npm run start` | Production sunucusunu başlatır |
| `npm run lint`  | ESLint ile kod kontrolü yapar  |

---

## Kullanılan Teknolojiler

| Teknoloji                 | Versiyon | Kullanım Amacı                                   |
| ------------------------- | -------- | ------------------------------------------------ |
| **Next.js**               | 14.2     | App Router, SSR/SSG, dosya tabanlı routing       |
| **React**                 | 18       | UI bileşen kütüphanesi                           |
| **TypeScript**            | 5        | Tip güvenliği ve geliştirici deneyimi            |
| **Tailwind CSS**          | 3.4      | Utility-first CSS framework                      |
| **Zustand**               | 5        | Hafif ve performanslı global state yönetimi      |
| **Framer Motion**         | 11       | Animasyonlar ve geçiş efektleri                  |
| **Lucide React**          | 0.360    | İkon kütüphanesi                                 |
| **clsx + tailwind-merge** | -        | Koşullu ve çakışmasız Tailwind class birleştirme |

---

## Proje Yapısı

```
src/
├── app/                    # Next.js App Router sayfaları
│   ├── yardim-merkezi/     # Ana sayfa ve makale detay (Hash-Based Routing)
│   ├── layout.tsx          # Root layout (Header + Sidebar + Main)
│   └── globals.css         # CSS değişkenleri ve global stiller
├── assets/                 # Statik görseller ve ikonlar
├── components/
│   ├── features/           # İş mantığı bileşenleri (ArticleDetailView, HelpCenterContent, HelpCenterHero)
│   ├── layout/             # Yapısal bileşenler (Header, Sidebar)
│   └── ui/                 # Yeniden kullanılabilir UI bileşenleri (ArticleCard, Pagination, SearchBar)
├── constants/              # Statik metinler (TEXTS)
├── lib/                    # Utility fonksiyonları ve custom hook'lar (useHashRouter)
├── mock/                   # JSON veri kaynağı
├── store/                  # Zustand store (useHelpStore)
└── types/                  # TypeScript tip tanımları
```

---

## Alınan Kararlar

### 1. Hash-Based URL Routing

Uygulama, tek bir sayfa yapısı içerisinde (Single Page Application deneyimi) yüksek performanslı bir routing mekanizması kullanır.

- **Neden:** Makale geçişlerinde tam sayfa yenilemesini (full page reload) önlemek ve Next.js'in App Router avantajlarını korurken fragment bazlı state yönetimini (`id` bazlı linkleme) sağlamak için tercih edildi.
- **Uygulama:** `useHashRouter` custom hook'u geliştirildi. Bu hook:
  - `window.location.hash` değerini dinleyerek global store'daki `activeArticleSlug`'ı günceller.
  - `router.push` yerine URL hash'ini manipüle ederek tarayıcı geçmişini (history) korur.
  - Paylaşılabilir URL desteği sağlar (Örn: `/yardim-merkezi#hesap-guvenligi`).

### 2. Performans Odaklı Veri Çekimi

- **Summary Model:** Ana sayfada yalnızca kategori ve özet (summary) bilgileri yüklenir.
- **Hydration Model:** Kullanıcı ilgili makaleye tıklandığında, sadece o makalenin detay içeriği (`content`, `images`) çekilerek gereksiz veri yüklemesinin önüne geçilir.
- **Server Components:** Statik bölümler (Hero, static text) Server Component olarak render edilerek JS bundle boyutu optimize edilmiştir.

### 3. State Yönetimi: Zustand

Filtreleme, makale seçimi ve arama state'i için **Zustand** kullanılmıştır.
- **Senkronizasyon:** Arama çubuğu (Header ve Sidebar) tek bir store üzerinden senkronize çalışır.
- **Selector Pattern:** Store içindeki veriye erişirken selector'lar kullanılarak gereksiz re-render'lar minimuma indirgenmiştir.

---

## Notlar

- Uygulama **dark mode** teması üzerine kurulmuştur.
- Mock veri `src/mock/helpCenterData.json` dosyasında tutulur.
- Sidebar ve Mobil Drawer animasyonları **Framer Motion** ile akıcı hale getirilmiştir.
- Proje **fully responsive** olup, mobil cihazlarda optimize edilmiş bir deneyim sunar.
- GitHub Actions ile CI/CD süreçleri (build, lint, type-check) otomatiğe bağlanmıştır.
