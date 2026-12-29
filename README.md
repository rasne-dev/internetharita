# 🗺 İnternetHarita — Türkiye İnternet Altyapı Haritası ve Altyapı Sorgulama

**Türkiye'nin bağımsız, kullanıcı kaynaklı internet altyapı haritası, fiber haritası ve hız sorgulama platformu.**

🔗 **Canlı Site:** [Türkiye İnternet Altyapı Haritası — internetharita.com.tr](https://internetharita.com.tr)  
📦 **Açık Kaynak Kod:** [github.com/rasne-dev/internetharita](https://github.com/rasne-dev/internetharita)

---

## Ne işe yarar?

İnternetHarita, Türkiye genelinde gerçek kullanıcıların ev veya iş yerlerindeki internet bağlantılarını test edip paylaştığı açık kaynaklı, bağımsız bir topluluk haritasıdır. 

Taşınmadan önce yeni mahallenizdeki gerçek internet hızlarını ve fiber oranını öğrenebilir, servis sağlayıcıları (Türk Telekom, Superonline, TurkNet, Vodafone, Türksat Kablonet vb.) tarafsızca karşılaştırabilir ya da altyapı sorunlarınızı harita üzerinde görünür kılabilirsiniz.

---

## 🚀 Öne Çıkan Özellikler

* ⚡ **Dahili Doğrulanmış Hız Testi:** Harita içerisinden tek tıkla indirme (download), yükleme (upload) ve gecikme (ping) testi yapabilirsiniz. Test sonuçları `⚡ Doğrulandı` rozetiyle kaydedilerek verilerin güvenilirliği artırılır.
* 📶 **Wi-Fi Odaklı Doğru Ölçüm:** Mobil verinin sabit internet ölçümlerini yanıltmasını önlemek için kullanıcılar ev/iş yeri Wi-Fi bağlantısıyla teste yönlendirilir. Mobil internet ölçümleri (telefon veya Superbox gibi ev modemleri) haritada ayrı gösterilir.
* 📱 **PWA & Mobil Uyum (Ana Ekrana Ekle):** Progressive Web App (PWA) altyapısı sayesinde mobil tarayıcılardan tek tıkla ana ekrana uygulama gibi eklenebilir, tam ekran uygulama deneyimi sunar.
* 🏷️ **Hazır Deneyim Etiketleri:** Yalnızca hız rakamları değil; *"Akşam saatlerinde hız düşüyor"*, *"Oyunlarda ping yüksek"*, *"Kesinti çok sık"*, *"Fiyat/Performans iyi"*, *"Müşteri hizmetleri ilgisiz"* gibi hazır etiketlerle gerçek kullanıcı deneyiminizi aktarabilirsiniz.
* 🚫 **"Altyapı Yok" Bildirimi:** İnternet altyapısı bulunmayan bölgeler için bildirim bırakabilir, mahallenizdeki sayısal uçurumu ve altyapı talebini harita üzerinde belgeleyebilirsiniz.
* ☁️ **İsteğe Bağlı Google Girişi & Senkronizasyon (Google Sync):** Ölçümlerinizi cihaz değiştirdiğinizde veya tarayıcı geçmişinizi temizlediğinizde kaybetmemek için Google hesabınızla isteğe bağlı olarak tek tıkla oturum açabilirsiniz. Eklediğiniz tüm ölçümler hesabınızla eşitlenir ve her cihazdan düzenlenebilir veya silinebilir.
* 📋 **Eklediğim Ölçümler Listesi & Hızlı Yönetim:** Sol paneldeki akordiyon listeden eklediğiniz tüm ölçümleri (#ID, İSS, hız, onay durumu) tek ekranda görebilir, tek tıkla haritada konumuna odaklanabilir, güncelleyebilir veya silebilirsiniz.
* 🆔 **Ölçüm Referans Numarası (#ID) & Şeffaf Moderasyon:** Her ölçüm bağımsız bir referans numarasıyla (örn: `#284`) etiketlenir. Olası kural ihlallerinde ya da karantina incelemelerinde neden incelemeye alındığı kullanıcıya şeffafça açıklanır.
* ✏️ **Ölçümlerinizi Yönetin (Düzenle & Sil):** Haritaya eklediğiniz ölçümler kendi tarayıcınızda ve hesabınızda özel olarak işaretlenir (`📍 Sizin Ölçümünüz`). İstediğiniz zaman etiketleri ve hızları güncelleyebilir veya ölçümünüzü haritadan tamamen silebilirsiniz (*Unutulma Hakkı*).
* 📊 **Detaylı İstatistikler & Analiz:** Türkiye geneli ortalama hızlar, bölge karşılaştırmaları (Marmara, Ege, İç Anadolu vb.), fiber altyapı oranları ve İSS hız/memnuniyet sıralamaları gerçek zamanlı derlenir.
* 🔍 **Dinamik H3 Altıgen Görünümü:** Haritada yakınlaştıkça bölgeler mahalle ve sokak seviyesine kadar detaylanan H3 altıgenleriyle gösterilir; hem genel özeti hem de mikro-lokal verileri inceleyebilirsiniz.
* 👁️ **Erişilebilirlik & Çevrimdışı Önbellek:** Renk körü modu desteği sayesinde veri haritaları herkes için erişilebilirdir. Ayrıca yerel önbellek desteğiyle internetiniz kopsa bile daha önce yüklenen haritayı inceleyebilirsiniz.

---

## 🗺 Nasıl Kullanılır?

### 1. Haritayı İnceleyin
Haritadaki altıgenlere veya pinlere tıklayarak o bölgenin ortalama hızını, altyapı türünü (Fiber, VDSL, ADSL), memnuniyet puanını ve kullanıcı etiketlerini inceleyin. Sol panelden harita modunu **Hız**, **Memnuniyet** veya **Altyapı** olarak değiştirebilirsiniz.

| Renk | Hız Aralığı |
|------|-------------|
| 🟣 Mor | 500+ Mbps |
| 🔵 Mavi | 200 – 500 Mbps |
| 🟢 Yeşil | 100 – 200 Mbps |
| 🟠 Turuncu | 25 – 100 Mbps |
| 🔴 Kırmızı | 25 Mbps ve altı / Altyapı Yok |

### 2. Kendi Ölçümünüzü Ekleyin
1. Ev veya iş yeri **Wi-Fi** ağınıza bağlı olduğunuzdan emin olun.
2. Sağ üstteki **+ Veri Ekle** butonuna tıklayın.
3. Haritadan konumunuzu seçin veya GPS butonuna basarak konumunuzu otomatik belirleyin.
4. Dahili hız testini başlatın ya da harici hız testi sonucunuzu girin.
5. İSS'nizi, altyapı tipinizi ve 1–10 arası memnuniyet puanınızı seçin.
6. Varsa durumunuza uygun **hazır etiketleri** işaretleyip gönderin.

### 3. Şüpheli Veri Bildirimi (Moderasyon)
Haritada tutarsız veya sahte olduğunu düşündüğünüz bir kayıt görürseniz, bölge detayındaki **"Bu Bölgeyi Bildir"** seçeneğiyle gönüllü moderasyon ekibimize bildirebilirsiniz.

---

## 🔒 Gizlilik, KVKK ve Güvenlik İlkeleri

İnternetHarita, kullanıcı mahremiyetini ve şeffaflığı temel prensip olarak benimser:

1. 📍 **Konum Şaşırtma (~100m Fuzzing):** Haritada seçtiğiniz konum koordinatları veritabanına kaydedilmeden önce algoritmik olarak rastgele ~100 metre kaydırılır. Moderatörler dahil hiç kimse kesin ev adresinize veya kapı numaranıza ulaşamaz.
2. 👤 **Sıfır Kişisel Veri & İsteğe Bağlı Senkronizasyon:** Kayıt veya üyelik zorunluluğu yoktur. Dileyen kullanıcılar ölçümlerini kaybetmemek ve farklı cihazlarından yönetebilmek için Google ile isteğe bağlı giriş yapabilir. E-posta veya kimlik bilgileri asla reklam veya pazarlama amacıyla kullanılmaz ve paylaşılmaz.
3. 🛡️ **Veri Güvenliği, Anti-Spam ve Yerel Hafıza (LocalStorage):** Kendi ölçümlerinizi tanıma, düzenleme ve silme yetkiniz doğrudan tarayıcınızın yerel hafızasında (`localStorage`) ve senkronize edilmişse güvenli kullanıcı metaverinizde saklanır. Otomatik bot saldırılarını ve sahte veri girişini önlemek için standart form korumaları (honeypot) ve hız sınırlamaları uygulanır. Bu teknik güvenlik verileri **asla açık API üzerinden sunulmaz veya üçüncü taraflarla paylaşılmaz**.
4. 🗑️ **Unutulma Hakkı:** Kendi eklediğiniz ölçümleri dilediğiniz an haritadan tek tıkla silebilir veya güncelleyebilirsiniz.
5. 🍪 **Çerezler ve Reklam İlkeleri:** Platformun alan adı ve sunucu işletim masraflarını karşılamak amacıyla standart üçüncü taraf reklam ortakları (Google AdSense) çerezlerinden faydalanılabilir. Kişiselleştirilmiş reklamlar yalnızca açık kullanıcı onayıyla devreye girer; reddedildiğinde profil oluşturulmaksızın yalnızca genel reklamlar sunulur. Reklam engelleyici kullanan kullanıcılara site erişimi engellenmeden sadece kapatılabilir bir bilgilendirme sunulur. Kişisel kimlik verileriniz asla reklam verenlerle paylaşılmaz.

---

## ⚠️ Sorumluluk Reddi & Üçüncü Taraf Servisler (Disclaimer)

İnternetHarita tamamen bağımsız ve açık kaynaklı bir topluluk projesidir.
* **Üçüncü Taraf Altyapı Sağlayıcıları ve Sorumluluk Sınırı:** Platformumuz; veritabanı barındırma için **Supabase Inc.**, hız testi sinyalleri için **Cloudflare Inc.** ve harita görselleştirmesi için **OpenStreetMap Foundation** küresel bulut altyapılarından faydalanmaktadır. Bahsi geçen üçüncü taraf servislerin teknik bakım, kesinti, siber saldırı veya altyapı aksaklıklarından kaynaklanabilecek veri kayıplarından, erişim problemlerinden veya dolaylı zararlardan platform geliştiricileri hukuken ve cezai olarak sorumlu tutulamaz.
* Haritada sunulan tüm veriler kullanıcıların sağladığı beyan ve testlere dayanmaktadır; verilerin mutlak doğruluğu hukuken garanti edilemez.
* Sitedeki hız ve altyapı verileri resmi veya bağlayıcı nitelik taşımaz; ticari veya yasal uyuşmazlıklarda delil teşkil etmez.
* İletişim & Geri Bildirim: `rasne.app@gmail.com`

---
---

# 🗺 İnternetHarita — Türkiye İnternet Altyapı Haritası ve Altyapı Sorgulama — English

**A community-driven, crowdsourced internet speed and infrastructure satisfaction map of Turkey.**

🔗 **Live Site:** [https://internetharita.com.tr](https://internetharita.com.tr)  
📦 **Source Code:** [github.com/rasne-dev/internetharita](https://github.com/rasne-dev/internetharita)

---

## What is it?

İnternetHarita is an open-source, community-driven platform where users across Turkey test and map their real-world internet connection speeds, latency, and provider experiences.

Before moving to a new neighborhood, you can verify genuine connection speeds, check fiber optic coverage, compare internet service providers (ISPs), or highlight lack of broadband infrastructure in your area.

---

## 🚀 Key Features

* ⚡ **Integrated Speed Test:** Perform download, upload, and ping tests directly on the map. Results measured on-site earn a `⚡ Verified` badge.
* 📶 **Wi-Fi Focused Accurate Measurements:** Directs users to run tests via home/office Wi-Fi networks to prevent cellular data from skewing broadband statistics. Mobile internet results (phones or home routers such as Superbox) are shown separately on the map.
* 📱 **PWA & Mobile Install Ready:** Progressive Web App support allows instant "Add to Home Screen" installation on mobile devices for an app-like experience.
* 🏷️ **Experience Tags:** Share qualitative feedback with single-click preset tags (e.g., *"Speed drops during evenings"*, *"High ping in games"*, *"Frequent disconnections"*, *"Good value for price"*).
* 🚫 **"No Infrastructure" Reporting:** Users without broadband access can flag their location, highlighting digital divide zones and underserved neighborhoods.
* ☁️ **Optional Google Sync:** Keep your measurements safe and accessible across all your devices and browsers by signing in with Google. Seamlessly edit or delete your pins from your phone, tablet, or desktop.
* 📋 **My Measurements Dashboard & Quick Actions:** Easily track all speed tests submitted from your device or Google account via the left sidebar accordion (#ID, ISP, speed, live/quarantine status), with instant map zoom, edit, or delete controls.
* 🆔 **Pin Reference ID (#ID) & Transparent Moderation:** Every submission is tagged with a distinct reference number (e.g., `#284`). Flagged or pending measurements clearly explain why they are held for moderation.
* ✏️ **Manage Your Measurements:** Pins created on your device or linked to your Google account are labeled as `📍 Your Measurement`. You can update tags or delete your measurement at any time (*Right to be Forgotten*).
* 📊 **Live Analytics & Rankings:** National averages, regional speed differences, fiber penetration rates, and ISP leaderboards calculated dynamically.
* 🔍 **H3 Hexagonal Aggregation:** Zoom into street and district level resolution powered by dynamic Uber H3 spatial indexing.
* 👁️ **Accessibility & Offline Cache:** High-contrast colorblind mode support and local caching that keeps previously loaded map tiles and points accessible during network outages.

---

## 🔒 Privacy & Data Protection (GDPR & KVKK Compliant)

1. 📍 **Location Fuzzing (~100m):** Pinned coordinates are mathematically fuzzed by approximately 100 meters before being saved. Exact door/building addresses are never stored.
2. 👤 **Zero Personal Data & Optional Sync:** No accounts or personal data are required. Optional Google Sign-in is provided solely to allow cross-device sync and pin management. Email addresses are never shared with third parties or used for marketing.
3. 🛡️ **Data Security, Rate Limiting & Local Storage:** Measurements you add are recognized and managed locally in your browser (`localStorage`) and in your secure account metadata when synced. Standard anti-spam rate limiting and form protection mechanisms are enforced. These technical security parameters are **never exposed to public APIs or third parties**.
4. 🗑️ **Right to be Forgotten:** You can edit or permanently delete your submitted pins directly from the map interface.
5. 🍪 **Cookies & Advertising Transparency:** Standard advertising cookies (e.g., Google AdSense) may be used to help support server and infrastructure costs. Personalized advertising is strictly opt-in; when declined, only non-personalized ads are displayed without profiling. A lightweight, dismissible support prompt is shown to users with active ad blockers without restricting website functionality. Personal identification information is never shared with advertisers.
6. ⚠️ **Third-Party Infrastructure Disclaimer:** The platform utilizes Supabase Inc., Cloudflare Inc., and OpenStreetMap Foundation services. Developers shall not be held liable for third-party service outages or network failures. Contact: `rasne.app@gmail.com`.