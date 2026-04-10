# Yardım Merkezi (Help Center)

Kullanıcıların sık sorulan sorulara göz atabileceği, kategorilere göre makalelere erişebileceği ve makale detaylarını inceleyebileceği bir **Yardım Merkezi** uygulaması.

![Ana Ekran](public/docs/main-page.png)
![Makale Detay Ekranı](public/docs/article-detail.png)

[Canlı Demo](https://helpcenter-fe-case.vercel.app/yardim-merkezi)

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
| **Next.js**               | 16       | App Router, RSC, dosya tabanlı routing           |
| **React**                 | 19       | UI bileşen kütüphanesi                           |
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
│   ├── yardim-merkezi/     # Ana sayfa (Server Component) ve makale detay
│   ├── layout.tsx          # Root layout (Header + Sidebar + Main)
│   └── globals.css         # CSS değişkenleri ve global stiller
├── assets/                 # Statik görseller ve ikonlar
├── components/
│   ├── features/           # İş mantığı bileşenleri (ArticleDetailView, HelpCenterClientShell, HelpCenterHero)
│   ├── layout/             # Yapısal bileşenler (Header, Sidebar)
│   └── ui/                 # Yeniden kullanılabilir UI bileşenleri (ArticleCard, Pagination, SearchBar)
├── constants/              # Statik metinler (TEXTS)
├── lib/                    # Utility fonksiyonları ve custom hook'lar (useHashRouter, data service)
├── mock/                   # JSON veri kaynağı
├── store/                  # Zustand store (useHelpStore) ve selector fonksiyonları (selectors.ts)
└── types/                  # TypeScript tip tanımları
```

---

## Alınan Kararlar

### 1. Hash-Based URL Routing

Uygulama, tek bir sayfa yapısı içerisinde (Single Page Application deneyimi) yüksek performanslı bir routing mekanizması kullanır.

- **Neden:** Makale geçişlerinde tam sayfa yenilemesini (full page reload) önlemek ve Next.js'in App Router avantajlarını korurken slug bazlı state yönetimini (hash (#) tabanlı linkleme) sağlamak için tercih edildi.
- **Uygulama:** `useHashRouter` custom hook'u geliştirildi. Bu hook:
  - `window.location.hash` değerini dinleyerek global store'daki `activeArticleSlug`'ı günceller.
  - URL hash'ini manipüle ederek tarayıcı geçmişini (history) korur.
  - Paylaşılabilir URL desteği sağlar (Örn: `/yardim-merkezi#hesap-guvenligi`).

### 2. Server Component Mimarisi

- **Sayfa-seviyesinde RSC:** `yardim-merkezi/page.tsx` bir Server Component olarak render edilir. Statik `HelpCenterHero` bileşeni sunucu tarafında render edilerek client JS bundle'ından hariç tutulur.
- **Client Boundary:** İnteraktif bölümler (`HelpCenterClientShell`) ayrı bir `"use client"` boundary içerisinde çalışır. Bu sayede yalnızca etkileşim gerektiren bileşenler client bundle'a dahil edilir.
- **Veri Servisi:** `lib/data.ts` dosyası `"use server"` directive'i ile makale detay verilerini sunucuda çözümleyen asenkron bir servis katmanı sunar.

### 3. State Yönetimi: Zustand

Filtreleme, makale seçimi ve arama state'i için **Zustand** kullanılmıştır.

- **Selector Pattern:** Store'a erişim her yerde `useHelpStore((s) => s.field)` selector pattern'i ile yapılır. Bu, gereksiz re-render'ları önler.
- **Standalone Selectors:** Türetilmiş veri (merged article, category lookup vb.) `store/selectors.ts` dosyasındaki bağımsız selector fonksiyonları ile hesaplanır.
- **Filter Cache:** `filterData` fonksiyonu aynı query tekrar geldiğinde hesaplamayı atlayan bir cache mekanizması içerir.
- **Senkronizasyon:** Arama çubuğu (Header ve Sidebar) tek bir store üzerinden senkronize çalışır.

---

## Notlar

- Uygulama **dark mode** teması üzerine kurulmuştur.
- Mock veri `src/mock/helpCenterData.json` dosyasında tutulur (4 kategori, 22 makale).
- Sidebar ve Mobil Drawer animasyonları **Framer Motion** ile akıcı hale getirilmiştir.
- Proje responsive olup, mobil cihazlarda optimize edilmiş bir deneyim sunar.
- GitHub Actions ile CI/CD süreçleri (build, type-check) otomatiğe bağlanmıştır.
- Loading state'i için **Skeleton** bileşenleri kullanılmıştır.
- Daha fazla teknik detay için [SDD.md](SDD.md) dosyasını inceleyebilirsiniz.
