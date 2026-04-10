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

Proje yapısı "Feature-Sliced" prensiplerinden esinlenerek modüler şekilde ayrılmıştır:

- `app/`: Next.js yönlendirmesi (Routing), layout ve page yapıları.
- `components/ui/`: Tekrar kullanılabilir (Reusable) alt seviye bileşenler (Card, Input).
- `components/features/`: İş mantığı içeren üst seviye bileşenler (ArticleDetailView).
- `components/layout/`: Ana düzeni sağlayan bileşenler (Sidebar, Header).
- `lib/ & hooks/`: Yardımcı fonksiyonlar ve özel hook'lar (`useHashRouter`, `utils`).

## 3. Veri Akışı ve Veri Mimarisi (Data Flow & Architecture)

Yardım Merkezi verileri `src/mock/helpCenterData.json` üzerinde mock bir veritabanı gibi modellenmiştir. Ölçeklenebilirlik ve performans için veri fetch stratejisi ikiye ayrıştırılmıştır:

1. **Listeleme (Summary Model):** Ana sayfa yüklendiğinde yalnızca makale özetleri çekilir (Kategori ID, Slug, Başlık, Özet). Bu, büyük boyutlu yazıların (content) payload'a eklenmesini engelleyerek İlk Yükleme Süresini (First Load Time) optimize eder.
2. **Detay Sayfası (Hydration Model):** Kullanıcı ilgili makaleye gittiğinde, sadece o makaleye ait tam içerik veritabanı (mock/json) katmanından çekilir.

## 4. Routing Stratejisi

_Eski Durum:_ Uygulama ilk başlarda tek sayfa formunda ve URL hash'leri (`#slug`) kullanılarak çalışmaktaydı.
_Yeni Durum:_ Bu yapı, **Next.js Dynamic Routing** (`/yardim-merkezi/[slug]`) yetenekleriyle güncellenmiştir.

- **Neden Yapıldı?** Arama motoru optimizasyonu (SEO) ve Server-Side Rendering (SSR) potansiyelini artırmak amacıyla.
- **useHashRouter Hook'u:** API uyumluluğunu bozmamak (backward compatibility) için isim korunmuş, içerisi Next Router'ı kullanacak şekilde proxy edilmiştir.

## 5. UI/UX ve Bileşen Tasarımı

Arayüz bileşenleri "Pixel-Perfect" standartlara göre inşa edilmiştir:

- **Responsive Dizayn:** Mobil ve masaüstü arası uyumlu grid yapısı kurulmuştur.
- **Scroll Bar Optimizasyonları:** Sayfa içeriği az olduğunda dahi footer veya ana container esneyerek (`flex-1`) düzen bozulmasını ve "flickering" yaşanmasını engeller. Scroll bar'larının çıkmaması için overflow kontrolleri layout üzerinde global olarak verilmiştir.
- **Iconlar ve Görsellik:** Lucide-React ile svg ikonlar optimize edilmiştir.
- **Framer Motion ile Mikro Animasyonlar:** Hover anında kartların yukarı çıkması, tıklandığında (tap) ezilmesi efekti, sidebar kategori açılışlarında akıcı (spring) animasyonlar eklenmiştir.

## 6. Optimizasyonlar ve Kod Kalitesi

- **Statik Metinlerin Merkezileşmesi:** Uygulamadaki tüm metinler `constants/index.ts` altında konumlandırılmıştır.
- **Görsel Yönetimi:** Statik assetler "Image Map" patterni ile (key-value mantığında) birleştirilip Next `Image` komponentine parse edilmektedir.
- **Modüler CSS Çalışması:** `globals.css` içerisinde CSS değişkenleri konfigüre edilip temanın (dark/light) tek merkezden projelendirilmesi amaçlanmıştır.
