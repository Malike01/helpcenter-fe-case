# Software Developer Document (SDD) - Yardım Merkezi

## 1. Giriş (Introduction)

Bu döküman, **itemAVM Yardım Merkezi** (Help Center) projesinin yazılım mimarisini, teknik kararlarını ve geliştirme süreçlerini açıklamaktadır. Projenin amacı, mevcut codebase'in üzerine çıkarak yüksek performanslı, ölçeklenebilir ve sürdürülebilir bir ön uç (frontend) mimarisi inşa etmektir.

## 2. Mimari ve Teknoloji Yığını (Architecture & Tech Stack)

Proje, modern web standartlarına uygun olarak en güncel ekosistem araçlarıyla inşa edilmiştir:

- **Framework:** Next.js 14+ (App Router)
- **Kütüphane:** React 18
- **Programlama Dili:** TypeScript 5 (Katamı tipler ve Type Safety için)
- **Stil & Tasarım Sistemi:** Tailwind CSS 3.4 (Utility-First), clsx & tailwind-merge
- **Animasyon:** Framer Motion (Akıcı UI geçişleri ve mikro etkileşimler)
- **Durum Yönetimi (State Management):** Zustand (Global durum, filtreleme vs. yönetimi)

Proje yapısı modüler şekilde ayrılmıştır:

- `app/`: Next.js yönlendirmesi (Routing), layout ve page yapıları.
- `components/ui/`: Tekrar kullanılabilir (Reusable) alt seviye bileşenler (Card, Input).
- `components/features/`: İş mantığı içeren üst seviye bileşenler (ArticleDetailView).
- `components/layout/`: Ana düzeni sağlayan bileşenler (Sidebar, Header).
- `lib/ & hooks/`: Yardımcı fonksiyonlar ve özel hook'lar (`useHashRouter`, `utils`).

## 3. Veri Akışı ve Veri Mimarisi (Data Flow & Architecture)

Yardım Merkezi verileri `src/mock/helpCenterData.json` üzerinde mock bir veritabanı gibi modellenmiştir. Ölçeklenebilirlik ve performans için veri fetch stratejisi ikiye ayrıştırılmıştır:

1. **Listeleme (Summary Model):** Ana sayfa yüklendiğinde yalnızca makale özetleri çekilir (Kategori ID, Slug, Başlık, Özet). Bu, büyük boyutlu yazıların (content) payload'a eklenmesini engelleyerek İlk Yükleme Süresini (First Load Time) optimize eder.
2. **Detay Sayfası (Hydration Model):** Kullanıcı ilgili makaleye gittiğinde, sadece o makaleye ait tam içerik veritabanı (mock/json) katmanından çekilir.

## 4. Routing Stratejisi (Hash-Based)

Proje, Next.js App Router üzerinde **Hash-Based Routing** mekanizmasını benimsemiştir.

- **URL Yapısı:** `/yardim-merkezi#makale-slug`
- **Mekanizma:** `useHashRouter` hook'u tarayıcının `window.location.hash` event'ini dinler. Hash değiştiğinde Zustand store üzerindeki `activeArticleSlug` state'ini günceller.
- **Performans:** Sayfa bütününde (`layout.tsx`) re-render tetiklemeden yalnızca içerik alanının (`ArticleDetailView` veya `HelpCenterContent`) değişmesi sağlanır. Bu, anlık geçiş ve yüksek kullanıcı deneyimi sunar.

## 5. UI/UX ve Bileşen Tasarımı

Arayüz bileşenleri "Pixel-Perfect" standartlara göre inşa edilmiştir:

- **Responsive Dizayn:** Mobil ve masaüstü arası uyumlu grid yapısı kurulmuştur.
- **Partial Hydration:** Sayfa yapısı Server ve Client component olarak ayrıştırılmıştır. Statik Hero bölümü Server Component olarak render edilerek JS yükü azaltılmıştır.
- **Mobil UX:** Mobil menü animasyonlu bir drawer olarak tasarlanmış, arama çubuğu tüm ekranlarda senkronize edilmiştir.
- **Framer Motion:** Kartların yüklenişi (staggered animation), sidebar açılışları ve sayfa geçişleri akıcı hale getirilmiştir.

## 6. API Kontratı (İnterfaceler)

Tüm veri yapıları `src/types/index.ts` altında tiplendirilmiştir:

| Interface         | Kullanım Amacı                                  |
| :---------------- | :---------------------------------------------- |
| `ArticleSummary`  | Listeleme için hafif veri modeli                |
| `ArticleDetail`   | İçerik ve görselleri içeren detay modeli        |
| `EnrichedArticle` | Kategori bilgisiyle güçlendirilmiş liste modeli |
| `MergedArticle`   | View tarafında kullanılan tam makale modeli     |
| `HelpStore`       | Global state (Zustand) kontratı                 |

## 7. Error Handling ve Güvenlik

- **Graceful Degradation:** Geçersiz bir slug/hash girildiğinde uygulama çökmez; "Makale Bulunamadı" uyarısı gösterilir.
- **Strict Typing:** Proje genelinde `any` kullanımı yasaklanmış, tüm prop ve state transition'ları tip güvenliği altındadır.
- **Input Validation:** Arama girdilerinde sanitization ve debounce uygulanarak performans korunur.

## 8. Erişilebilirlik (Accessibility)

- **Keyboard Navigasyonu:** Tüm interaktif öğeler (butonlar, linkler) klavye ile erişilebilir durumdadır.
- **ARIA:** `aria-label`, `aria-expanded` ve `aria-live` etiketleri ile ekran okuyucu desteği sağlanmıştır.
- **Renk Kontrastı:** Metin ve arka plan renkleri WCAG standartlarına uygun kontrast oranlarındadır.
- **Touch Targets:** Mobilde tıklanabilir alanlar minimum 44x44px boyutundadır.
