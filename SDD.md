# Software Developer Document (SDD) - Yardım Merkezi

## 1. Giriş (Introduction)

Bu döküman, **itemAVM Yardım Merkezi** (Help Center) projesinin yazılım mimarisini, teknik kararlarını ve geliştirme süreçlerini açıklamaktadır. Projenin amacı, yüksek performanslı, ölçeklenebilir ve sürdürülebilir bir ön uç (frontend) mimarisi inşa etmektir.

## 2. Mimari ve Teknoloji Yığını (Architecture & Tech Stack)

Proje, modern web standartlarına uygun olarak en güncel ekosistem araçlarıyla inşa edilmiştir:

- **Framework:** Next.js 16 (App Router, React Server Components)
- **Kütüphane:** React 19
- **Programlama Dili:** TypeScript 5 (Strict mode, sıfır `any` kullanımı)
- **Stil & Tasarım Sistemi:** Tailwind CSS 3.4 (Utility-First), clsx & tailwind-merge
- **Animasyon:** Framer Motion (Akıcı UI geçişleri ve mikro etkileşimler)
- **Durum Yönetimi (State Management):** Zustand (Selector pattern ile global durum yönetimi)

Proje yapısı modüler şekilde ayrılmıştır:

- `app/`: Next.js yönlendirmesi (Routing), layout ve page yapıları.
- `components/ui/`: Tekrar kullanılabilir (Reusable) alt seviye bileşenler (Card, Pagination, SearchBar).
- `components/features/`: İş mantığı içeren üst seviye bileşenler (ArticleDetailView, HelpCenterClientShell).
- `components/layout/`: Ana düzeni sağlayan bileşenler (Sidebar, Header).
- `lib/`: Yardımcı fonksiyonlar, custom hook'lar (`useHashRouter`) ve veri servisi (`data.ts`).
- `store/`: Zustand store (`useHelpStore.ts`) ve bağımsız selector fonksiyonları (`selectors.ts`).

## 3. Veri Akışı ve Veri Mimarisi (Data Flow & Architecture)

Yardım Merkezi verileri `src/mock/helpCenterData.json` üzerinde mock bir veritabanı gibi modellenmiştir. Ölçeklenebilirlik ve performans için veri fetch stratejisi ikiye ayrıştırılmıştır:

1. **Listeleme (Summary Model):** Ana sayfa yüklendiğinde yalnızca makale özetleri çekilir (Kategori ID, Slug, Başlık, Özet). Bu, büyük boyutlu yazıların (content) payload'a eklenmesini engelleyerek İlk Yükleme Süresini (First Load Time) optimize eder.
2. **Detay Sayfası (Hydration Model):** Kullanıcı ilgili makaleye gittiğinde, sadece o makaleye ait tam içerik veritabanı (mock/json) katmanından `"use server"` fonksiyonları ile çekilir.

## 4. Routing Stratejisi (Hash-Based)

Proje, Next.js App Router üzerinde **Hash-Based Routing** mekanizmasını benimsemiştir.

- **URL Yapısı:** `/yardim-merkezi#makale-slug`
- **Mekanizma:** `useHashRouter` hook'u tarayıcının `window.location.hash` event'ini dinler. Hash değiştiğinde Zustand store üzerindeki `activeArticleSlug` state'ini günceller.
- **Performans:** `yardim-merkezi/page.tsx` bir Server Component olarak render edilir. Client-side routing mantığı `HelpCenterClientShell` client boundary'si içinde izole edilmiştir. Bu sayede statik hero bölümü sunucu tarafında render edilerek JS yükü azaltılır.

## 5. State Yönetimi Mimarisi

### Store Tasarımı

Zustand store'u yalnızca **state alanları** ve **setter action'ları** içerir. Türetilmiş veri hesaplamaları store dışında, bağımsız selector fonksiyonlarında yapılır:

```
store/
├── useHelpStore.ts    # State + Setters (pure store)
└── selectors.ts       # Standalone derived-data selectors
```

### Selector Pattern

Tüm bileşenler store'a selector fonksiyonlarıyla erişir:

```tsx
// ✅ Fine-grained selector — yalnızca bu alan değiştiğinde re-render
const filteredArticles = useHelpStore((s) => s.filteredArticles);

// ✅ Derived data — standalone selector
const article = useHelpStore(selectMergedArticle);
```

### Performans Optimizasyonları

- **Filter Cache:** `filterData` aynı query tekrar geldiğinde hesaplamayı atlayan modül-seviyesinde bir cache mekanizması kullanır.
- **Pre-computed Maps:** Slug bazlı makale ve kategori lookup'ları `O(1)` karmaşıklıkta çalışan `Map` yapılarıyla sağlanır.

## 6. UI/UX ve Bileşen Tasarımı

- **Responsive Tasarım:** Mobil ve masaüstü arası uyumlu grid yapısı kurulmuştur (1→2→3 kolon geçişi).
- **RSC Boundary:** Sayfa yapısı Server ve Client component olarak ayrıştırılmıştır. `HelpCenterHero` sunucu tarafında render edilerek client JS bundle'ının boyutu azaltılmıştır.
- **Mobil UX:** Mobil menü animasyonlu bir drawer olarak tasarlanmış, arama çubuğu tüm ekranlarda senkronize edilmiştir.
- **Framer Motion:** Kartların yüklenişi (staggered animation), sidebar açılışları ve sayfa geçişleri akıcı hale getirilmiştir.

## 7. API Kontratı (İnterfaceler)

Tüm veri yapıları `src/types/index.ts` altında tiplendirilmiştir:

| Interface         | Kullanım Amacı                                        |
| :---------------- | :---------------------------------------------------- |
| `ArticleSummary`  | Listeleme için hafif veri modeli                      |
| `ArticleDetail`   | İçerik ve görselleri içeren detay modeli              |
| `EnrichedArticle` | Kategori bilgisiyle güçlendirilmiş liste modeli       |
| `MergedArticle`   | View tarafında kullanılan tam makale modeli           |
| `HelpStore`       | Global state (Zustand) kontratı — state + setter only |

## 8. Error Handling ve Güvenlik

- **Graceful Degradation:** Geçersiz bir slug/hash girildiğinde uygulama çökmez; "Makale Bulunamadı" uyarısı gösterilir.
- **Strict Typing:** Proje genelinde `any` kullanımı yasaklanmış, tüm prop ve state transition'ları tip güvenliği altındadır.
- **Debounce:** Arama girdilerinde 400ms debounce uygulanarak performans ve kullanıcı deneyimi korunur.

## 9. Erişilebilirlik (Accessibility)

- **Keyboard Navigasyonu:** Tüm interaktif öğeler (butonlar, linkler) klavye ile erişilebilir durumdadır.
- **ARIA Attributes:** `aria-label`, `aria-expanded`, `aria-current` ve `aria-live` etiketleri ile ekran okuyucu desteği sağlanmıştır.
- **Renk Kontrastı:** Metin ve arka plan renkleri yeterli kontrast oranlarında tutulmuştur.
