# 🪐 Atlas Browser (Atlas Tarayıcı)

Atlas Tarayıcı; estetik mükemmeliyeti, yüksek performansı ve geliştirici odaklı modüler mimariyi bir araya getiren **Zen-Minimalist** felsefeyle tasarlanmış üst düzey bir masaüstü tarayıcı iskeletidir. 

Proje; modern masaüstü pencerelerini yönetmek için **Electron**, göz alıcı ve akıcı bir arayüz için **React (Vite/TypeScript)**, arka uç servislerini koşturmak için **Python (FastAPI)** ve hesaplama/güvenlik süreçlerini ışık hızında tamamlamak için **Rust (PyO3)** teknolojilerini harmanlayan çok dilli (polyglot) bir yapıya sahiptir.

---

## 🛠️ Sistem Mimarisi ve Haberleşme Akışı

```
       +---------------------------------------------+
       |           React Arayüzü (Frontend)          |
       +----------------------|----------------------+
                              | (HTTP / WebSockets)
                              v
       +---------------------------------------------+
       |         FastAPI Arka Uç (Python)            |
       +----------------------|----------------------+
                              | (Direct Import / PyO3)
                              v
       +---------------------------------------------+
       |         C-Speed Hızlandırıcı (Rust)         |
       +---------------------------------------------+
```

1. **Electron Shell (`src/main.ts`)**:
   - `frame: false` (kenarlıksız) ve `transparent: true` ile modern işletim sistemlerine uyumlu şık bir pencere kabuğu oluşturur.
   - Uygulama açılışında Python FastAPI sürecini bir alt süreç (child process) olarak otomatik başlatır ve pencere kapandığında belleği sızdırmadan temiz bir şekilde sonlandırır.
2. **React UI (`frontend/`)**:
   - Kullanıcıyla etkileşime geçen ana penceredir. Yerel sunucuyla HTTP API veya WebSockets protokolleri üzerinden haberleşir.
3. **Python & Rust Core Engine (`backend/` & `core-rs/`)**:
   - Python backend, Rust ile derlenmiş yerel kütüphaneyi (`import atlas_core`) doğrudan C-hızında çağırır. 
   - **Hata Toleranslı Mimarisi (Fallback)** sayesinde, eğer Rust modülü derlenmemişse python tarafında otomatik olarak emülatör devreye girer; bu da projenin her koşulda çökmeden açılmasını sağlar.

---

## ✨ Öne Çıkan Özellikler

### 🎯 1. Zen-Minimalist Arayüz & Kişiselleştirme
- **Dinamik Duvar Kağıdı Tüneli**: Ayarlar üzerinden "Doğal Göller Manzarası", "Düz Minimalist Gri" veya "Gece Modu Koyu" seçildiğinde tüm arayüz anında ve kesintisiz olarak güncellenir.
- **Duyarlı Yazı Boyutları (Size)**: Küçük / Orta / Büyük seçenekleriyle arayüzdeki başlıklar, menüler ve Google arama sonuçları orantılı ölçeklenir.
- **Akıllı Bileşen Aralıkları (Spacing)**: Sıkışık (Compact), Dengeli (Cozy) ve Geniş (Spacious) modlarıyla menülerin, kartların ve kenar çubuğunun yerleşim yoğunluğu otomatik ayarlanır.
- **Yerel Kalıcılık**: Yapılan tüm ayarlar (dil, tema, boşluklar, arama motoru tercihleri) `localStorage` üzerinde saklanır ve uygulama açılışında otomatik yüklenir.

### 🔍 2. Akıllı Arama & Öneri Çubuğu
- **Odaklanma Halkası (Glow & Scale)**: Arama çubuğuna tıklandığında kutu yumuşakça büyür ve etrafında markaya özel altın buğusu bir gölge belirir.
- **Keskin Öneri Paneli (Subpixel Antialiased)**: Arama çubuğuna yazıldığında açılan öneri listesi, katı beyaz arka planı ve pürüzsüz yukarı-aşağı süzülme animasyonuyla %100 okunaklıdır. Chromium GPU katmanlamasından kaynaklı metin bulanıklıkları özel animasyon yapısıyla tamamen çözülmüştür.
- **Anlık Yönlendirmeler**: Arama motoru sorgusu, Vikipedi makalesi ve Atlas Akademi rehberlerine doğrudan tıklayıp gitme desteği sunar.

### 🌐 3. Tam Ekran Web Görüntüleme & Google Sonuçları
- **Google Benzeri Arama Sonuçları**: Breadcrumb yolları ve mavi başlıklarla donatılmış tertemiz, dikey liste tasarımı.
- **Edge-to-Edge Simülasyon**: Bir siteye tıklandığında sol menü otomatik kapanır ve web sayfası ekranın tamamını sıfır boşlukla kaplar.
- **Bütünleşik Üst Çubuk (Unified Header Bar)**: Web sitelerinde gezinirken çift çubuk karmaşası yaşanmaz, sitenin kendi navigasyon adresi üst barda birleşir. Sağ üstteki pencere kontrol butonları (Kapat, Küçült) her zaman erişilebilirdir.
- **High-Fidelity Mock Siteler**: Vikipedi (özel bilgi kutusu tablosuyla), Atlas Haber portalı (sağ sütun en çok okunanlar widget'ıyla) ve Atlas Geliştirici Rehberi (syntax highlighted kod bloklarıyla) gerçeğe yakın arayüzlerle simüle edilmiştir.

### ⚙️ 4. Gelişmiş Ayarlar Paneli
- **Genel**: Dil tercihi (TR/EN - anında çevirir), Duvar kağıdı teması, yazı boyutu, bileşen aralığı ve arama motoru seçimi.
- **Gizlilik**: AdBlock seviye kaydırıcı (Standart, Ultra-Zen), HTTPS-only modu ve "Tarayıcı Önbelleği Temizleme" simülasyonu.
- **Performans**: Canlı Python backend ping hız ölçer widget'ı ve Rust derleme durum göstergesi.

---

## 📂 Klasör Hiyerarşisi

```
atlas-browser/
│
├── package.json                 # Electron ve derleme kütüphaneleri
├── tsconfig.json                # TypeScript konfigürasyonu
│
├── src/                         # Electron Kabuk Kodları (Main & Preload)
│   ├── main.ts                  # Pencere oluşturma ve Python alt sürecini yöneten ana kod
│   └── preload.ts               # IPC (Pencere Kontrolleri) köprüsü
│
├── frontend/                    # React Arayüz (Vite & TypeScript)
│   ├── index.html               # Google Fonts ve HTML gövdesi
│   ├── src/
│   │   ├── main.tsx             # React Giriş Noktası
│   │   ├── App.tsx              # Tüm tarayıcı ekranları, sekmeler ve durum yönetimleri
│   │   └── styles/
│   │       └── global.css       # Tasarım tokenları, animasyonlar ve responsive overrides
│   └── package.json             # Arayüz bağımlılıkları
│
├── backend/                     # Python FastAPI Mikroservis
│   ├── requirements.txt         # Kütüphane bağımlılıkları
│   └── main.py                  # API Endpoints ve Rust entegrasyonu
│
└── core-rs/                     # Rust Yüksek Performans Kütüphanesi
    ├── Cargo.toml               # Kargo paket tanımları
    └── src/
        └── lib.rs               # C-hızındaki native Rust fonksiyonları
```

---

## 🚀 Çalıştırma ve Kurulum Adımları

Uygulamayı yerel ortamınızda ayağa kaldırmak için aşağıdaki adımları sırasıyla uygulayabilirsiniz:

### Prerequisities (Gereksinimler)
- **Node.js** (v16 veya üzeri)
- **Python** (v3.9 veya üzeri)
- **Rust** (Maturin derlemesi için isteğe bağlı)

### 1. Python Backend Ortamını Hazırlama
```bash
cd backend
python -m venv venv
# Windows için sanal ortamı aktif et:
.\venv\Scripts\Activate
# Bağımlılıkları kur:
pip install -r requirements.txt
```

### 2. Rust Çekirdeğini Derleme (İsteğe Bağlı)
```bash
pip install maturin
cd ../core-rs
maturin develop
```
*(Sisteminizde Rust/Maturin yüklü değilse bu adımı atlayabilirsiniz. Python backend otomatik olarak emülatör modunu tetikleyecektir).*

### 3. Arayüz (React) Sunucusunu Başlatma
```bash
cd ../frontend
npm install
npm run dev
```

### 4. Electron Kabuğunu Tetikleme
Yeni bir terminal açıp ana proje klasörüne gidin:
```bash
cd ..
npm install
npm run dev
```

Bu adımlarla birlikte modern, frameless, cam efektli **Atlas Tarayıcı** penceresi açılacak ve yerel API servisiyle tam entegre şekilde çalışmaya başlayacaktır.

---

## 📄 Lisans
Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.
