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
│   ├── yardim-merkezi/     # Ana sayfa ve makale detay (hash routing)
│   ├── layout.tsx          # Root layout (Header + Sidebar + Main)
│   └── globals.css         # CSS değişkenleri ve global stiller
├── assets/                 # Statik görseller ve ikonlar
├── components/
│   ├── features/           # İş mantığı bileşenleri (ArticleDetailView, FeedbackSection)
│   ├── layout/             # Yapısal bileşenler (Header, Sidebar)
│   └── ui/                 # Yeniden kullanılabilir UI bileşenleri (ArticleCard, Pagination, SearchBar)
├── constants/              # Statik metinler (TEXTS)
├── lib/                    # Utility fonksiyonları ve custom hook'lar
├── mock/                   # JSON veri kaynağı
├── store/                  # Zustand store
└── types/                  # TypeScript tip tanımları
```

---

## Alınan Kararlar

### 1. Performans Odaklı Veri Çekimi ve Dinamik Routing

Makale detay sayfaları için eski hash tabanlı yapı yerine Next.js **App Router Dinamik Routing (`/yardim-merkezi/[slug]`)** yapısına geçilmiştir.

- **Neden:** Performans optimizasyonu amacıyla ana sayfada yalnızca kategori ve özet (summary) bilgileri yüklenir. Kullanıcı ilgili makaleye tıkladığında, sadece o makalenin detay içeriği çekilerek gereksiz veri yüklemesinin önüne geçilir.
- **Uygulama:** `useHashRouter` hook'u (eski uyumluluk için aynı isimde bırakılmıştır) Next.js `useRouter` ile entegre edilmiştir.

### 2. Veri Yapısı: Summary vs Detail Ayrımı

JSON veri dosyası iki katmanlı olarak tasarlandı:

- **`categories`** → Yalnızca `id`, `slug`, `title`, `summary` (hafif veri)
- **`articleDetails`** → `content`, `images`, `stats` (ağır veri, slug ile erişilir)

**Neden:** Ana sayfa yüklenirken tüm makale içeriklerinin çekilmesine gerek yok. İlgili makaleye gidince routing parametreleri kullanılarak sadece ilgili makalenin detayına erişilir. Bu ayrım performans kazancı sağlar.

### 3. Feedback Bileşeninde Local State

"Bu İçeriği Faydalı Buldunuz mu?" bölümü global store yerine **local state** ile yönetilir.

- **Neden:** Feedback verisi yalnızca o sayfada geçerli, diğer bileşenlerle paylaşılmasına gerek yok. Local state kullanmak gereksiz re-render'ları önler ve bileşeni izole tutar.
- **Uygulama:** `FeedbackSection`, `initialStats` prop'u ile başlatılır ve `useState` ile like/dislike sayaçlarını yönetir.

### 4. Görsel Yönetimi: Image Map Pattern

JSON dosyasında görseller dosya yolu yerine **tanımlayıcı key** (`"cover-image"`) olarak saklanır. Component tarafında bu key'ler import edilmiş statik asset'lere (`articleImageMap`) çözümlenir.

- **Neden:** Next.js `Image` bileşeni statik import'lar ile webpack optimizasyonundan (boyut optimizasyonu, lazy loading) faydalanır. JSON'da dosya yolu saklamak bu optimizasyonları devre dışı bırakırdı.

### 5. Statik Metinlerin Merkezileştirilmesi

Tüm UI metinleri `constants/index.ts` dosyasında `TEXTS` objesi altında tutulur.

- **Neden:** Hardcoded string'ler önlenir, olası bir i18n entegrasyonuna zemin hazırlanır ve metin değişiklikleri tek noktadan yönetilir.

### 6. Skeleton ve Loading Yönetimi

- Arama sırasında debounce (400ms) uygulanır ve skeleton kartlar gösterilir.
- `AnimatePresence mode="wait"` ile skeleton → içerik → boş sonuç geçişleri animasyonlu yapılır.
- Her skeleton kartı staggered delay ile cascade efekti oluşturur.

---

## Notlar

- Uygulama **dark mode** teması üzerine kurulmuştur. Renk paleti CSS custom properties ile yönetilir (`globals.css`).
- Mock veri `src/mock/helpCenterData.json` dosyasında tutulur. Gerçek bir API entegrasyonunda bu dosya bir API çağrısı ile değiştirilmelidir.
- Sidebar accordion animasyonları **Framer Motion** `AnimatePresence` ile yönetilir.
- Proje **responsive** tasarıma sahiptir. Mobil görünümde sidebar, hamburger menü drawer olarak açılır.
- GitHub Actions ile her push ve PR'da **type-check** ve **build** adımları otomatik çalışır.
