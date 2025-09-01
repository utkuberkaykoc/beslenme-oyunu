# 🥗 Sağlıklı Beslenme Market Oyunu

Modern ve interaktif bir eğitim oyunu - çocukların sağlıklı beslenme alışkanlıklarını geliştirmelerine yardımcı olmak için tasarlanmış Next.js tabanlı web uygulaması. 10 seviyeli ilerleme sistemi ile çocukların beslenme bilincini artırmayı hedefleyen kapsamlı bir eğitim projesi.

> **Staj Projesi**: Bu proje, 2024-2025 yaz stajı kapsamında geliştirilmiştir.

> **Demo Websitesi**: Projeyi incelemek için [beslenmeoyunu.berkaykoc.net](https://beslenmeoyunu.berkaykoc.net) adresini ziyaret edebilirsiniz.
## 🎮 Proje Hakkında

Sağlıklı Beslenme Market Oyunu, çocukların sağlıklı beslenme alışkanlıklarını eğlenceli bir şekilde öğrenmelerini sağlayan interaktif bir eğitim oyunudur. 10 seviyeli ilerleme sistemi ile çocuklar, sağlıklı ve sağlıksız besinleri ayırt etmeyi öğrenir.

## ✨ Özellikler

### 🎮 Oyun Mekanikleri
- **10 Seviyeli İlerleme**: Her seviyede farklı besinler ve zorluk artışı
- **Puan Sistemi**: Sağlıklı besinler +10 puan, sağlıksız besinler -5 puan
- **Görsel Geri Bildirim**: Anlık feedback mesajları ve animasyonlar
- **Ses Efektleri**: Doğru/yanlış seçimler için sesli geri bildirim

### 🎨 Kullanıcı Deneyimi
- **Responsive Tasarım**: Tüm cihazlarda mükemmel görünüm
- **Modern UI/UX**: Temiz ve kullanıcı dostu arayüz
- **Animasyonlar**: Konfeti, sallama, dalga efektleri
- **Kayan Yazı**: Uzun besin isimleri için marquee efekti

### 🛠️ Teknik Özellikler
- **Next.js 14**: Modern React framework
- **TypeScript**: Tip güvenliği ve geliştirici deneyimi
- **CSS Grid & Flexbox**: Responsive layout sistemi
- **Component-Based Architecture**: Modüler ve yeniden kullanılabilir kod
- **State Management**: React hooks ile merkezi durum yönetimi

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Adım Adım Kurulum

1. **Projeyi klonlayın**
```bash
git clone https://github.com/utkuberkaykoc/beslenme-oyunu.git
cd beslenme-oyunu
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
# veya
yarn install
```

3. **Geliştirme sunucusunu başlatın**
```bash
npm run dev
# veya
yarn dev
```

4. **Tarayıcıda açın**
```
http://localhost:3000
```

## 📁 Proje Yapısı

```
beslenme-oyunu/
├── public/
│   └── datas/                 # Oyun verileri ve görseller
│       ├── 1seviye/          # Seviye 1 besinleri
│       ├── 2seviye/          # Seviye 2 besinleri
│       └── images/           # Genel görseller ve sesler
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── globals.css      # Global stiller
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Ana oyun sayfası
│   ├── components/           # React bileşenleri
│   │   ├── FoodItem.tsx     # Market rafı besin kartı
│   │   └── CartItem.tsx     # Sepet besin kartı
│   ├── types/               # TypeScript tip tanımları
│   │   └── game.ts          # Oyun tipleri
│   └── utils/               # Yardımcı fonksiyonlar
│       ├── gameUtils.ts     # Oyun mantığı
│       └── animations.ts    # Animasyon fonksiyonları
├── package.json             # Proje bağımlılıkları
├── next.config.js           # Next.js yapılandırması
└── tsconfig.json           # TypeScript yapılandırması
```

## 🎯 Oyun Nasıl Oynanır

### Temel Kurallar
1. **Market Rafından Seçim**: Sağlıklı besinleri seçip sepete ekleyin
2. **Puan Kazanma**: Her sağlıklı besin +10 puan kazandırır
3. **Puan Kaybetme**: Sağlıksız besinler -5 puan kaybettirir
4. **Seviye Geçişi**: Tüm sağlıklı besinleri topladıktan sonra sonraki seviyeye geçin

### Kontroller
- **Besin Seçimi**: Besin kartına tıklayın
- **Oyunu Sıfırla**: "Oyunu Sıfırla" butonuna tıklayın
- **Sonraki Seviye**: "Sonraki Seviye" butonuna tıklayın

### Görsel Geri Bildirimler
- ✅ **Yeşil Feedback**: Sağlıklı besin seçildiğinde
- ❌ **Kırmızı Feedback**: Sağlıksız besin seçildiğinde
- 🎉 **Konfeti**: Başarılı seçimlerde
- 📦 **Sepet Sallama**: Yanlış seçimlerde

## 🛠️ Teknolojiler

### Frontend
- **Next.js 14**: Modern React framework
- **React 18.2.0**: Kullanıcı arayüzü kütüphanesi
- **TypeScript**: Tip güvenliği ve geliştirici deneyimi
- **CSS Grid & Flexbox**: Responsive layout sistemi
- **Component-Based Architecture**: Modüler ve yeniden kullanılabilir kod
- **State Management**: React hooks ile merkezi durum yönetimi

### Geliştirme Araçları
- **ESLint**: Kod kalitesi kontrolü
- **Prettier**: Kod formatı
- **TypeScript**: Strict mode
- **Bundle Analyzer**: Bundle analizi

## 🛠️ Geliştirme

### Yeni Seviye Ekleme
1. `public/datas/` altında yeni seviye klasörü oluşturun
2. `_foods.json` dosyası ekleyin
3. Besin görsellerini ekleyin

### Örnek JSON Yapısı
```json
[
  {
    "id": "brokoli",
    "name": "Brokoli",
    "image": "/datas/1seviye/Brokoli.webp",
    "healthy": true,
    "message": "Harika! Brokoli çok sağlıklı!"
  }
]
```

### Stil Özelleştirme
- Ana stiller: `src/app/globals.css`
- Responsive tasarım: Media query'ler
- Animasyonlar: CSS keyframes

## 📱 Responsive Tasarım

### Ekran Boyutları
- **Desktop**: 3 sütunlu grid layout
- **Tablet**: 2 sütunlu layout
- **Mobile**: Tek sütunlu layout

### Özellikler
- **Sticky Header**: Üst kısım sabit kalır
- **Fixed Controls**: Alt butonlar sabit
- **Adaptive Grid**: Ekran boyutuna göre uyarlanır

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Primary**: #4caf50 (Yeşil)
- **Secondary**: #ff9800 (Turuncu)
- **Background**: #e0f7fa (Açık mavi)
- **Text**: #333333 (Koyu gri)

### Tipografi
- **Font**: Poppins (Google Fonts)
- **Responsive**: clamp() fonksiyonu ile
- **Hierarchy**: Başlık, alt başlık, metin

### Animasyonlar
- **Bounce**: Giriş animasyonları
- **Pulse**: Skor değişimi
- **Float**: Besin kartları
- **Wave**: Arka plan dalgaları

## 🚀 Production Build

### Build Alma
```bash
npm run build
```

### Production Sunucusu
```bash
npm start
```

## 🚀 Deployment

### Platform Seçenekleri
- **Vercel**: Next.js için optimize edilmiş platform
- **Netlify**: Statik site hosting
- **GitHub Pages**: Ücretsiz hosting
- **AWS Amplify**: AWS tabanlı hosting

### Deployment Adımları
```bash
# Build alın
npm run build

# Production sunucusunu başlatın
npm start
```

## 📊 Performans

### Optimizasyonlar
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Otomatik chunk bölme
- **Lazy Loading**: Görsel yükleme optimizasyonu
- **Bundle Analysis**: Webpack bundle analyzer

### Lighthouse Skorları
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🤝 Katkıda Bulunma

### Geliştirme Süreci
1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

### Kod Standartları
- **TypeScript**: Strict mode
- **ESLint**: Kod kalitesi kontrolü
- **Prettier**: Kod formatı
- **Conventional Commits**: Commit mesajları

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 📞 İletişim

- **Proje Sahibi**: Berkay Koç
- **Email**: iletisim@berkaykoc.net
- **GitHub**: github.com/utkuberkaykoc

## 🙏 Teşekkürler

Çocukların sağlıklı beslenme alışkanlıklarını geliştirmelerine yardımcı olan bu eğitim oyununu geliştirdik. Tüm katkıda bulunanlara teşekkürler!

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın! 